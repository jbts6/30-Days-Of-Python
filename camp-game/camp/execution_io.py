"""有界读取 Docker 输出，不在内存里堆积学习程序输出。"""
import json
import threading

from .limits import OUTPUT_BYTES

READY_MARKER = b"\x1eRESTART_CAMP_READY\x1f\n"


class OutputCapture:
    """收集有上限的合并输出，并识别解释器就绪信号。"""

    def __init__(self):
        self.ready = threading.Event()
        self.exceeded = threading.Event()
        self.finished = threading.Event()
        self.data = bytearray()
        self.error = None
        self._prefix = bytearray()

    def read(self, stream):
        """分块读取管道；达到上限后继续丢弃，等待调度器终止。"""
        try:
            while block := stream.read1(1024):
                self._consume(block)
        except (OSError, ValueError) as error:
            self.error = error
        finally:
            self.finished.set()

    def _consume(self, block):
        if not self.ready.is_set():
            self._prefix.extend(block)
            if self._prefix.startswith(READY_MARKER):
                block = bytes(self._prefix[len(READY_MARKER):])
                self._prefix.clear()
                self.ready.set()
            elif READY_MARKER.startswith(self._prefix):
                return
            else:
                block = bytes(self._prefix)
                self._prefix.clear()
        remaining = OUTPUT_BYTES - len(self.data)
        self.data.extend(block[:remaining])
        if len(block) > remaining:
            self.exceeded.set()

    def text(self):
        """以 UTF-8 返回输出，允许被截断的最后一个字符。"""
        decoded = bytes(self.data).decode("utf-8", errors="replace")
        return decoded.encode("utf-8")[:OUTPUT_BYTES].decode("utf-8", errors="ignore")


def send_source(stream, source, globals=None, cases=None, validator=None):
    """单独写线程防止标准输入管道堵住取消与超时检查。"""
    try:
        values = {"cases": cases} if cases is not None else {"globals": globals or {}}
        if validator is not None:
            values["validator"] = validator
        envelope = json.dumps({"code": source, **values}, ensure_ascii=False)
        stream.write(envelope.encode("utf-8"))
        stream.flush()
    except (BrokenPipeError, OSError):
        # 容器提前退出时由执行状态与返回码报告原因。
        return
    finally:
        stream.close()
