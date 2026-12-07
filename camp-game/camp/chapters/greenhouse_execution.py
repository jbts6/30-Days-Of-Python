"""将温室的每组公开条件送入既有隔离执行器。"""
from .greenhouse_rules import expected_output, public_conditions, rule_error


def experiment_snapshot(target, code, state):
    """提供运行绑定的条件与尚未通过的初始检查状态。"""
    prediction_correct = (state["prediction"] is (state["water_level"] < 50)) if target == "water" else None
    return {**state, "prediction_correct": prediction_correct, "checks": [],
            "passed": False, "rule_message": rule_error(target, code)}


def run_experiment(runner, target, code, state, cancel):
    """真实执行所有公开条件，保留当前输出并返回可解释的检查结果。"""
    experiment = experiment_snapshot(target, code, state)
    conditions = public_conditions(target, state)
    batch = runner.run(code, cancel, cases=[{"water_level": water, "temperature": temperature} for water, temperature in conditions])
    for (water, temperature), result in zip(conditions, batch.cases):
        expected = expected_output(target, water, temperature)
        experiment["checks"].append({
            "water_level": water, "temperature": temperature,
            "expected": expected, "actual": result.stdout.strip(),
            "passed": result.status == "succeeded" and result.exit_code == 0 and result.stdout.strip() == expected,
        })
    experiment["passed"] = batch.status == "succeeded" and len(batch.cases) == len(conditions) and not experiment["rule_message"] and experiment["prediction_correct"] is not False and all(c["passed"] for c in experiment["checks"])
    return batch, experiment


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
