"""显式运行实际 Docker 隔离验收；不会访问宿主个人文件。"""
import argparse
import json
import re
import subprocess
import threading
import uuid

from camp.limits import OUTPUT_BYTES
from camp.runner import DockerRunner


def docker(*args):
    """有超时地调用 Docker，失败即停止验收。"""
    return subprocess.run(
        ["docker", *args], check=True, capture_output=True,
        text=True, encoding="utf-8", timeout=15,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    ).stdout


def check_configuration(runner):
    """先检查无宿主挂载及权限配置，再运行文件保护试验。"""
    name = "restartcamp-inspect-" + uuid.uuid4().hex
    docker(*runner.create_arguments(name))
    try:
        config = json.loads(docker("inspect", name))[0]
        host = config["HostConfig"]
        assert not config["Mounts"], "不允许宿主挂载"
        assert not host.get("Binds"), "不允许目录绑定"
        assert host["ReadonlyRootfs"] and host["NetworkMode"] == "none"
        assert config["Config"]["User"] == "65534:65534"
        assert host["Memory"] == 256 * 1024 * 1024
        assert host["MemorySwap"] == host["Memory"]
        assert host["PidsLimit"] == 32 and host["NanoCpus"] == 1_000_000_000
        assert host["CapDrop"] == ["ALL"]
        assert "no-new-privileges" in host["SecurityOpt"]
        assert set(host["Tmpfs"]) == {"/work", "/tmp"}
        print("通过：无宿主挂载、普通用户、只读系统、无网络及资源限制。")
    finally:
        docker("rm", "--force", name)


def check_execution(runner):
    """验收输出、文件读写、网络、异常、超时、输出限制和取消。"""
    normal = runner.run("print(2 + 3)")
    assert normal.status == "succeeded" and normal.stdout == "5\n", normal
    print("通过：真实 Python 输出 5。")
    probe = '''
from pathlib import Path
import os, socket
assert os.getuid() == 65534
Path('/work/note.txt').write_text('营地记录', encoding='utf-8')
assert Path('/work/note.txt').read_text(encoding='utf-8') == '营地记录'
try:
    Path('/usr/local/camp-probe').write_text('x')
    raise AssertionError('系统目录不应该可以写入')
except OSError:
    pass
assert not Path('/var/run/docker.sock').exists()
connection = socket.socket()
connection.settimeout(0.5)
assert connection.connect_ex(('1.1.1.1', 80)) != 0
connection.close()
print('隔离有效')
'''
    sandbox = runner.run(probe)
    assert sandbox.status == "succeeded" and "隔离有效" in sandbox.stdout, sandbox
    print("通过：临时目录可读写，系统不可写，外网与 Docker 接口不可达。")
    failure = runner.run("print(1 / 0)")
    assert failure.status == "failed" and "ZeroDivisionError" in failure.stdout, failure
    print("通过：真实 Python 异常可返回。")
    timeout = runner.run("while True: pass")
    assert timeout.status == "timeout", timeout
    print("通过：无限循环被终止。")
    overflow = runner.run("while True: print('x' * 1024)")
    assert overflow.status == "output_limit", overflow
    assert len(overflow.stdout.encode()) <= OUTPUT_BYTES
    print("通过：超量输出被截断并终止。")
    unicode_output = runner.run("print('中' * 6000)")
    assert unicode_output.status == "output_limit", unicode_output
    assert len(unicode_output.stdout.encode("utf-8")) <= OUTPUT_BYTES
    print("通过：中文截断后的返回文本仍在字节限额内。")
    cancelled = threading.Event()
    timer = threading.Timer(1.5, cancelled.set)
    timer.start()
    try:
        result = runner.run("while True: pass", cancelled)
        assert result.status == "cancelled", result
    finally:
        timer.cancel()
    print("通过：正在执行的代码可以取消。")


def check_tracebacks(runner):
    """检查真实容器只返回玩家回溯，并保留源码的实际行号。"""
    probes = [
        ("print(1 / 0)", {}, "ZeroDivisionError", 1),
        ("print(water_levl < 50)", {"water_level": 50}, "NameError", 1),
        ("if water_level < 50\n    print(True)", {"water_level": 50}, "SyntaxError", 1),
        ("print('开始检查')\nprint(missing_name)", {}, "NameError", 2),
    ]
    for code, globals, error_name, line in probes:
        result = runner.run(code, globals=globals)
        assert result.status == "failed" and error_name in result.stdout, result
        frames = re.findall(r'File "([^"]+)", line (\d+)', result.stdout)
        assert frames == [("<学习代码>", str(line))], result.stdout
    print("通过：运行时错误、传感器变量错误与语法错误仅指向玩家代码的实际行号。")


def check_course_files(runner):
    """证明课例只读，普通临时写入不跨公开条件共享。"""
    code = '''
from pathlib import Path
source = Path('/course/archive/north.txt')
assert '山顶站' in source.read_text(encoding='utf-8')
try:
    source.write_text('不能改写', encoding='utf-8')
    raise AssertionError('课例应该只读')
except OSError:
    pass
for folder in ('/work', '/tmp'):
    note = Path(folder) / 'case-note.txt'
    assert not note.exists(), '前一组临时文件不应保留'
    note.write_text('本组记录', encoding='utf-8')
print('课例只读，临时记录独立')
'''
    result = runner.run(code, cases=[{"group": 1}, {"group": 2}])
    assert result.status == "succeeded" and len(result.cases) == 2, result
    assert all(row.stdout.strip() == "课例只读，临时记录独立" for row in result.cases), result
    print("通过：/course只读，/work与/tmp文件不跨检查组共享。")


def main():
    """仅在显式指定 --docker 后操作本应用验收容器。"""
    parser = argparse.ArgumentParser(description="重启营地执行器验收")
    parser.add_argument("--docker", action="store_true", required=True)
    parser.parse_args()
    runner = DockerRunner(scope="check-" + uuid.uuid4().hex)
    state = runner.availability()
    if not state["available"]:
        raise SystemExit(state["message"])
    try:
        check_tracebacks(runner)
        check_configuration(runner)
        check_course_files(runner)
        check_execution(runner)
    finally:
        runner.cleanup()
    remaining = docker(
        "ps", "--all", "--quiet", "--filter", "label=" + runner.scope_label,
    )
    assert not remaining.strip(), "本次验收留下了容器"
    print("通过：执行结束没有残留容器。")


if __name__ == "__main__":
    main()
