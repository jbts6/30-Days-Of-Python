"""将学习代码送入一次性的受限 Linux 容器。"""
from dataclasses import dataclass
import base64
import hashlib
import json
import logging
import re
import subprocess
import threading
import time
import uuid
from pathlib import Path

from .execution_io import OutputCapture, send_source
from .course_environment import COURSE_LABEL, course_fingerprint
from .limits import (
    EXECUTION_SECONDS, IMAGE, MEMORY, STARTUP_SECONDS, validate_cases, validate_globals, validate_source,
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
    cases: tuple = ()
    project: dict | None = None


def parse_cases(output, count):
    """校验容器返回的有界信封，损坏协议不能算作运行成功。"""
    messages = {"succeeded": "代码已运行。", "failed": "Python 报错了，草稿已保留。",
                "timeout": "一组检查运行超时，请检查循环是否会结束。",
                "output_limit": "一组检查输出过多，请检查重复打印。"}
    try:
        rows = json.loads(output)
        if not isinstance(rows, list) or len(rows) != count:
            raise ValueError("检查组数不匹配")
        results = []
        for row in rows:
            if not isinstance(row, dict) or set(row) != {"status", "stdout", "exit_code"}:
                raise ValueError("检查结果字段不正确")
            status, text, code = row["status"], row["stdout"], row["exit_code"]
            if status not in messages or not isinstance(text, str):
                raise ValueError("检查结果类型不正确")
            if code is not None and type(code) is not int:
                raise ValueError("返回码类型不正确")
            if status == "succeeded" and code != 0:
                raise ValueError("成功状态与返回码不符")
            results.append(RunResult(status, text, code, messages[status]))
        chosen = next((r for r in results if r.status != "succeeded"), results[0])
        return RunResult(chosen.status, results[0].stdout, chosen.exit_code, chosen.message, tuple(results))
    except (ValueError, TypeError):
        return RunResult("unavailable", message="实验结果传输不完整，请重新运行。")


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
            image = self._docker("image", "inspect", self.image, "--format", "{{json .Config.Labels}}")
            if image.returncode:
                return {"available": False, "message": "Python 镜像还没准备好。请运行 start.py --prepare。"}
            if self.image == IMAGE:
                try:
                    labels = json.loads(image.stdout)
                except json.JSONDecodeError:
                    labels = None
                if not isinstance(labels, dict) or labels.get(COURSE_LABEL) != course_fingerprint():
                    return {"available": False, "message": "课程镜像与当前课例版本不一致，请运行 start.py --prepare 更新。"}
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

    def run(self, code, cancel_event=None, globals=None, cases=None, *, validator=None):
        """执行一段代码，保证结束、异常、超时和取消都回收容器。"""
        validate_source(code)
        sensor_globals = validate_globals(globals)
        checked_cases = validate_cases(cases) if cases is not None else None
        if validator is not None and cases is None:
            raise ValueError("系统验证需要提供分组输入。")
        if cases is not None and globals is not None:
            raise ValueError("单组传感器与多组检查不能同时提供。")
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
            return self._observe(process, code, sensor_globals, cancel_event, checked_cases, validator)
        except (OSError, subprocess.TimeoutExpired) as error:
            LOGGER.warning("Docker operation failed: %s", type(error).__name__)
            return RunResult("unavailable", message="Python 实验室连接中断。确认 Docker 已启动后重新运行。")
        finally:
            self._remove(name)
            if process is not None:
                self._close_process(process)
            self._lock.release()

    def run_project(self, workspace, cases, profile, cancel_event=None):
        """执行固定配置的真实多文件项目，沿用同一存档执行锁。"""
        from .project_runner import run_project
        return run_project(self, workspace, cases, profile, cancel_event)

    def _observe(self, process, code, globals, cancel_event, cases=None, validator=None):
        capture = OutputCapture()
        reader = threading.Thread(target=capture.read, args=(process.stdout,), daemon=True)
        writer = threading.Thread(target=send_source, args=(process.stdin, code, globals, cases, validator), daemon=True)
        reader.start()
        writer.start()
        started_at, ready_at = time.monotonic(), None
        reason = None
        seconds = EXECUTION_SECONDS if cases is None else min((5 if len(cases) == 1 else 2) * len(cases) + 1, 15)
        while process.poll() is None or not capture.finished.is_set():
            now = time.monotonic()
            if capture.ready.is_set() and ready_at is None:
                ready_at = now
            reason = self._stop_reason(capture, cancel_event, now, started_at, ready_at, seconds)
            if reason:
                break
            time.sleep(0.02)
        reason = reason or self._stop_reason(
            capture, cancel_event, time.monotonic(), started_at, ready_at, seconds,
        )
        if reason:
            return RunResult(reason[0], "" if cases is not None else capture.text(), message=reason[1])
        if cancel_event.is_set():
            return RunResult("cancelled", "" if cases is not None else capture.text(), message="本次运行已取消。")
        if not capture.ready.is_set() or capture.error:
            return RunResult("unavailable", message="实验容器启动失败，请检查 Docker 后重试。")
        exit_code = process.returncode
        if cases is not None:
            return parse_cases(capture.text(), len(cases)) if exit_code == 0 else RunResult("unavailable", message="多组实验意外中断，请重新运行。")
        status = "succeeded" if exit_code == 0 else "failed"
        return RunResult(status, capture.text(), exit_code, "代码已运行。" if exit_code == 0 else "Python 报错了，草稿已保留。")

    @staticmethod
    def _stop_reason(capture, cancel_event, now, started_at, ready_at, seconds=EXECUTION_SECONDS):
        if cancel_event.is_set():
            return "cancelled", "本次运行已取消，草稿仍在。"
        if capture.exceeded.is_set():
            return "output_limit", "输出超过 16 KiB，已停止。检查是否重复打印太多次。"
        if ready_at is None and now - started_at > STARTUP_SECONDS:
            return "unavailable", "容器启动超过 10 秒。请确认 Docker 正常后重试。"
        if ready_at is not None and now - ready_at > seconds:
            return "timeout", f"运行超过 {seconds} 秒，已停止。检查是否有不会结束的循环。"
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
        from .project_resources import cleanup_networks
        cleanup_networks(self)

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
