"""容器内启动器；仅执行管道中的玩家源码。"""
import json
import sys
import traceback

READY = b"\x1eRESTART_CAMP_READY\x1f\n"
LEARNER_FILENAME = "<学习代码>"


def learner_traceback(traceback_value):
    """剔除容器启动帧，仅保留玩家源码对应的回溯。"""
    while traceback_value is not None:
        if traceback_value.tb_frame.f_code.co_filename == LEARNER_FILENAME:
            return traceback_value
        traceback_value = traceback_value.tb_next
    return None


def main():
    """读取源码与传感器值信封后运行一次玩家程序。"""
    sys.stdout.buffer.write(READY)
    sys.stdout.flush()
    envelope = json.loads(sys.stdin.buffer.read())
    try:
        program = compile(envelope["code"], LEARNER_FILENAME, "exec")
    except SyntaxError as error:
        sys.stderr.write("".join(traceback.format_exception_only(error)))
        raise SystemExit(1) from None

    namespace = {"__name__": "__main__", **envelope.get("globals", {})}
    try:
        exec(program, namespace)
    except SystemExit:
        raise
    except BaseException as error:
        filtered = error.with_traceback(learner_traceback(error.__traceback__))
        traceback.print_exception(filtered, file=sys.stderr)
        raise SystemExit(1) from None


if __name__ == "__main__":
    main()
