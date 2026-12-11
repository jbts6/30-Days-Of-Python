"""容器内项目执行器：真实命令、独立输入、可信核验与有界产物。"""
import base64
import contextlib
import hashlib
import io
import json
import os
from pathlib import Path
import signal
import subprocess
import sys
import time

OUTPUT_LIMIT = 64 * 1024
IMAGE_LIMIT = 1_000_000


def write_inputs(payload, root):
    """把本组文件写入空工作区，并固定公开输入文件。"""
    root.mkdir(parents=True)
    for name, source in {**payload["workspace"]["files"], **payload["profile"]["fixtures"]}.items():
        path = root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(source, encoding="utf-8")
    (root / "input.json").write_text(json.dumps(payload["case"]["inputs"], ensure_ascii=False), encoding="utf-8")
    (root / ".camp-commands").write_text(payload["workspace"]["commands"], encoding="utf-8")
    (root / ".camp-stdin").write_text(payload["case"].get("stdin", payload["workspace"]["stdin"]), encoding="utf-8")


def environment(payload):
    """离线 pip 与无界面绘图仍调用真实 Python 包。"""
    result = dict(os.environ)
    result.update(HOME="/tmp", MPLBACKEND="Agg", MPLCONFIGDIR="/tmp/matplotlib",
                  PYTHONUNBUFFERED="1", PYTHONDONTWRITEBYTECODE="1",
                  PIP_NO_INDEX="1", PIP_FIND_LINKS="/wheelhouse", PIP_DISABLE_PIP_VERSION_CHECK="1",
                  OPENBLAS_NUM_THREADS="1", OMP_NUM_THREADS="1", MKL_NUM_THREADS="1")
    if payload.get("mongo_uri"):
        result["MONGO_URI"] = payload["mongo_uri"]
    return result


def wait_mongo(uri):
    """等待本组专用 Mongo 服务真正接受查询。"""
    if not uri:
        return
    from pymongo import MongoClient
    with MongoClient(uri, serverSelectionTimeoutMS=12000) as client:
        client.admin.command("ping")


def execute_commands(payload, root, env):
    """前台命令结束后保留后台服务，供课程校验器联调。"""
    output = root / ".camp-output"
    with (root / ".camp-stdin").open("rb") as stdin, output.open("wb") as stdout:
        process = subprocess.Popen(["bash", "--noprofile", "--norc", "-e", ".camp-commands"],
                                   cwd=root, env=env, stdin=stdin, stdout=stdout,
                                   stderr=subprocess.STDOUT, start_new_session=True)
        deadline = time.monotonic() + payload["seconds"]
        while process.poll() is None:
            if output.stat().st_size > OUTPUT_LIMIT:
                return process, "output_limit", "终端输出超过 64 KiB。"
            if time.monotonic() > deadline:
                return process, "timeout", "项目命令运行超时。"
            time.sleep(0.03)
    return process, "succeeded" if process.returncode == 0 else "failed", ""


def check_project(payload, root, stdout):
    """在命令完成后执行课程校验器，忽略学生打印的协议内容。"""
    namespace = {"__name__": "__camp_validator__", "case": payload["case"],
                 "input_data": payload["case"]["inputs"], "workspace": root,
                 "stdout": stdout, "mongo_uri": payload.get("mongo_uri", "")}
    previous = Path.cwd()
    try:
        os.chdir(root)
        with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
            exec(compile(payload["profile"]["validator"], "<课程校验器>", "exec"), namespace)
    finally:
        os.chdir(previous)
    checks = namespace.get("checks")
    encoded = json.dumps(checks, ensure_ascii=False, allow_nan=False)
    if not isinstance(checks, list) or not 1 <= len(checks) <= 24 or len(encoded.encode()) > 16384:
        raise ValueError("课程校验结果超出有界协议。")
    return checks


def collect_artifacts(paths, root):
    """只返回明确允许、未越界且严格小于 1 MB 的真实图片。"""
    from PIL import Image
    artifacts = []
    for name in paths:
        path = root / name
        if not path.exists():
            raise ValueError(f"没有生成图片：{name}")
        if path.is_symlink() or not path.resolve().is_relative_to(root.resolve()) or not path.is_file():
            raise ValueError("产物路径必须留在项目工作区。")
        size = path.stat().st_size
        if not 0 < size < IMAGE_LIMIT:
            raise ValueError(f"图片 {name} 必须严格小于 1,000,000 字节。")
        data = path.read_bytes()
        with Image.open(io.BytesIO(data)) as picture:
            if picture.format not in ("PNG", "JPEG") or picture.width * picture.height > 16_000_000:
                raise ValueError("只支持尺寸受限的 PNG/JPEG 图片。")
            mime, width, height = Image.MIME[picture.format], picture.width, picture.height
            picture.verify()
        artifacts.append({"path": name, "mime": mime, "bytes": size,
                          "width": width, "height": height, "sha256": hashlib.sha256(data).hexdigest(),
                          "data": base64.b64encode(data).decode("ascii")})
    return artifacts


def stop_process(process):
    if process is not None:
        try:
            os.killpg(process.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        process.wait(timeout=2)


def run_case(payload):
    """一容器一组数据，返回真实退出码、断言及图片。"""
    root, process = Path("/work/project"), None
    row = {"case_id": payload["case"]["id"], "status": "failed", "exit_code": None,
           "stdout": "", "checks": [], "artifacts": [], "message": ""}
    try:
        write_inputs(payload, root)
        env = environment(payload)
        os.environ.update(env)
        wait_mongo(payload.get("mongo_uri"))
        process, row["status"], row["message"] = execute_commands(payload, root, env)
        row["exit_code"] = process.poll()
        row["stdout"] = (root / ".camp-output").read_bytes()[:OUTPUT_LIMIT].decode("utf-8", errors="replace")
        if row["status"] == "succeeded":
            row["checks"] = check_project(payload, root, row["stdout"])
            row["artifacts"] = collect_artifacts(payload["profile"]["artifacts"], root)
            if not all(check.get("passed") is True for check in row["checks"]):
                row["status"], row["message"] = "failed", "项目尚未通过全部公开检查。"
    except Exception as error:
        row["status"] = "failed"
        row["message"] = f"项目核验失败：{type(error).__name__}: {str(error)[:400]}"
    finally:
        stop_process(process)
    return row


if __name__ == "__main__":
    request = json.loads(sys.stdin.buffer.read(768 * 1024))
    print(json.dumps(run_case(request), ensure_ascii=False, allow_nan=False))
