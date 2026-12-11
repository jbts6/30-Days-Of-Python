"""真实四组项目执行编排，逐组回收容器、文件和数据库。"""
import json
import logging
import subprocess
import threading
import time
import uuid
from .project_protocol import PROJECT_SECONDS, RESPONSE_BYTES, checked_request, parse_case, result_from_cases
from .project_resources import create_arguments, prepare_mongo, remove_case

LOGGER = logging.getLogger(__name__)


class ProjectStopped(Exception):
    def __init__(self, status, message):
        self.status, self.message = status, message
        super().__init__(message)


def _check_stop(cancel, deadline):
    if cancel.is_set():
        raise ProjectStopped("cancelled", "本次项目运行已取消，结果没有应用。")
    if time.monotonic() >= deadline:
        raise ProjectStopped("timeout", "项目总运行超过 120 秒，已回收所有运行资源。")


def _read_output(stream, capture):
    try:
        while chunk := stream.read(32768):
            capture["size"] += len(chunk)
            if capture["size"] > RESPONSE_BYTES:
                capture["overflow"] = True
                break
            capture["parts"].append(chunk)
    except OSError as error:
        capture["error"] = str(error)


def _send_payload(stream, payload):
    try:
        stream.write(json.dumps(payload, ensure_ascii=False).encode())
        stream.flush()
    except (BrokenPipeError, OSError):
        LOGGER.debug("项目载荷发送被容器退出中断。")
    finally:
        stream.close()


def _observe(runner, name, payload, cancel, deadline):
    process = subprocess.Popen(["docker", "start", "--attach", "--interactive", name],
                               stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                               creationflags=runner._creationflags())
    capture = {"size": 0, "parts": [], "overflow": False, "error": None}
    reader = threading.Thread(target=_read_output, args=(process.stdout, capture), daemon=True)
    writer = threading.Thread(target=_send_payload, args=(process.stdin, payload), daemon=True)
    reader.start()
    writer.start()
    try:
        while process.poll() is None or reader.is_alive():
            _check_stop(cancel, deadline)
            if capture["overflow"]:
                raise ProjectStopped("output_limit", "项目结果超过允许大小。")
            time.sleep(0.03)
        _check_stop(cancel, deadline)
        if process.returncode != 0 or capture["error"] or capture["overflow"]:
            raise RuntimeError("项目容器连接中断或返回了无效结果。")
        return b"".join(capture["parts"]).decode("utf-8")
    finally:
        if process.poll() is None:
            runner._remove(name)
        runner._close_process(process)
        reader.join(timeout=2)
        writer.join(timeout=2)


def _execute_case(runner, workspace, case, profile, cancel, deadline):
    name = f"restartcamp-{runner.scope}-project-{uuid.uuid4().hex}"
    try:
        _check_stop(cancel, deadline)
        network, uri = prepare_mongo(runner, name) if profile["mongo"] else (None, "")
        _check_stop(cancel, deadline)
        created = runner._docker(*create_arguments(runner, name, network))
        if created.returncode:
            LOGGER.warning("项目容器创建失败：%s", created.stderr[:500])
            raise RuntimeError("项目镜像尚未准备，请运行 start.py --prepare-lab。")
        payload = {"workspace": workspace, "case": case, "profile": profile, "mongo_uri": uri,
                   "seconds": max(1, min(40, deadline - time.monotonic() - 2))}
        output = _observe(runner, name, payload, cancel, deadline)
        try:
            row = parse_case(output, case["id"], profile["artifacts"])
            if profile["mongo"] and row["status"] != "succeeded":
                state = runner._docker("inspect", "--format", "{{json .State}}", name + "-mongo")
                LOGGER.warning("Mongo 项目失败时的进程状态：%s", state.stdout[:1000])
            return row
        except (ValueError, TypeError, KeyError, UnicodeError) as error:
            LOGGER.warning("项目协议无效：%s", str(error)[:300])
            raise RuntimeError("项目结果传输不完整，请重新运行。") from error
    finally:
        remove_case(runner, name, profile["mongo"])


def run_project(runner, workspace, cases, profile, cancel_event=None):
    """一次获得执行锁，每组全新容器；失败、取消和异常均回收。"""
    from .runner import RunResult
    workspace, cases, profile = checked_request(workspace, cases, profile)
    cancel, rows = cancel_event or threading.Event(), []
    if not runner._lock.acquire(blocking=False):
        return RunResult("unavailable", message="已有代码正在运行，请先等待或取消。")
    deadline = time.monotonic() + PROJECT_SECONDS
    try:
        for case in cases:
            rows.append(_execute_case(runner, workspace, case, profile, cancel, deadline))
        _check_stop(cancel, deadline)
        return result_from_cases(rows)
    except ProjectStopped as error:
        return result_from_cases(rows, status=error.status, message=error.message)
    except (OSError, subprocess.TimeoutExpired, RuntimeError) as error:
        LOGGER.warning("项目运行中断：%s", error)
        return result_from_cases(rows, status="unavailable", message=str(error)[:500])
    finally:
        runner._lock.release()
