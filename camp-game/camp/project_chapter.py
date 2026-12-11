"""多文件课程契约：公开四组输入、可信断言与短证明。"""
from copy import deepcopy
import hashlib
import json
import re
from .project_state import ProjectState
from .project_workspace import decode_project_draft


def _canonical(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False)


def _equal(actual, expected):
    return _canonical(actual) == _canonical(expected)


class ProjectChapter(ProjectState):
    """子类只声明公开 lessons、前置关系和私有 specs。"""
    specs = {}

    @property
    def scenario_count(self):
        """所有项目固定四组，各组标识不随界面选择变化。"""
        if any(len(lesson["scenarios"]) != 4 for lesson in self.lessons.values()):
            raise ValueError("每个项目必须有四组公开输入。")
        return 4

    def public_cases(self, target, state):
        """固定课程顺序与标识，每次运行重新复制输入。"""
        cases = []
        for index, scene in enumerate(self.lessons[target]["scenarios"]):
            case = {"id": scene.get("id", f"case-{index + 1}"), "inputs": deepcopy(scene["inputs"])}
            if "stdin" in scene:
                case["stdin"] = scene["stdin"]
            cases.append(case)
        return cases

    def profile(self, target):
        """只把受信任的执行字段送给容器，宿主预期不会下发。"""
        spec = self.specs[target]
        return {"validator": spec["validator"], "fixtures": deepcopy(spec.get("fixtures", {})),
                "mongo": spec.get("mongo", False), "artifacts": list(spec.get("artifacts", [])),
                "version": str(spec.get("version", "1"))}

    def expected_checks(self, target, case, index):
        """独立重算每组断言预期，避免信任客户端或运行器的 expected。"""
        expected = self.specs[target]["expected"]
        checks = expected(deepcopy(case["inputs"])) if callable(expected) else deepcopy(expected[index])
        if not isinstance(checks, list) or not 1 <= len(checks) <= 24:
            raise ValueError("项目需要 1 至 24 项明确断言。")
        ids = set()
        for check in checks:
            if not isinstance(check, dict) or set(check) != {"id", "expected"}:
                raise ValueError("项目预期断言格式不正确。")
            if not isinstance(check["id"], str) or not check["id"] or check["id"] in ids:
                raise ValueError("项目断言必须有独立标识。")
            ids.add(check["id"])
        return checks

    def before_run(self, lesson, code, state):
        """开始前核验工作区，生成空的公开结果。"""
        decode_project_draft(code, self.lessons[lesson])
        self.validate_state(state)
        return {**state, "checks": [], "passed": False, "rule_message": "", "proof_output": ""}

    def run(self, runner, lesson, code, state, cancel):
        """四组真实执行后把可信观察与宿主课程预期再次比较。"""
        experiment = self.before_run(lesson, code, state)
        cases, profile = self.public_cases(lesson, state), self.profile(lesson)
        result = runner.run_project(decode_project_draft(code, self.lessons[lesson]), cases, profile, cancel)
        rows = (result.project or {}).get("cases", [])
        digest = hashlib.sha256(_canonical(profile).encode()).hexdigest()
        for index, (case, row) in enumerate(zip(cases, rows)):
            expected = self.expected_checks(lesson, case, index)
            check = {"case_id": row.get("case_id"), "inputs": case["inputs"], "profile_hash": digest,
                     "exit_code": row.get("exit_code"), "assertions": deepcopy(row.get("checks", [])),
                     "artifacts": deepcopy(row.get("artifacts", [])), "passed": False}
            check["passed"] = (row.get("status") == "succeeded" and row.get("case_id") == case["id"]
                               and self._valid_assertions(check["assertions"], expected)
                               and self._valid_artifacts(check["artifacts"], profile["artifacts"]))
            experiment["checks"].append(check)
        experiment["passed"] = (result.status == "succeeded" and len(rows) == 4
                                and all(check["passed"] for check in experiment["checks"]))
        if experiment["passed"]:
            experiment["proof_output"] = self.proof_output(experiment["checks"])
        return result, experiment

    @staticmethod
    def _valid_assertions(assertions, expected):
        if not isinstance(assertions, list) or len(assertions) != len(expected):
            return False
        for assertion, reference in zip(assertions, expected):
            if not isinstance(assertion, dict) or set(assertion) != {"id", "expected", "actual", "passed"}:
                return False
            if assertion["id"] != reference["id"] or assertion["passed"] is not True:
                return False
            if not _equal(assertion["expected"], reference["expected"]) or not _equal(assertion["actual"], reference["expected"]):
                return False
        return True

    @staticmethod
    def _valid_artifacts(artifacts, allowed):
        if not isinstance(artifacts, list) or [item.get("path") for item in artifacts if isinstance(item, dict)] != allowed:
            return False
        fields = {"path", "mime", "bytes", "width", "height", "sha256"}
        for item in artifacts:
            if set(item) != fields or item["mime"] not in ("image/png", "image/jpeg"):
                return False
            if type(item["bytes"]) is not int or not 0 < item["bytes"] < 1_000_000:
                return False
            if any(type(item[key]) is not int or item[key] <= 0 for key in ("width", "height")):
                return False
            if item["width"] * item["height"] > 16_000_000:
                return False
            if not isinstance(item["sha256"], str) or not re.fullmatch(r"[a-f0-9]{64}", item["sha256"]):
                return False
        return True

    @staticmethod
    def proof_output(checks):
        """存档只保存短摘要，终端文本和图片留在临时运行记录。"""
        total = sum(len(check["assertions"]) for check in checks)
        return f"项目检查通过：4/4 组，{total}/{total} 项。"

    def judgement(self, lesson, code, output, experiment=None):
        """明确指出尚未通过的公开输入，允许回看真实终端。"""
        if not experiment or not experiment.get("checks"):
            return False, "先运行项目，查看四组输入的终端与文件结果。"
        failed = next((check for check in experiment["checks"] if not check["passed"]), None)
        if failed:
            return False, f"{failed['case_id']} 尚未通过；请查看该组断言与终端输出。"
        if not experiment.get("passed"):
            return False, "四组项目还没有全部运行完成。"
        return True, "四组真实项目检查全部通过，可以在现场试用。"

    def validate_proof(self, lesson, code, state, proof):
        """导入或激活时复核完整组数、配置、断言、产物与源码绑定。"""
        self.before_run(lesson, code, state)
        if proof["state_revision"] != state["revision"]:
            raise ValueError("项目现场条件已改变，请重新运行。")
        cases, checks, profile = self.public_cases(lesson, state), proof["checks"], self.profile(lesson)
        digest = hashlib.sha256(_canonical(profile).encode()).hexdigest()
        if not isinstance(checks, list) or len(checks) != 4:
            raise ValueError("项目证明没有覆盖四组公开输入。")
        fields = {"case_id", "inputs", "profile_hash", "exit_code", "assertions", "artifacts", "passed"}
        for index, (case, check) in enumerate(zip(cases, checks)):
            if not isinstance(check, dict) or set(check) != fields:
                raise ValueError("项目证明字段不完整。")
            expected = self.expected_checks(lesson, case, index)
            if (check["case_id"] != case["id"] or not _equal(check["inputs"], case["inputs"])
                    or check["profile_hash"] != digest or type(check["exit_code"]) is not int
                    or check["exit_code"] != 0 or check["passed"] is not True
                    or not self._valid_assertions(check["assertions"], expected)
                    or not self._valid_artifacts(check["artifacts"], profile["artifacts"])):
                raise ValueError("项目证明与当前课程或真实文件结果不符。")
        if proof["output"] != self.proof_output(checks):
            raise ValueError("项目证明摘要与检查记录不符。")
