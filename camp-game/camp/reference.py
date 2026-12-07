"""从课程中的固定路径读取本地中文教材。"""
from pathlib import Path

from .catalog import LESSONS
from .errors import RequestError

REFERENCE_LIMIT = 512 * 1024
REPOSITORY_ROOT = Path(__file__).resolve().parents[2]


def read_reference(lesson_id):
    """返回课程对应的教材标题和原文，拒绝未知课程及过大文件。"""
    lesson = LESSONS.get(lesson_id)
    if lesson is None:
        raise RequestError(404, "not_found", "没有找到这节课的教材。")
    try:
        with (REPOSITORY_ROOT / lesson["reference"]).open("rb") as source:
            content = source.read(REFERENCE_LIMIT + 1)
        if len(content) > REFERENCE_LIMIT:
            raise RequestError(503, "reference_unavailable", "教材文件过大，请检查本地课程文件。")
        return {"title": lesson["reference_title"], "text": content.decode("utf-8")}
    except (OSError, UnicodeError) as error:
        raise RequestError(503, "reference_unavailable", "暂时无法读取中文教材，请检查本地课程文件后重试。") from error
