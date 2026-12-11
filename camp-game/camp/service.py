"""协调版本化草稿、真实执行与持久化世界状态。"""
from dataclasses import asdict, dataclass, field, replace
from copy import deepcopy
from datetime import datetime
import logging
import json
import threading
import uuid

from .catalog import LESSONS, public_catalog
from .errors import ConflictError
from .project_workspace import validate_draft
from .progress import apply_action, apply_run, ensure_open, judge, prepared, source_digest
from .runner import RunResult
from .save_schema import validate_save
from .chapters import chapter_of

LOGGER = logging.getLogger(__name__)


@dataclass
class RunRecord:
    """只在本服务会话保留的有界执行记录。"""

    run_id: str
    lesson: str
    code: str
    revision: int
    generation: str
    cancel: threading.Event = field(default_factory=threading.Event)
    status: str = "running"
    result: RunResult | None = None
    stale: bool = False
    state_snapshot: dict | None = None
    experiment: dict | None = None


class GameService:
    """以短临界区协调动作与运行，运行代码时不持有存档锁。"""

    def __init__(self, store, runner):
        self.store = store
        self.runner = runner
        self.lock = threading.RLock()
        self.runs = {}
        self.worker = None

    def bootstrap(self, *, compact=False):
        """提供世界状态、课程与实验室可用性。"""
        save = self.store.load()
        chapter = chapter_of(save["selected"]).id if compact else None
        return {"save": save, "catalog": public_catalog(chapter, directory=compact), "executor": self.runner.availability()}

    def action(self, action):
        """提交一次经过规则验证的世界动作。"""
        with self.lock:
            save = self.store.mutate(lambda save: apply_action(save, action))
            if action.get("type") == "select":
                for record in self.runs.values():
                    if record.status == "running" and record.lesson != save["selected"]:
                        record.stale = True
            return save

    def save_draft(self, lesson, code, revision):
        """按期望版本保存草稿，拒绝较早请求覆盖新内容。"""
        if lesson not in LESSONS or not isinstance(code, str):
            raise ValueError("没有找到这份代码草稿。")
        if type(revision) is not int or revision < 0:
            raise ValueError("草稿版本不正确。")
        validate_draft(LESSONS[lesson], code)
        with self.lock:
            return self.store.mutate(lambda s: self._change_draft(s, lesson, code, revision))

    @staticmethod
    def _change_draft(save, lesson, code, revision):
        ensure_open(save, lesson)
        draft = save["drafts"][lesson]
        if draft["revision"] != revision:
            raise ConflictError("草稿已经更新。请保留当前文字，再重新连接存档。")
        if draft["code"] != code:
            save["drafts"][lesson] = {"code": code, "revision": revision + 1}
            save["ready"].pop(lesson, None)
        return save

    def start_run(self, lesson, code, revision):
        """单次执行与关卡、源码、版本和代次绑定。"""
        if lesson not in LESSONS:
            raise ValueError("没有找到这份代码草稿。")
        validate_draft(LESSONS[lesson], code, allow_empty=False)
        with self.lock:
            if self._running():
                raise ConflictError("已有代码在运行，请先等待或取消。")
            save = self.store.load()
            ensure_open(save, lesson)
            if not prepared(save, lesson):
                raise ValueError("先查看设施并安装物件，再打开编程面板。")
            draft = save["drafts"][lesson]
            if type(revision) is not int or draft != {"code": code, "revision": revision}:
                raise ConflictError("代码还没有保存到这个版本，请保存后重新运行。")
            record = RunRecord(uuid.uuid4().hex, lesson, code, revision, save["generation"])
            chapter = chapter_of(lesson)
            record.state_snapshot = deepcopy(save["chapters"][chapter.id])
            record.experiment = chapter.before_run(lesson, code, record.state_snapshot)
            self.store.mutate(lambda s: {**s, "ready": {k: v for k, v in s["ready"].items() if k != lesson}})
            self.runs = dict(list(self.runs.items())[-15:])
            self.runs[record.run_id] = record
            self.worker = threading.Thread(target=self._execute, args=(record,), daemon=True)
            self.worker.start()
            return {"run_id": record.run_id}

    def _running(self):
        return any(r.status == "running" for r in self.runs.values())

    def _execute(self, record):
        try:
            result, record.experiment = chapter_of(record.lesson).run(
                self.runner, record.lesson, record.code, record.state_snapshot, record.cancel,
            )
        except Exception:
            LOGGER.exception("Unexpected execution error for lesson %s", record.lesson)
            result = RunResult("unavailable", message="实验室发生错误，代码草稿仍在，请重试。")
        with self.lock:
            try:
                self._apply_result(record, result)
            except Exception:
                LOGGER.exception("Could not persist execution result for %s", record.lesson)
                record.result = replace(result, status="failed", message="结果未能保存。请保留草稿并重新运行。")
                record.status = "failed"

    @staticmethod
    def _run_is_stale(record, save):
        """比较绑定快照与当前世界，并保留此前已经判定的过期状态。"""
        draft = save["drafts"][record.lesson]
        return (
            record.stale or record.cancel.is_set() or save["generation"] != record.generation
            or draft["revision"] != record.revision
            or source_digest(draft["code"]) != source_digest(record.code)
            or save["selected"] != record.lesson
            or (record.state_snapshot is not None and save["chapters"][chapter_of(record.lesson).id] != record.state_snapshot)
        )

    def _apply_result(self, record, result):
        save = self.store.load()
        record.stale = self._run_is_stale(record, save)
        if record.cancel.is_set():
            result = replace(result, status="cancelled", message="本次运行已取消，结果没有应用。")
        if result.status in ("succeeded", "failed") and not record.stale:
            save = self.store.mutate(lambda s: apply_run(
                s, record.lesson, record.code, result.stdout, result.exit_code, record.generation,
                record.experiment,
            ))
        message = result.message
        if record.stale and result.status != "cancelled":
            message = "这是先前版本的运行结果，没有改变当前进度。"
        elif result.status == "succeeded":
            if record.experiment is not None:
                message = judge(record.lesson, record.code, result.stdout, record.experiment)[1]
            else:
                message = ("目标达标了，接下来按下设备开关。" if record.lesson in save["ready"]
                           else judge(record.lesson, record.code, result.stdout)[1])
        record.result = replace(result, message=message)
        record.status = record.result.status
        self._trim_results()

    def _trim_results(self):
        """最近结果按内容预算淘汰，图片不进入持久化存档。"""
        total = 0
        keep = set()
        for run_id, record in reversed(list(self.runs.items())):
            size = len(json.dumps(asdict(record.result), ensure_ascii=False).encode()) if record.result else 0
            if record.status == "running" or (len(keep) < 16 and total + size <= 8 * 1024 * 1024):
                keep.add(run_id)
                total += size
        self.runs = {key: value for key, value in self.runs.items() if key in keep}

    def get_run(self, run_id, *, compact=False):
        """只返回本会话已知运行及最新存档。"""
        with self.lock:
            record = self.runs.get(run_id)
            if record is None:
                raise KeyError("没有找到这次运行。服务可能已重新启动，草稿仍然保留。")
            if compact and record.status == "running":
                return {"status": "running", "run_id": run_id, "lesson": record.lesson,
                        "message": "正在运行项目并核对各组输入…" if LESSONS[record.lesson].get("project") else "正在运行 Python…"}
            save = self.store.load()
            if record.state_snapshot is not None:
                record.stale = self._run_is_stale(record, save)
            result = asdict(record.result) if record.result else {"status": "running", "stdout": "", "exit_code": None, "message": "正在运行 Python…"}
            if record.state_snapshot is not None and record.stale and result["status"] != "cancelled":
                result["message"] = "这是先前版本的运行结果，没有改变当前进度。"
            response = {**result, "run_id": run_id, "lesson": record.lesson, "stale": record.stale, "save": save}
            if record.experiment is not None:
                response["experiment"] = deepcopy(record.experiment)
            return response

    def cancel_run(self, run_id):
        """在结果提交前标记取消，阻止稍后结果推进世界。"""
        with self.lock:
            record = self.runs.get(run_id)
            if record is None:
                raise KeyError("没有找到这次运行。")
            if record.status != "running":
                raise ConflictError("本次运行已经结束。")
            record.cancel.set()
            return {"message": "正在停止，本次结果不会应用。"}

    def import_save(self, snapshot):
        """先校验并备份当前数据库，再原子替换存档且更新代次。"""
        candidate = validate_save(deepcopy(snapshot))
        with self.lock:
            if self._running():
                raise ConflictError("代码正在运行。请先停止或等待结束，再导入存档。")
            name = "backup-" + datetime.now().strftime("%Y%m%d-%H%M%S-") + uuid.uuid4().hex[:8] + ".sqlite3"
            self.store.backup(self.store.path.parent / name)
            candidate["generation"] = uuid.uuid4().hex
            save = self.store.mutate(lambda _: candidate)
            return {"save": save, "backup": name}

    def shutdown(self):
        """服务退出时取消当前执行并等待容器清理。"""
        with self.lock:
            for record in self.runs.values():
                if record.status == "running":
                    record.cancel.set()
        if self.worker:
            self.worker.join(timeout=15)
