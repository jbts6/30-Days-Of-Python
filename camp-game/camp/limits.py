"""学习代码与请求的资源边界。"""
from copy import deepcopy

IMAGE = "restart-camp-course:2026-12-07"
SOURCE_BYTES = 16 * 1024
OUTPUT_BYTES = 16 * 1024
REQUEST_BYTES = 8 * 1024 * 1024
EXECUTION_SECONDS = 5
STARTUP_SECONDS = 10
MEMORY = "256m"
MAX_CASES = 8


def validate_source(code):
    """按 UTF-8 字节数校验源码，保持玩家输入。"""
    if not isinstance(code, str):
        raise ValueError("代码必须是一段文字。")
    if not code.strip():
        raise ValueError("先写一句代码再运行。")
    if len(code.encode("utf-8")) > SOURCE_BYTES:
        raise ValueError("代码超过 16 KiB，请缩短后再运行。")
    if "\x00" in code:
        raise ValueError("代码含有无法执行的空字符。")
    return code


def validate_globals(values):
    """复制每组输入，嵌套记录仅接受课程自带的国家数据快照。"""
    if values is None:
        return {}
    if not isinstance(values, dict):
        raise ValueError("传感器数据格式不正确。")
    if len(values) > 16:
        raise ValueError("输入变量过多。")
    checked = {}
    for name, value in values.items():
        if not isinstance(name, str) or not name.isidentifier():
            raise ValueError("传感器名称必须是有效的 Python 标识符。")
        if name == "countries" and isinstance(value, list) and value and isinstance(value[0], dict):
            from .curriculum.content.d11_04_dataset_functions import COUNTRIES
            if value != COUNTRIES:
                raise ValueError("国家记录必须与教材提供的历史数据一致。")
            checked[name] = deepcopy(COUNTRIES)
            continue
        if isinstance(value, dict):
            if any(type(key) is not str or not key or len(key) > 128 for key in value):
                raise ValueError("字典的键必须是非空短文字。")
            entries = list(value.values())
        else:
            entries = value if isinstance(value, list) else [value]
        if len(entries) > 16 or any(type(item) not in (int, str, bool) or (isinstance(item, str) and len(item) > 128) for item in entries):
            raise ValueError("输入只能是整数、短文字、布尔值或最多16项的浅列表、浅字典。")
        checked[name] = value.copy() if isinstance(value, (list, dict)) else value
    return checked


def validate_cases(cases):
    """限制一次执行的公开条件数，并复制每组输入。"""
    if not isinstance(cases, list) or not 1 <= len(cases) <= MAX_CASES:
        raise ValueError("一次运行需要 1 至 8 组检查条件。")
    return [validate_globals(case) for case in cases]
