"""项目的可信断言、短证明与临时结果保留。"""
from copy import deepcopy
from dataclasses import replace
import json
from pathlib import Path
import sys
import threading
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.project_chapter import ProjectChapter
from camp.project_protocol import check_artifact, result_from_cases
from camp.runner import RunResult


class SampleChapter(ProjectChapter):
    id, title = "test_project", "项目测试"
    lessons = {"sample": {"project": {"seedFiles": {"main.py": ""}},
                           "scenarios": [{"id": f"case-{i}", "inputs": {"value": i}} for i in range(4)]}}
    specs = {"sample": {"validator": "checks=[]", "expected": lambda values: [
        {"id": "value", "expected": values["value"]}]}}


def sample_rows():
    return [{"case_id": f"case-{i}", "status": "succeeded", "exit_code": 0,
             "stdout": "日志" * 2000, "message": "", "artifacts": [],
             "checks": [{"id": "value", "expected": i, "actual": i, "passed": True}]} for i in range(4)]


class FakeRunner:
    def __init__(self, rows):
        self.rows = rows

    def run_project(self, workspace, cases, profile, cancel):
        return result_from_cases(self.rows)


class ProjectRuntimeTests(unittest.TestCase):
    def setUp(self):
        self.chapter = SampleChapter()
        self.code = json.dumps({"version": 1, "files": {"main.py": "print(1)"},
                                "commands": "python main.py", "stdin": ""})

    def test_four_case_proof_is_short_and_revalidated_against_current_contract(self):
        result, experiment = self.chapter.run(FakeRunner(sample_rows()), "sample", self.code,
                                               self.chapter.initial_state(), threading.Event())
        self.assertTrue(experiment["passed"])
        self.assertGreater(len(result.stdout), 1000)
        self.assertLess(len(experiment["proof_output"]), 1000)
        proof = {"state_revision": 0, "checks": experiment["checks"], "output": experiment["proof_output"]}
        self.chapter.validate_proof("sample", self.code, self.chapter.initial_state(), proof)
        altered = deepcopy(proof)
        altered["checks"][0]["assertions"][0].update(expected=999, actual=999)
        with self.assertRaises(ValueError):
            self.chapter.validate_proof("sample", self.code, self.chapter.initial_state(), altered)

    def test_one_failed_or_missing_case_never_produces_ready_proof(self):
        for rows in (sample_rows()[:-1], sample_rows()):
            if len(rows) == 4:
                rows[2]["checks"][0]["actual"] = 999
            _, experiment = self.chapter.run(FakeRunner(rows), "sample", self.code,
                                              self.chapter.initial_state(), threading.Event())
            self.assertFalse(experiment["passed"])

    def test_runresult_replace_preserves_project_and_cases(self):
        result = RunResult("succeeded", cases=("case",), project={"artifacts": []})
        updated = replace(result, message="已更新")
        self.assertEqual(updated.project, result.project)
        self.assertEqual(updated.cases, result.cases)

    def test_exact_one_megabyte_image_is_rejected(self):
        artifact = {"path": "chart.png", "mime": "image/png", "bytes": 1_000_000,
                    "width": 10, "height": 10, "sha256": "0" * 64, "data": ""}
        with self.assertRaisesRegex(ValueError, "严格小于"):
            check_artifact(artifact, ["chart.png"])


if __name__ == "__main__":
    unittest.main()
