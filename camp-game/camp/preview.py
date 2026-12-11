"""可直接试玩各章的独立内存存档。"""
from copy import deepcopy
from threading import Lock

from .chapters import CHAPTERS, prerequisites
from .errors import RequestError
from .progress import initial_save
from .save_schema import check_relations, check_structure
from .service import GameService


def _chapter_save(chapter):
    save = initial_save()
    save["selected"] = next(iter(chapter.lessons))
    if save["selected"] == "robot":
        return save

    required = prerequisites()
    pending = ["robot", *(key for lesson in chapter.lessons for key in required.get(lesson, ()))]
    completed = set()
    while pending:
        target = pending.pop()
        if target in chapter.lessons or target in completed:
            continue
        completed.add(target)
        pending.extend(required.get(target, ()))
    save["completed"] = sorted(completed)
    return check_relations(save)


class _PreviewStore:
    def __init__(self, chapter):
        self.snapshot = _chapter_save(chapter)
        self.lock = Lock()

    def load(self):
        """读取内存快照的副本。"""
        with self.lock:
            return deepcopy(self.snapshot)

    def mutate(self, change):
        """校验变更后再替换快照。"""
        with self.lock:
            candidate = change(deepcopy(self.snapshot))
            check_structure(candidate)
            self.snapshot = check_relations(candidate)
            return deepcopy(self.snapshot)


class ChapterPreviews:
    """每个测试章节独立存档，服务退出即清空。"""

    def __init__(self, runner):
        self.runner = runner
        self.services = {}
        self.lock = Lock()
        self.closed = False

    def select(self, chapter):
        """按已注册章节取得隔离的试玩服务。"""
        if chapter not in CHAPTERS:
            raise RequestError(404, "unknown_test_chapter", "找不到这个测试章节。")
        with self.lock:
            if self.closed:
                raise RequestError(503, "test_mode_closed", "营地测试模式正在关闭。")
            if chapter not in self.services:
                self.services[chapter] = GameService(_PreviewStore(CHAPTERS[chapter]), self.runner)
            return self.services[chapter]

    def shutdown(self):
        """取消测试运行并释放内存存档。"""
        with self.lock:
            self.closed = True
            services = tuple(self.services.values())
            self.services.clear()
        for service in services:
            service.shutdown()
