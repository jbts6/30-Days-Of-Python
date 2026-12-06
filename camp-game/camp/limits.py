"""学习代码与请求的资源边界。"""

IMAGE = "python:3.14-slim"
SOURCE_BYTES = 16 * 1024
OUTPUT_BYTES = 16 * 1024
REQUEST_BYTES = 256 * 1024
EXECUTION_SECONDS = 5
STARTUP_SECONDS = 10
MEMORY = "256m"


def validate_source(code):
    """按 UTF-8 字节数校验源码，保持玩家输入。"""
    if not isinstance(code, str):
        raise ValueError("代码必须是一段文字。")
    if not code.strip():
        raise ValueError("先写一句代码，或恢复示例再运行。")
    if len(code.encode("utf-8")) > SOURCE_BYTES:
        raise ValueError("代码超过 16 KiB，请缩短后再运行。")
    if "\x00" in code:
        raise ValueError("代码含有无法执行的空字符。")
    return code
