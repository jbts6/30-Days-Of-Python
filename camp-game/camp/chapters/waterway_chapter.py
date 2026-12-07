"""水渠章节的真实多条件运行与持久化证明。"""
from copy import deepcopy
from .waterway_content import LESSONS
from . import waterway_rules as rules


class WaterwayChapter:
    """路线与水流演示绑定当前输入和真实程序输出。"""
    id = "waterway"
    title = "水重新流动"
    lessons = LESSONS
    prerequisites = rules.PREREQUISITES

    def initial_state(self):
        """创建水渠初始状态。"""
        return rules.initial_state()

    def validate_state(self, state):
        """检查水渠持久化状态。"""
        return rules.validate_state(state)

    def apply_action(self, save, action):
        """处理水渠试验条件。"""
        if action["type"] != "waterway":
            return False
        rules.change_state(save, action)
        return True

    def before_run(self, lesson, code, state):
        """绑定当前版本，公开检查失败原因。"""
        return {**deepcopy(state), "checks": [], "passed": False, "rule_message": rules.rule_error(lesson, code)}

    def run(self, runner, lesson, code, state, cancel):
        """执行所有公开输入，把当前输出保留为现场回放来源。"""
        experiment = self.before_run(lesson, code, state)
        cases = rules.public_cases(lesson, state)
        result = runner.run(code, cancel, cases=cases)
        for values, actual in zip(cases, result.cases):
            expected = rules.expected_output(lesson, values)
            experiment["checks"].append({"inputs": values, "expected": expected, "actual": actual.stdout.strip(),
                                         "passed": actual.status == "succeeded" and actual.stdout.strip() == expected})
        experiment["passed"] = result.status == "succeeded" and len(result.cases) == len(cases) and not experiment["rule_message"] and all(c["passed"] for c in experiment["checks"])
        return result, experiment

    def judgement(self, lesson, code, output, experiment=None):
        """指出语法目标或第一个具体反例。"""
        if not experiment:
            return False, "先运行代码，查看每组公开条件。"
        if experiment["rule_message"]:
            return False, experiment["rule_message"]
        failed = next((c for c in experiment["checks"] if not c["passed"]), None)
        if failed:
            return False, f"这组条件还不符合：预期“{failed['expected']}”，实际“{failed['actual'] or '没有输出'}”。查看下方检查，修改后重试。"
        return experiment["passed"], "所有公开条件都符合。看看场景里的执行步骤，再启动设施。"

    def validate_proof(self, lesson, code, state, proof):
        """逐组核对输入、输出与状态版本，阻止旧结果串入新条件。"""
        self.validate_state(state)
        if rules.rule_error(lesson, code) or proof["state_revision"] != state["revision"]:
            raise ValueError("水渠代码或条件已改变，请重新运行。")
        checks, cases = proof["checks"], rules.public_cases(lesson, state)
        if len(checks) != len(cases):
            raise ValueError("水渠检查没有覆盖全部公开输入。")
        for check, values in zip(checks, cases):
            expected = rules.expected_output(lesson, values)
            if not isinstance(check, dict) or set(check) != {"inputs", "expected", "actual", "passed"}:
                raise ValueError("水渠检查记录不完整。")
            if check["inputs"] != values or check["actual"] != expected or check["expected"] != expected or check["passed"] is not True:
                raise ValueError("水渠检查记录与当前条件不符。")
        if proof["output"] != checks[0]["actual"]:
            raise ValueError("当前输出与水渠检查记录不符。")
