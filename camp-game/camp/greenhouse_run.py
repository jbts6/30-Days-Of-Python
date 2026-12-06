"""将温室的每组公开条件送入既有隔离执行器。"""
from .greenhouse import expected_output, public_conditions, rule_error
from .runner import RunResult


def experiment_snapshot(target, code, state):
    """提供运行绑定的条件与尚未通过的初始检查状态。"""
    prediction_correct = (state["prediction"] is (state["water_level"] < 50)) if target == "water" else None
    return {**state, "prediction_correct": prediction_correct, "checks": [],
            "passed": False, "rule_message": rule_error(target, code)}


def run_experiment(runner, target, code, state, cancel):
    """真实执行所有公开条件，保留当前输出并返回可解释的检查结果。"""
    experiment = experiment_snapshot(target, code, state)
    current = None
    for water, temperature in public_conditions(target, state):
        if cancel.is_set():
            return RunResult("cancelled", current.stdout if current else "", message="本次运行已取消，结果没有应用。"), experiment
        source = f"water_level = {water}\ntemperature = {temperature}\n{code}"
        result = runner.run(source, cancel)
        current = current or result
        expected = expected_output(target, water, temperature)
        experiment["checks"].append({
            "water_level": water, "temperature": temperature,
            "expected": expected, "actual": result.stdout.strip(),
            "passed": result.status == "succeeded" and result.exit_code == 0 and result.stdout.strip() == expected,
        })
        if result.status != "succeeded":
            return RunResult(result.status, current.stdout, result.exit_code, result.message), experiment
    experiment["passed"] = not experiment["rule_message"] and experiment["prediction_correct"] is not False and all(c["passed"] for c in experiment["checks"])
    return current, experiment


def experiment_message(experiment):
    """把预测、课程语法或第一个反例转成现场说明。"""
    if experiment["rule_message"]:
        return experiment["rule_message"]
    if experiment["prediction_correct"] is False:
        actual = str(experiment["water_level"] < 50)
        return f"这次预测还不对：水位 {experiment['water_level']} 小于 50 的结果是 {actual}。重新选择预测就能再试。"
    failed = next((c for c in experiment["checks"] if not c["passed"]), None)
    if failed:
        expected = failed["expected"] or "不输出"
        actual = failed["actual"] or "不输出"
        return f"反例：水位 {failed['water_level']}、温度 {failed['temperature']} 时，应该“{expected}”，实际“{actual}”。检查边界和分支后重试。"
    return "所有公开条件都通过了，接下来按下设备开关。"
