"""项目草稿的版本、文件路径与 UTF-8 资源边界。"""
from copy import deepcopy
import json
import re
from .limits import SOURCE_BYTES, validate_source

PROJECT_BYTES = 96 * 1024
FILE_BYTES = 32 * 1024
COMMAND_BYTES = 8 * 1024
STDIN_BYTES = 8 * 1024
ENVELOPE_BYTES = 256 * 1024
_RESERVED = {"input.json", ".camp-output", ".camp-stdin", ".camp-commands"}


def relative_path(value, *, reserved=True):
    """接受跨平台无歧义的工作区相对路径，拒绝系统保留名。"""
    if not isinstance(value, str) or not value or len(value) > 180:
        raise ValueError("文件名必须是有效的短相对路径。")
    if any(ord(char) < 32 for char in value) or any(char in value for char in "\\:<>|?*\""):
        raise ValueError("文件路径含有不支持的字符。")
    parts = value.split("/")
    for part in parts:
        if not part or part in (".", "..") or part.endswith((" ", ".")):
            raise ValueError("文件路径不能越过工作区或包含空目录。")
        if re.fullmatch(r"(?i)(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\..*)?", part):
            raise ValueError("文件名与系统保留名冲突。")
    if reserved and (value.casefold() in _RESERVED or parts[0].startswith(".camp-")):
        raise ValueError("input.json 与 .camp- 开头的文件由实验室提供。")
    return value


def _text(value, maximum, label):
    if not isinstance(value, str) or "\x00" in value:
        raise ValueError(f"{label}必须是不含空字符的文字。")
    try:
        if len(value.encode("utf-8")) > maximum:
            raise ValueError(f"{label}超过允许的大小。")
    except UnicodeEncodeError as error:
        raise ValueError(f"{label}含有无法保存的字符。") from error
    return value


def validate_workspace(workspace, lesson=None):
    """校验完整工作区，不改写任何玩家源文件或命令。"""
    if not isinstance(workspace, dict) or set(workspace) != {"version", "files", "commands", "stdin"}:
        raise ValueError("项目草稿必须包含 version、files、commands 与 stdin。")
    if type(workspace["version"]) is not int or workspace["version"] != 1:
        raise ValueError("暂不支持这个项目草稿版本。")
    files = workspace["files"]
    if not isinstance(files, dict) or not 1 <= len(files) <= 24:
        raise ValueError("一个项目需要 1 至 24 个文件。")
    total, seen = 0, set()
    allowed = (lesson or {}).get("project", {}).get("allowedFiles")
    for name, source in files.items():
        relative_path(name)
        if name.casefold() in seen or (allowed is not None and name not in allowed):
            raise ValueError("项目文件重复，或不属于本课允许编辑的文件。")
        seen.add(name.casefold())
        total += len(_text(source, FILE_BYTES, "单个文件").encode("utf-8"))
    if any(other.startswith(name + "/") for name in seen for other in seen):
        raise ValueError("同一路径不能同时作为文件与其他文件的父目录。")
    if total > PROJECT_BYTES:
        raise ValueError("项目源码总量超过 96 KiB。")
    _text(workspace["commands"], COMMAND_BYTES, "执行命令")
    _text(workspace["stdin"], STDIN_BYTES, "标准输入")
    return deepcopy(workspace)


def _unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("项目草稿含有重复字段。")
        result[key] = value
    return result


def decode_project_draft(code, lesson):
    """读取版本 1 的序列化项目草稿；课程对象只提供公开编辑限制。"""
    _text(code, ENVELOPE_BYTES, "项目草稿")
    try:
        workspace = json.loads(code, object_pairs_hook=_unique_object)
    except (json.JSONDecodeError, RecursionError) as error:
        raise ValueError("项目草稿格式不完整，请恢复示例后重新编辑。") from error
    return validate_workspace(workspace, lesson)


def validate_draft(lesson, code, allow_empty=True):
    """保存与运行共用的草稿入口，保留旧单文件课程的限制。"""
    if lesson.get("project") is not None:
        workspace = decode_project_draft(code, lesson)
        if not allow_empty and not workspace["commands"].strip():
            raise ValueError("先写执行命令，再运行项目。")
    else:
        _text(code, SOURCE_BYTES, "代码草稿")
        if not allow_empty:
            validate_source(code)
    return code
