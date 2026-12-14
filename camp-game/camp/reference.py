"""从课程中的固定路径读取本地中文教材。"""
from pathlib import Path

from .catalog import LESSONS
from .errors import RequestError

REFERENCE_LIMIT = 512 * 1024
REPOSITORY_ROOT = Path(__file__).resolve().parents[2]


def _textbook_guides():
    guides = {}
    for language, start, pattern in (
        ("zh", "Chinese/README.md", "Chinese/[0-9][0-9]_*.md"),
        ("en", "readme.md", "[0-9][0-9]_Day_*/[0-9][0-9]_*.md"),
    ):
        label = "中文原教程" if language == "zh" else "英文原教程"
        for path in [REPOSITORY_ROOT / start, *REPOSITORY_ROOT.glob(pattern)]:
            if not path.is_file() or not path.resolve().is_relative_to(REPOSITORY_ROOT):
                continue
            day = 1 if path.name.lower() == "readme.md" else int(path.name[:2])
            if not 1 <= day <= 30:
                continue
            guides[f"{language}-{path.name}"] = (
                f"第 {day} 天 · {label}", path.relative_to(REPOSITORY_ROOT).as_posix(),
            )
    return guides


GUIDES = {
    "local-practice": ("本机实践与安装指南", "camp-game/guides/local-practice.md"),
    **_textbook_guides(),
}
IMAGE_ROOT = REPOSITORY_ROOT / "images"
TEXTBOOK_IMAGES = {
    "textbook-images/" + path.relative_to(IMAGE_ROOT).as_posix(): path
    for pattern in ("*.png", "mongoDB/*.png")
    for path in IMAGE_ROOT.glob(pattern)
    if path.is_file() and path.resolve().is_relative_to(IMAGE_ROOT)
}


def read_guide(guide_id):
    """只读取已登记的实践指南，不把请求内容当作文件路径。"""
    guide = GUIDES.get(guide_id)
    if guide is None:
        raise RequestError(404, "not_found", "没有找到这份实践指南。")
    return _read_text(guide[0], guide[1])


def read_reference(lesson_id):
    """返回课程对应的教材标题和原文，拒绝未知课程及过大文件。"""
    lesson = LESSONS.get(lesson_id)
    if lesson is None:
        raise RequestError(404, "not_found", "没有找到这节课的教材。")
    return _read_text(lesson["reference_title"], lesson["reference"])


def _read_text(title, relative_path):
    try:
        with (REPOSITORY_ROOT / relative_path).open("rb") as source:
            content = source.read(REFERENCE_LIMIT + 1)
        if len(content) > REFERENCE_LIMIT:
            raise RequestError(503, "reference_unavailable", "教材文件过大，请检查本地课程文件。")
        return {"title": title, "text": content.decode("utf-8")}
    except (OSError, UnicodeError) as error:
        raise RequestError(503, "reference_unavailable", "暂时无法读取中文教材，请检查本地课程文件后重试。") from error
