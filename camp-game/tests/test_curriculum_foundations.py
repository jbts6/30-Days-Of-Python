"""前十四天缺口：来源覆盖、真实输出和种子不能通关。"""
import importlib
import ast
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
import uuid

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "camp/curriculum/content"
MANUAL = {"d01.install", "d01.repl", "d01.editor_script"}
COVERAGE_DAYS = 14


def entries():
    """按确定顺序读取本批课程，不依赖总构建器的实现。"""
    result = []
    for path in sorted(CONTENT.glob("d[01][0-9]_*.py")):
        if int(path.name[1:3]) > 14:
            continue
        module = importlib.import_module("camp.curriculum.content." + path.stem)
        for group in getattr(module, "GROUPS", []):
            result.extend(group["lessons"])
    return result


def run_program(code, inputs):
    """在临时目录执行受版本控制的参考程序；不解释 shell。"""
    bindings = "\n".join(f"{key} = {value!r}" for key, value in inputs.items())
    with tempfile.TemporaryDirectory() as directory:
        script = Path(directory) / "lesson.py"
        script.write_text(bindings + "\n" + code, encoding="utf-8")
        return subprocess.run([sys.executable, "-I", "-X", "utf8", str(script)],
                              cwd=directory, capture_output=True, text=True,
                              encoding="utf-8", timeout=5)


class FoundationContentTests(unittest.TestCase):
    def test_partition_preserves_every_item_with_odd_extra_on_left(self):
        lesson = next(entry for entry in entries() if entry['id'] == 'median_partition')
        for case in lesson['cases']:
            with self.subTest(case=case['label']):
                _, left, right = ast.literal_eval(case['expected'])
                self.assertEqual(left + right, sorted(case['inputs']['values']))
                self.assertIn(len(left) - len(right), (0, 1))

    def test_all_source_gaps_have_executable_teaching(self):
        source = ROOT.parent / "docs/design/full-course-coverage.json"
        audit = json.loads(source.read_text(encoding="utf-8"))["objectives"]
        wanted = {item["id"] for item in audit
                  if item.get("baseline_status", item["status"]) != "covered"
                  and item["day"] <= COVERAGE_DAYS} - MANUAL
        actual = {objective for entry in entries() for objective in entry["objectives"]
                  if int(objective[1:3]) <= COVERAGE_DAYS}
        self.assertEqual(wanted - actual, set(), "仍有缺口未绑定可执行课例")
        self.assertEqual(actual - wanted, set(), "不得重复制作已覆盖目标或绑定不存在目标")

    def test_lessons_have_teaching_and_four_distinct_conditions(self):
        lessons = entries()
        self.assertTrue(lessons, "尚未提供前十四天课程")
        self.assertEqual(len({lesson["id"] for lesson in lessons}), len(lessons))
        for lesson in lessons:
            with self.subTest(lesson=lesson["id"]):
                for field in ("name", "goal", "explanation", "syntax", "roles", "requires"):
                    self.assertTrue(lesson.get(field), field)
                self.assertEqual(len(lesson["hints"]), 3)
                self.assertEqual(len(lesson["cases"]), 4)
                self.assertEqual(len({json.dumps(case["inputs"], sort_keys=True)
                                      for case in lesson["cases"]}), 4)
                if "project" in lesson:
                    self.assertIn("validator", lesson["spec"])
                    self.assertEqual(lesson["solution"]["version"], 1)

    def test_reference_programs_match_independent_outputs_and_seed_does_not(self):
        spec = importlib.util.spec_from_file_location(
            "foundation_rules", ROOT / "camp/chapters/progression_rules.py")
        rules = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(rules)
        for lesson in entries():
            if "project" in lesson:
                continue
            with self.subTest(lesson=lesson["id"]):
                self.assertEqual(rules.concept_error(lesson, lesson["requires"], lesson["solution"]), "")
                seed_passes = []
                for case in lesson["cases"]:
                    actual = run_program(lesson["solution"], case["inputs"])
                    self.assertEqual(actual.returncode, 0, actual.stderr)
                    self.assertEqual(actual.stdout.strip(), case["expected"], case["label"])
                    seed = run_program(lesson["seed"], case["inputs"])
                    self.assertEqual(seed.returncode, 0, seed.stderr)
                    seed_passes.append(seed.stdout.strip() == case["expected"])
                self.assertFalse(all(seed_passes), "初始代码不应已经全部通过")

    @unittest.skipUnless(os.environ.get("CAMP_FOUNDATIONS_DOCKER") == "1",
                         "仅显式执行项目课反例时使用Docker")
    def test_project_printed_answers_without_real_operations_are_rejected(self):
        from check_lessons import check_program
        from camp.runner import DockerRunner
        runner = DockerRunner(scope="foundation-counterexample-" + uuid.uuid4().hex)
        try:
            for entry in entries():
                if "project" not in entry:
                    continue
                with self.subTest(lesson=entry["id"]):
                    answers = [(case["inputs"], entry["spec"]["expected"](case["inputs"])[0]["expected"])
                               for case in entry["cases"]]
                    fake = ("import json\n"
                            f"answers = {answers!r}\n"
                            "data = json.load(open('input.json', encoding='utf-8'))\n"
                            "print(json.dumps(next(value for inputs,value in answers if inputs==data), ensure_ascii=False))\n")
                    workspace = dict(entry["solution"])
                    workspace["files"] = dict(entry["project"]["seedFiles"])
                    workspace["files"]["main.py"] = fake
                    passed, reason = check_program(runner, entry["id"],
                                                   json.dumps(workspace, ensure_ascii=False),
                                                   require_success=False)
                    self.assertFalse(passed, "仅打印正确答案而不执行目标操作不可通关")
                    self.assertTrue(reason)
        finally:
            runner.cleanup()


if __name__ == "__main__":
    unittest.main()
