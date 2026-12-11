"""准备实验室并启动重启营地。"""
import argparse
import os
from pathlib import Path
import subprocess
import sqlite3
import sys
import threading
import webbrowser

from camp.http_server import LocalServer
from camp.instance import InstanceLock
from camp.limits import IMAGE
from camp.course_environment import COURSE_LABEL, RUNTIME_ROOT, course_fingerprint
from camp.logging_setup import configure_logging
from camp.recovery import RecoveryService, RecoveryStore
from camp.runner import DockerRunner
from camp.service import GameService
from camp.store import RecoveryRequiredError, SaveStore


def default_data_dir():
    """存档放在用户应用目录，与课程仓库和容器分离。"""
    if sys.platform == "win32":
        base = Path(os.environ.get("LOCALAPPDATA", Path.home() / "AppData" / "Local"))
    elif sys.platform == "darwin":
        base = Path.home() / "Library" / "Application Support"
    else:
        base = Path(os.environ.get("XDG_DATA_HOME", Path.home() / ".local" / "share"))
    return base / "RestartCamp"


def prepare():
    """显式构建固定基础版本、带只读课例的课程镜像。"""
    print("正在准备 Python 实验室；首次需要取得基础镜像，再装入只读课例……", flush=True)
    try:
        result = subprocess.run(
            ["docker", "build", "--pull=false", "--tag", IMAGE,
             "--label", f"{COURSE_LABEL}={course_fingerprint()}", str(RUNTIME_ROOT)], timeout=600,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
    except (OSError, subprocess.TimeoutExpired) as error:
        raise SystemExit("无法准备镜像。确认 Docker 和网络正常后，重新运行 --prepare。") from error
    if result.returncode:
        raise SystemExit("课程镜像准备没有完成，请检查 Docker、网络和课例文件后重试。")
    print("实验室已准备好。再次运行 start.py 即可进入营地。")


def main():
    """绑定回环地址后运行本机个人游戏。"""
    parser = argparse.ArgumentParser(description="重启营地 · Python 的第一盏灯")
    parser.add_argument("--prepare", action="store_true", help="准备 Python 镜像后退出")
    parser.add_argument("--prepare-lab", action="store_true", help="准备多文件、数据分析与数据库实验镜像后退出")
    parser.add_argument("--no-browser", action="store_true", help="只启动服务")
    parser.add_argument("--data-dir", type=Path, default=default_data_dir(), help="指定独立存档目录")
    parser.add_argument("--port", type=int, default=8765, help="本机端口，默认 8765")
    args = parser.parse_args()
    if sys.version_info < (3, 14):
        raise SystemExit("请使用 Python 3.14 或更新版本启动营地。")
    configure_logging()
    if args.prepare:
        prepare()
        return
    if args.prepare_lab:
        from prepare_lab import prepare_lab
        prepare_lab()
        return
    if not 0 <= args.port <= 65535:
        raise SystemExit("端口应在 0 到 65535 之间。")
    try:
        with InstanceLock(args.data_dir.expanduser().resolve()):
            serve(args)
    except (OSError, RuntimeError, sqlite3.Error) as error:
        raise SystemExit(f"营地未能启动，原存档已保留：{error}") from error


def serve(args):
    """创建存档与服务，关闭时回收本次学习容器。"""
    try:
        data_dir = args.data_dir.expanduser().resolve()
        save_path = data_dir / "save.sqlite3"
        runner = DockerRunner(scope=data_dir)
        try:
            store = SaveStore(save_path)
        except RecoveryRequiredError as error:
            store = RecoveryStore(save_path, error)
            service = RecoveryService(store, runner)
        else:
            service = GameService(store, runner)
        server = LocalServer(("127.0.0.1", args.port), service)
    except (OSError, ValueError) as error:
        raise SystemExit(f"营地未能启动：{error}") from error
    availability = runner.availability()
    if availability["available"] and not getattr(service, "recovery_mode", False):
        try:
            runner.cleanup()
        except RuntimeError as error:
            server.server_close()
            raise SystemExit(str(error)) from error
    print(f"营地已打开：{server.origin}\n存档目录：{data_dir}\n按 Ctrl+C 关闭服务。", flush=True)
    if getattr(service, "recovery_mode", False):
        print("存档进入只读恢复模式。原文件已保留，请在网页中导出原始内容或导入有效备份。", flush=True)
    elif not availability["available"]:
        print(availability["message"] + "。网页仍可查看和保存。", flush=True)
    if not args.no_browser:
        threading.Timer(0.3, lambda: webbrowser.open(server.origin)).start()
    try:
        server.serve_forever(poll_interval=0.2)
    except KeyboardInterrupt:
        print("\n正在保存并关闭营地……", flush=True)
    finally:
        service.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()
