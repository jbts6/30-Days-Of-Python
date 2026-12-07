"""将学习代码送入一次性的受限 Linux 容器。"""
from dataclasses import dataclass
import base64
import hashlib
import logging
import re
import subprocess
import threading
import time
import uuid
from pathlib import Path

from .execution_io import OutputCapture, send_source
from .limits import (
    EXECUTION_SECONDS, IMAGE, MEMORY, STARTUP_SECONDS, validate_globals, validate_source,
)

LOGGER = logging.getLogger(__name__)
APP_LABEL = "io.restartcamp.runner=1"
_LAUNCHER_SOURCE = Path(__file__).with_name("launcher.py").read_bytes()
LAUNCHER = "import base64;exec(base64.b64decode('" + base64.b64encode(_LAUNCHER_SOURCE).decode("ascii") + "'))"


@dataclass(frozen=True)
class RunResult:
    """已限制大小的学习执行结果。"""

    status: str
    stdout: str = ""
    exit_code: int | None = None
    message: str = ""


class DockerRunner:
    """只管理本应用、本存档范围内创建的执行容器。"""

    def __init__(self, image=IMAGE, scope="local"):
        self.image = image
        self.scope = hashlib.sha256(str(scope).encode()).hexdigest()[:16]
        self.scope_label = f"io.restartcamp.scope={self.scope}"
        self._lock = threading.Lock()

    def availability(self):
        """检查 Linux Docker 与预先准备的镜像；不会隐式下载。"""
        try:
            version = self._docker("info", "--format", "{{.OSType}}")
            if version.returncode or version.stdout.strip() != "linux":
                return {"available": False, "message": "请启动 Docker Desktop，并切换到 Linux 容器。"}
            image = self._docker("image", "inspect", self.image, "--format", "{{.Id}}")
            if image.returncode:
                return {"available": False, "message": "Python 镜像还没准备好。请运行 start.py --prepare。"}
        except (OSError, subprocess.TimeoutExpired):
            return {"available": False, "message": "暂时连接不到 Docker。请启动 Docker Desktop 后重试。"}
        return {"available": True, "message": "Python 实验室已就绪"}

    def create_arguments(self, name):
        """返回固定的权限与资源配置，源码永不进入命令参数。"""
        return [
            "create", "--pull=never", "--name", name,
            "--label", APP_LABEL, "--label", self.scope_label,
            "--network=none", "--read-only", "--cap-drop=ALL",
            "--security-opt=no-new-privileges", "--user=65534:65534",
            "--memory=" + MEMORY, "--memory-swap=" + MEMORY,
            "--cpus=1", "--pids-limit=32", "--ulimit=nofile=64:64",
            "--shm-size=8m", "--log-driver=none", "--init",
            "--tmpfs=/work:rw,noexec,nosuid,nodev,size=16m,mode=1777",
            "--tmpfs=/tmp:rw,noexec,nosuid,nodev,size=16m,mode=1777",
            "--workdir=/work", "--interactive", self.image,
            "python", "-I", "-u", "-c", LAUNCHER,
        ]

    def run(self, code, cancel_event=None, globals=None):
        """执行一段代码，保证结束、异常、超时和取消都回收容器。"""
        validate_source(code)
        sensor_globals = validate_globals(globals)
        cancel_event = cancel_event or threading.Event()
        if not self._lock.acquire(blocking=False):
            return RunResult("unavailable", message="已有代码正在运行，请先等待或取消。")
        name = f"restartcamp-{self.scope}-{uuid.uuid4().hex}"
        process = None
        try:
            if cancel_event.is_set():
                return RunResult("cancelled", message="本次运行已取消，草稿仍在。")
            created = self._docker(*self.create_arguments(name))
            if created.returncode:
                LOGGER.warning("Docker create failed: %s", created.stderr[:1000])
                return RunResult("unavailable", message=self.availability()["message"] + "；未能创建实验容器。")
            process = subprocess.Popen(
                ["docker", "start", "--attach", "--interactive", name],
                stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT, creationflags=self._creationflags(),
            )
            return self._observe(process, code, sensor_globals, cancel_event)
        except (OSError, subprocess.TimeoutExpired) as error:
            LOGGER.warning("Docker operation failed: %s", type(error).__name__)
            return RunResult("unavailable", message="Python 实验室连接中断。确认 Docker 已启动后重新运行。")
        finally:
            self._remove(name)
            if process is not None:
                self._close_process(process)
            self._lock.release()

    def _observe(self, process, code, globals, cancel_event):
        capture = OutputCapture()
        reader = threading.Thread(target=capture.read, args=(process.stdout,), daemon=True)
        writer = threading.Thread(target=send_source, args=(process.stdin, code, globals), daemon=True)
        reader.start()
        writer.start()
        started_at, ready_at = time.monotonic(), None
        reason = None
        while process.poll() is None or not capture.finished.is_set():
            now = time.monotonic()
            if capture.ready.is_set() and ready_at is None:
                ready_at = now
            reason = self._stop_reason(capture, cancel_event, now, started_at, ready_at)
            if reason:
                break
            time.sleep(0.02)
        reason = reason or self._stop_reason(
            capture, cancel_event, time.monotonic(), started_at, ready_at,
        )
        if reason:
            return RunResult(reason[0], capture.text(), message=reason[1])
        if cancel_event.is_set():
            return RunResult("cancelled", capture.text(), message="本次运行已取消。")
        if not capture.ready.is_set() or capture.error:
            return RunResult("unavailable", message="实验容器启动失败，请检查 Docker 后重试。")
        exit_code = process.returncode
        status = "succeeded" if exit_code == 0 else "failed"
        return RunResult(status, capture.text(), exit_code, "代码已运行。" if exit_code == 0 else "Python 报错了，草稿已保留。")

    @staticmethod
    def _stop_reason(capture, cancel_event, now, started_at, ready_at):
        if cancel_event.is_set():
            return "cancelled", "本次运行已取消，草稿仍在。"
        if capture.exceeded.is_set():
            return "output_limit", "输出超过 16 KiB，已停止。检查是否重复打印太多次。"
        if ready_at is None and now - started_at > STARTUP_SECONDS:
            return "unavailable", "容器启动超过 10 秒。请确认 Docker 正常后重试。"
        if ready_at is not None and now - ready_at > EXECUTION_SECONDS:
            return "timeout", "运行超过 5 秒，已停止。检查是否有不会结束的循环。"
        return None

    def cleanup(self):
        """清理当前存档范围的遗留容器，不触碰其他 Docker 资源。"""
        result = self._docker(
            "container", "ls", "--all", "--quiet",
            "--filter", "label=" + APP_LABEL,
            "--filter", "label=" + self.scope_label,
        )
        if result.returncode:
            raise RuntimeError("Docker 暂时不可用，未能检查遗留容器。")
        names = result.stdout.split()
        if any(not re.fullmatch(r"[a-f0-9]{12,64}", name) for name in names):
            raise RuntimeError("Docker 返回了无法识别的容器标识。")
        if names:
            removed = self._docker("container", "rm", "--force", *names)
            if removed.returncode:
                raise RuntimeError("未能清理本次学习的遗留容器，请重启 Docker 后重试。")

    def _remove(self, name):
        try:
            result = self._docker("container", "rm", "--force", name)
            if result.returncode and "No such container" not in result.stderr:
                LOGGER.error("Container cleanup failed for %s", name)
        except (OSError, subprocess.TimeoutExpired):
            LOGGER.exception("Container cleanup interrupted for %s", name)

    @staticmethod
    def _close_process(process):
        if process.poll() is None:
            process.terminate()
        try:
            process.wait(timeout=2)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait(timeout=2)
        for stream in (process.stdin, process.stdout):
            if stream and not stream.closed:
                stream.close()

    @staticmethod
    def _creationflags():
        return getattr(subprocess, "CREATE_NO_WINDOW", 0)

    def _docker(self, *arguments):
        return subprocess.run(
            ["docker", *arguments], capture_output=True, text=True,
            encoding="utf-8", errors="replace", timeout=STARTUP_SECONDS,
            creationflags=self._creationflags(),
        )
