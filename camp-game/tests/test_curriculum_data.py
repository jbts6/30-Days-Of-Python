"""第15—25天内容契约与来源覆盖的定向验收。"""
import importlib
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "camp-game/camp/curriculum/content"


def entries():
    """只加载本批内容，不检查其他工作者正在编辑的课例。"""
    result = []
    for path in sorted(CONTENT.glob("d*.py")):
        if 15 <= int(path.name[1:3]) <= 25:
            module = importlib.import_module("camp.curriculum.content." + path.stem)
            for group in getattr(module, "GROUPS", []):
                result.extend(group["lessons"])
    return result


class DataCurriculumTests(unittest.TestCase):
    def test_every_audited_gap_has_an_operational_lesson(self):
        audit = json.loads((ROOT / "docs/design/full-course-coverage.json").read_text(encoding="utf-8"))
        expected = {item["id"] for item in audit["objectives"]
                    if 15 <= item["day"] <= 25 and item.get("baseline_status", item["status"]) != "covered"}
        actual = {identifier for entry in entries() for identifier in entry["objectives"]}
        self.assertEqual(expected - actual, set())

    def test_four_inputs_and_complete_teaching_contract(self):
        for entry in entries():
            with self.subTest(lesson=entry["id"]):
                self.assertEqual(len(entry["cases"]), 4)
                self.assertEqual(len(entry["hints"]), 3)
                self.assertGreater(len(entry["explanation"]), 70)
                self.assertTrue(entry["syntax"])
                self.assertTrue(entry["solution"])
                if "project" in entry:
                    self.assertNotEqual(entry["project"]["seedFiles"], entry["solution"]["files"])
                else:
                    self.assertNotEqual(entry["seed"], entry["solution"])

    def test_every_reference_and_validator_compiles(self):
        for entry in entries():
            with self.subTest(lesson=entry["id"]):
                if "project" in entry:
                    for path, code in entry["solution"]["files"].items():
                        if path.endswith(".py"):
                            compile(code, path, "exec")
                    compile(entry["spec"]["validator"], "validator.py", "exec")
                else:
                    compile(entry["solution"], entry["id"], "exec")

    def test_public_catalog_excludes_private_reference_programs(self):
        from camp.curriculum import build_chapters
        groups = []
        for path in sorted(CONTENT.glob("d*.py")):
            if 15 <= int(path.name[1:3]) <= 25:
                module = importlib.import_module("camp.curriculum.content." + path.stem)
                groups.extend(getattr(module, "GROUPS", []))
        for chapter in build_chapters(groups).values():
            for target, public in chapter.lessons.items():
                self.assertNotIn("solution", public, target)
                self.assertNotIn("spec", public, target)
                self.assertNotIn("validator", public, target)


if __name__ == "__main__":
    unittest.main()
