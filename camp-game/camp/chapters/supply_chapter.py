"""补给站运行、反例反馈和持久化证明。"""
from copy import deepcopy
from .supply_content import LESSONS
from . import supply_rules as rules


class SupplyChapter:
    """以真实 Python 输出核对可反复试配的物资。"""
    id = "supply"
    title = "给旅人留一份补给"
    lessons = LESSONS
    prerequisites = rules.PREREQUISITES

    def initial_state(self):
        """创建独立补给站状态。"""
        return rules.initial_state()

    def validate_state(self, state):
        """检查导入或保存的试配条件。"""
        return rules.validate_state(state)

    def apply_action(self, save, action):
        """处理本章试配操作。"""
        if action["type"] != "supply":
            return False
        rules.change_state(save, action)
        return True

    def before_run(self, lesson, code, state):
        """保存当前输入版本，等待真实执行结果。"""
        return {**deepcopy(state), "checks": [], "passed": False, "rule_message": rules.rule_error(lesson, code)}

    def run(self, runner, lesson, code, state, cancel):
        """在隔离执行器中检查每组输入，不把库存变动写回存档。"""
        experiment = self.before_run(lesson, code, state)
        cases = rules.public_cases(lesson, state)
        result = runner.run(code, cancel, cases=cases)
        for values, actual in zip(cases, result.cases):
            expected = rules.expected_output(lesson, values)
            experiment["checks"].append({"inputs": values, "expected": expected, "actual": actual.stdout.strip(),
                                         "passed": actual.status == "succeeded" and actual.stdout.strip() == expected})
        experiment["passed"] = (result.status == "succeeded" and len(result.cases) == len(cases)
                                and not experiment["rule_message"] and all(c["passed"] for c in experiment["checks"]))
        return result, experiment

    def judgement(self, lesson, code, output, experiment=None):
        """反馈教学动作或第一个公开反例。"""
        if not experiment:
            return False, "先运行代码，看看标签和物资核对结果。"
        if experiment["rule_message"]:
            return False, experiment["rule_message"]
        failed = next((check for check in experiment["checks"] if not check["passed"]), None)
        if failed:
            return False, f"这组条件还不符合：预期“{failed['expected']}”，实际“{failed['actual'] or '没有输出'}”。在右侧检查里对照这组输入。"
        return experiment["passed"], "不同旅人的条件都核对正确了，可以在现场试用。"

    def validate_proof(self, lesson, code, state, proof):
        """验证所有条件与当前代码版本，拒绝旧结果或改写记录。"""
        rules.validate_state(state)
        if rules.rule_error(lesson, code) or proof["state_revision"] != state["revision"]:
            raise ValueError("补给站代码或试配条件已改变，请重新运行。")
        checks, cases = proof["checks"], rules.public_cases(lesson, state)
        if len(checks) != len(cases):
            raise ValueError("补给站检查没有覆盖所有公开条件。")
        for check, values in zip(checks, cases):
            expected = rules.expected_output(lesson, values)
            if not isinstance(check, dict) or set(check) != {"inputs", "expected", "actual", "passed"}:
                raise ValueError("补给站检查记录不完整。")
            if check["inputs"] != values or check["actual"] != expected or check["expected"] != expected or check["passed"] is not True:
                raise ValueError("补给站检查记录与当前条件不符。")
        if proof["output"] != checks[0]["actual"]:
            raise ValueError("当前输出与补给站检查不符。")
