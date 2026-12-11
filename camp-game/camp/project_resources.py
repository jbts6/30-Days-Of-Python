"""项目专用容器与 Mongo 内部网络的固定资源配置。"""
import base64
import logging
from pathlib import Path
import re
import subprocess
from .project_protocol import LAB_IMAGE, MONGO_IMAGE

LOGGER = logging.getLogger(__name__)
PROJECT_LABEL = "io.restartcamp.project=1"
_SOURCE = Path(__file__).resolve().parents[1] / "runtime-lab" / "launcher.py"


def create_arguments(runner, name, network=None):
    """独立于旧课的权限和资源预算，允许在 tmpfs 内真实执行 venv。"""
    launcher = "import base64;exec(compile(base64.b64decode('" + base64.b64encode(_SOURCE.read_bytes()).decode() + "'),'<项目执行器>','exec'))"
    return ["create", "--pull=never", "--name", name,
            "--label", "io.restartcamp.runner=1", "--label", runner.scope_label,
            "--label", PROJECT_LABEL, "--network=" + (network or "none"),
            "--read-only", "--cap-drop=ALL", "--security-opt=no-new-privileges",
            "--user=65534:65534", "--memory=1g", "--memory-swap=1g", "--cpus=1",
            "--pids-limit=128", "--ulimit=nofile=256:256", "--shm-size=16m",
            "--log-driver=none", "--init", "--tmpfs=/work:rw,nosuid,nodev,size=512m,mode=1777",
            "--tmpfs=/tmp:rw,nosuid,nodev,size=128m,mode=1777", "--workdir=/work",
            "--interactive", LAB_IMAGE, "python", "-I", "-u", "-c", launcher]


def prepare_mongo(runner, name):
    """每一组使用新的数据库容器与 internal 网络，没有宿主端口。"""
    network, mongo = name + "-net", name + "-mongo"
    created = runner._docker("network", "create", "--internal", "--label", PROJECT_LABEL,
                             "--label", runner.scope_label, network)
    if created.returncode:
        raise RuntimeError("未能创建项目内部网络。")
    result = runner._docker("run", "--detach", "--pull=never", "--name", mongo,
                           "--label", "io.restartcamp.runner=1", "--label", PROJECT_LABEL,
                           "--label", runner.scope_label, "--network", network, "--network-alias=mongo",
                           "--read-only", "--cap-drop=ALL", "--security-opt=no-new-privileges",
                           "--user=999:999", "--memory=512m", "--memory-swap=512m",
                           "--cpus=1", "--pids-limit=96", "--log-driver=none",
                           "--tmpfs=/data/db:rw,nosuid,nodev,size=512m,mode=1777",
                           "--tmpfs=/data/configdb:rw,nosuid,nodev,size=16m,mode=1777",
                           "--tmpfs=/tmp:rw,nosuid,nodev,size=16m,mode=1777",
                           MONGO_IMAGE, "mongod", "--bind_ip_all", "--wiredTigerCacheSizeGB", "0.25")
    if result.returncode:
        raise RuntimeError("MongoDB 镜像未准备或服务启动失败。")
    return network, "mongodb://mongo:27017/camp"


def remove_case(runner, name, mongo):
    """所有结束路径都先清容器，再删除专属网络。"""
    runner._remove(name)
    if mongo:
        runner._remove(name + "-mongo")
        remove_network(runner, name + "-net")


def remove_network(runner, name):
    try:
        result = runner._docker("network", "rm", name)
        if result.returncode and "not found" not in result.stderr:
            LOGGER.error("项目网络未能清理：%s", name)
    except (OSError, subprocess.TimeoutExpired):
        LOGGER.exception("项目网络清理中断：%s", name)


def cleanup_networks(runner):
    """启动恢复只清理当前存档作用域的内部网络。"""
    result = runner._docker("network", "ls", "--quiet", "--filter", "label=" + PROJECT_LABEL,
                           "--filter", "label=" + runner.scope_label)
    if result.returncode:
        raise RuntimeError("未能检查项目遗留网络。")
    for name in result.stdout.split():
        if not re.fullmatch(r"[a-f0-9]{12,64}", name):
            raise RuntimeError("Docker 返回了无法识别的网络标识。")
        remove_network(runner, name)
