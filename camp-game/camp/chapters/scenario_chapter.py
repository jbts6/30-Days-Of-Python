"""后续章节共用的有界现场条件与真实运行核验。"""
from copy import deepcopy
from ..runner import RunResult


class ScenarioChapter:
    """用公开场景检查同一段程序，保存可复核的完成证明。"""

    @property
    def scenario_count(self):
        """同章采用相同数量的公开条件，旧章仍保持三组。"""
        counts = {len(lesson["scenarios"]) for lesson in self.lessons.values()}
        if len(counts) != 1 or not 3 <= next(iter(counts)) <= 7:
            raise ValueError("每章应声明相同数量的3至7组公开条件。")
        return next(iter(counts))

    def initial_state(self):
        """创建本章的条件选择，不能改变玩家代码。"""
        return {"scenario": 0, "revision": 0}

    def validate_state(self, state):
        """只接受本章声明的公开条件与有界版本号。"""
        if not isinstance(state, dict) or set(state) != {"scenario", "revision"}:
            raise ValueError("现场条件不完整。")
        if type(state["scenario"]) is not int or not 0 <= state["scenario"] < self.scenario_count:
            raise ValueError("请选择现场列出的条件。")
        if type(state["revision"]) is not int or not 0 <= state["revision"] <= 2**53 - 1:
            raise ValueError("现场条件版本不正确。")
        return state

    def apply_action(self, save, action):
        """切换现场条件，清除本章旧证明并保留草稿。"""
        if action["type"] != "scenario":
            return False
        if set(action) != {"type", "target", "scenario"}:
            raise ValueError("现场条件操作格式不正确。")
        previous = save["chapters"][self.id]
        state = {"scenario": action["scenario"], "revision": previous["revision"]}
        self.validate_state(state)
        if state != previous:
            state["revision"] += 1
            self.validate_state(state)
            save["chapters"][self.id] = state
            for target in self.lessons:
                save["ready"].pop(target, None)
        return True

    def public_cases(self, target, state):
        """当前场景先运行，再检查全部已公开的不同输入。"""
        scenarios = self.lessons[target]["scenarios"]
        current = scenarios[state["scenario"]]["inputs"]
        cases = []
        for values in [current, *(scene["inputs"] for scene in scenarios)]:
            if values not in cases:
                cases.append(deepcopy(values))
        return cases

    def before_run(self, lesson, code, state):
        """记录本次条件和教学规则，结果仍由执行器提供。"""
        return {**state, "checks": [], "passed": False, "rule_message": self.rule_error(lesson, code)}

    def output_matches(self, target, actual, expected):
        """默认精确匹配文字；数值课程可声明等值表示。"""
        return actual == expected

    def check_output(self, target, values, actual, expected):
        """保留旧比较接口；算法可结合该组输入核验真实过程。"""
        return self.output_matches(target, actual, expected)

    def run(self, runner, lesson, code, state, cancel):
        """逐组执行并核对真实输出，每组输入独立。"""
        experiment = self.before_run(lesson, code, state)
        cases = self.public_cases(lesson, state)
        validator = self.lessons[lesson].get("validator")
        if validator and experiment["rule_message"]:
            return RunResult("failed", message=experiment["rule_message"]), experiment
        if validator:
            result = runner.run(code, cancel, cases=cases, validator=validator)
        else:
            result = runner.run(code, cancel, cases=cases)
        for values, actual in zip(cases, result.cases):
            expected = self.expected_output(lesson, values)
            experiment["checks"].append({"inputs": values, "expected": expected,
                "actual": actual.stdout.strip(), "passed": actual.status == "succeeded" and self.check_output(lesson, values, actual.stdout.strip(), expected)})
        experiment["passed"] = (result.status == "succeeded" and len(result.cases) == len(cases)
            and not experiment["rule_message"] and all(check["passed"] for check in experiment["checks"]))
        return result, experiment

    def judgement(self, lesson, code, output, experiment=None):
        """优先说明概念缺口，再给出真实的公开反例。"""
        if not experiment:
            return False, "先运行代码，看看这一组现场条件的结果。"
        if experiment["rule_message"]:
            return False, experiment["rule_message"]
        failed = next((check for check in experiment["checks"] if not check["passed"]), None)
        if failed:
            return False, f"还有一组条件需要调整：预期“{failed['expected']}”，实际“{failed['actual'] or '没有输出'}”。对照上方公开检查，看看规则哪里没有覆盖。"
        return experiment["passed"], "每组公开条件都符合了，可以在现场试用。"

    def validate_proof(self, lesson, code, state, proof):
        """拒绝旧条件、漏检或伪造的现场结果。"""
        self.validate_state(state)
        if self.rule_error(lesson, code) or proof["state_revision"] != state["revision"]:
            raise ValueError("代码或现场条件已改变，请重新运行。")
        checks, cases = proof["checks"], self.public_cases(lesson, state)
        if len(checks) != len(cases):
            raise ValueError("运行记录没有覆盖全部公开条件。")
        for check, values in zip(checks, cases):
            expected = self.expected_output(lesson, values)
            if not isinstance(check, dict) or set(check) != {"inputs", "expected", "actual", "passed"}:
                raise ValueError("运行检查记录不完整。")
            if check["inputs"] != values or check["expected"] != expected or not self.check_output(lesson, values, check["actual"], expected) or check["passed"] is not True:
                raise ValueError("运行检查与当前现场条件不符。")
        if proof["output"] != checks[0]["actual"]:
            raise ValueError("当前输出与检查记录不符。")
