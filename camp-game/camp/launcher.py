"""容器内启动器；玩家源码与课程提供的调用代码分别编译。"""
import json
import os
import select
import shutil
import signal
import sys
import time
import traceback

READY = b"\x1eRESTART_CAMP_READY\x1f\n"
LEARNER_FILENAME = "<学习代码>"


def learner_traceback(value):
    """剔除容器启动帧，仅保留玩家源码对应的回溯。"""
    while value is not None:
        if value.tb_frame.f_code.co_filename == LEARNER_FILENAME:
            return value
        value = value.tb_next
    return None


def execute(program, values, validator=None):
    """运行编译后的代码，错误只包含玩家调用帧。"""
    try:
        if validator is None:
            exec(program, {"__name__": "__main__", **values})
            return
        learner = {"__name__": "__main__"}
        exec(program, learner)
        classes = {name: value for name, value in learner.items() if isinstance(value, type)}
        exec(validator, {**classes, **values})
    except SystemExit:
        if validator is not None:
            raise SystemExit(1) from None
        raise
    except BaseException as error:
        filtered = error.with_traceback(learner_traceback(error.__traceback__))
        traceback.print_exception(filtered, file=sys.stderr)
        raise SystemExit(1) from None


def stop_group(pid):
    """回收本组及其子进程，不让后台输出进入下一组。"""
    try:
        os.killpg(pid, signal.SIGKILL)
    except ProcessLookupError:
        return


def child_run(program, values, read_fd, write_fd, validator=None):
    """把学习进程的两个输出流接到本组独立管道。"""
    os.close(read_fd)
    os.setsid()
    os.dup2(write_fd, 1)
    os.dup2(write_fd, 2)
    os.close(write_fd)
    code = 0
    try:
        execute(program, values, validator)
    except SystemExit as error:
        code = error.code if type(error.code) is int else (0 if error.code is None else 1)
    finally:
        sys.stdout.flush()
        sys.stderr.flush()
        os._exit(code % 256)


def read_output(fd, output, limit):
    """读取一块数据，返回是否结束和是否超过本组字节上限。"""
    block = os.read(fd, 4096)
    remaining = limit - len(output)
    output.extend(block[:remaining])
    return not block, len(block) > remaining


def observe_child(pid, fd, seconds, limit):
    """有界读取本组输出，并独立限制时长。"""
    output, started = bytearray(), time.monotonic()
    state, result_code, reaped = "succeeded", None, False
    try:
        while True:
            if select.select([fd], [], [], 0.01)[0]:
                _, exceeded = read_output(fd, output, limit)
                if exceeded:
                    state = "output_limit"
                    break
            done, status = os.waitpid(pid, os.WNOHANG)
            if done:
                reaped = True
                result_code = os.waitstatus_to_exitcode(status)
                stop_group(pid)
                while select.select([fd], [], [], 0)[0]:
                    ended, exceeded = read_output(fd, output, limit)
                    if exceeded:
                        state = "output_limit"
                    if ended or exceeded:
                        break
                break
            if time.monotonic() - started > seconds:
                state = "timeout"
                break
    finally:
        stop_group(pid)
        if not reaped:
            os.waitpid(pid, 0)
        os.close(fd)
    if state == "succeeded" and result_code != 0:
        state = "failed"
    text = output.decode("utf-8", errors="replace")
    while len(json.dumps(text, ensure_ascii=False).encode("utf-8")) > limit:
        text = text[:max(0, len(text) * 3 // 4)]
        state = "output_limit"
    return {"status": state, "stdout": text, "exit_code": result_code}


def clear_workspace():
    """只清理容器临时目录，不跟随学习代码创建的符号链接。"""
    for folder in ("/work", "/tmp"):
        with os.scandir(folder) as entries:
            for entry in entries:
                if entry.is_dir(follow_symlinks=False):
                    shutil.rmtree(entry.path)
                else:
                    os.unlink(entry.path)


def run_cases(program, cases, validator=None):
    """每组从同一父进程分叉；临时文件、变量和模块修改均不跨组。"""
    results = []
    for values in cases:
        clear_workspace()
        read_fd, write_fd = os.pipe()
        pid = os.fork()
        if pid == 0:
            child_run(program, values, read_fd, write_fd, validator)
        os.close(write_fd)
        results.append(observe_child(pid, read_fd, 5 if len(cases) == 1 else 2, 12 * 1024 // len(cases)))
    return results


def main():
    """读取信封，编译一次，执行单次或独立的多组条件。"""
    sys.stdout.buffer.write(READY)
    sys.stdout.flush()
    envelope = json.loads(sys.stdin.buffer.read())
    cases = envelope.get("cases")
    try:
        program = compile(envelope["code"], LEARNER_FILENAME, "exec")
    except SyntaxError as error:
        message = "".join(traceback.format_exception_only(error))
        if cases is not None:
            print(json.dumps([{"status": "failed", "stdout": message[:384], "exit_code": 1} for _ in cases], ensure_ascii=False))
            return
        sys.stderr.write(message)
        raise SystemExit(1) from None
    if cases is not None:
        validator = compile(envelope["validator"], "<系统验证>", "exec") if "validator" in envelope else None
        print(json.dumps(run_cases(program, cases, validator), ensure_ascii=False))
    else:
        execute(program, envelope.get("globals", {}))


if __name__ == "__main__":
    main()
