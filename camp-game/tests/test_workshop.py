"""工坊的函数教学、公开条件和存档证明。"""
from copy import deepcopy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters.workshop_chapter import WorkshopChapter
from camp.chapters import CHAPTERS
from camp.progress import initial_save, apply_action, ensure_open
from camp.save_schema import validate_save
from check_lessons import SOLUTIONS


class WorkshopTests(unittest.TestCase):
    def setUp(self):
        self.chapter = WorkshopChapter()

    def test_current_condition_first_and_all_conditions_public(self):
        for target, lesson in self.chapter.lessons.items():
            cases = self.chapter.public_cases(target, {"scenario": 2, "revision": 0})
            self.assertEqual(cases[0], lesson["scenarios"][2]["inputs"])
            self.assertEqual(len(cases), 3)
            self.assertFalse(self.chapter.rule_error(target, SOLUTIONS[target]))
        self.assertTrue(self.chapter.rule_error("routine", self.chapter.lessons["routine"]["seed"]))

    def test_function_definition_must_be_used_and_return_is_not_print(self):
        self.assertTrue(self.chapter.rule_error("routine", 'def repair():\n    print("完成")\nprint("完成")'))
        self.assertTrue(self.chapter.rule_error("parts_cost", 'def parts_needed(count):\n    print(count * 2)\nprint(parts_needed(damaged))'))

    def test_condition_changes_preserve_drafts_and_invalidate_proofs(self):
        save = initial_save()
        save["completed"] = [key for chapter in ("camp", "greenhouse", "waterway", "supply")
                             for key in CHAPTERS[chapter].lessons]
        save["ready"]["routine"] = {"placeholder": True}
        before = deepcopy(save)
        changed = apply_action(save, {"type": "scenario", "target": "routine", "scenario": 1})
        self.assertEqual(save, before)
        self.assertEqual(changed["drafts"], save["drafts"])
        self.assertEqual(changed["chapters"]["workshop"], {"scenario": 1, "revision": 1})
        self.assertNotIn("routine", changed["ready"])
        for value in (True, -1, 3, "1"):
            with self.subTest(value=value), self.assertRaises(ValueError):
                apply_action(save, {"type": "scenario", "target": "routine", "scenario": value})

    def test_old_save_gets_workshop_without_changing_progress(self):
        save = initial_save()
        save["chapters"].pop("workshop")
        restored = validate_save(save)
        self.assertEqual(restored["chapters"]["workshop"], self.chapter.initial_state())
        self.assertEqual(restored["drafts"], save["drafts"])
        with self.assertRaises(ValueError):
            ensure_open(restored, "routine")

    def test_proof_rejects_wrong_current_output_and_old_conditions(self):
        state = self.chapter.initial_state()
        for target in self.chapter.lessons:
            checks = [{"inputs": values, "expected": self.chapter.expected_output(target, values),
                       "actual": self.chapter.expected_output(target, values), "passed": True}
                      for values in self.chapter.public_cases(target, state)]
            proof = {"state_revision": 0, "checks": checks, "output": checks[0]["actual"]}
            self.chapter.validate_proof(target, SOLUTIONS[target], state, proof)
            with self.assertRaises(ValueError):
                self.chapter.validate_proof(target, SOLUTIONS[target], {"scenario": 1, "revision": 1}, proof)
            proof["output"] = "伪造"
            with self.assertRaises(ValueError):
                self.chapter.validate_proof(target, SOLUTIONS[target], state, proof)


if __name__ == "__main__":
    unittest.main()
