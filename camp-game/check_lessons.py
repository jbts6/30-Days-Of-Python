"""在独立容器中核验六关种子与补全代码，不读写玩家存档。"""
import argparse
import threading
import uuid

from camp.catalog import LESSONS
from camp.greenhouse import GREENHOUSE_TARGETS, initial_conditions
from camp.greenhouse_run import experiment_message, run_experiment
from camp.progress import judge
from camp.runner import DockerRunner

SOLUTIONS = {
    "robot": 'print("小灯，一起出发吧")',
    "lamp": "battery_a = 2\nbattery_b = 3\npower = battery_a + battery_b\nprint(power)",
    "radio": 'camp_name = "微光营地"\nprint("欢迎来到" + camp_name + "！")',
    "water": "print(water_level < 50)",
    "irrigation": 'if water_level < 50:\n    print("浇水")',
    "shade": 'if temperature > 30:\n    print("展开")\nelse:\n    print("收起")',
}


def check_program(runner, target, code):
    """返回真实执行后的目标判断和原因。"""
    if target in GREENHOUSE_TARGETS:
        conditions = initial_conditions()
        conditions["prediction"] = conditions["water_level"] < 50
        result, experiment = run_experiment(runner, target, code, conditions, threading.Event())
        passed, reason = experiment["passed"], experiment_message(experiment)
    else:
        result = runner.run(code)
        passed, reason = judge(target, code, result.stdout)
    assert result.status == "succeeded", (target, result)
    return passed, reason


def check_lessons(runner):
    """逐关确认种子仍需玩家动手，补全后能通过真实 Python 检查。"""
    failures = []
    for target, solution in SOLUTIONS.items():
        passed, reason = check_program(runner, target, LESSONS[target]["seed"])
        if target != "water" and (passed or not reason):
            failures.append(target + " 的种子不应直接达标，且应说明原因")
        solved, message = check_program(runner, target, solution)
        if not solved:
            failures.append(target + " 补全后仍未达标：" + message)
        print(f"{target}：种子{'达标' if passed else '需修改'}；补全{'通过' if solved else '未通过'}；{reason}")
    assert not failures, "\n".join(failures)


def main():
    """只在显式指定 --docker 时创建本次验收专用容器。"""
    parser = argparse.ArgumentParser(description="营地教学阶梯的真实 Python 验收")
    parser.add_argument("--docker", action="store_true", required=True)
    parser.parse_args()
    runner = DockerRunner(scope="lesson-check-" + uuid.uuid4().hex)
    try:
        check_lessons(runner)
    finally:
        runner.cleanup()


if __name__ == "__main__":
    main()
