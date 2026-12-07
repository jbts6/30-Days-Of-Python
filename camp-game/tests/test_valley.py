"""溪谷序列课：空输入、切片与原清单保留。"""
from copy import deepcopy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters import CHAPTERS, opened_targets
from camp.progress import initial_save
from camp.save_schema import validate_save


class ValleyTests(unittest.TestCase):
    def chapter(self):
        self.assertIn("valley", CHAPTERS)
        return CHAPTERS["valley"]

    def test_registered_six_lessons_follow_handover(self):
        chapter = self.chapter()
        self.assertEqual(list(chapter.lessons), ["rack_count", "trail_cut", "date_tag", "stock_note", "pack_change", "light_pick"])
        self.assertEqual(chapter.prerequisites["rack_count"], ("handover",))
        save = initial_save()
        self.assertNotIn("rack_count", opened_targets(save, chapter.lessons))
        save["completed"].append("handover")
        self.assertIn("rack_count", opened_targets(save, chapter.lessons))

    def test_boundaries_and_original_input_are_preserved(self):
        chapter = self.chapter()
        self.assertEqual(chapter.expected_output("rack_count", {"tools": [], "needed": "灯"}), "0\nFalse")
        self.assertEqual(chapter.expected_output("trail_cut", {"stops": [1, 2], "start": 1, "stop": 1}), "[]")
        self.assertEqual(chapter.expected_output("trail_cut", {"stops": [1, 2, 3], "start": -2, "stop": 9}), "[2, 3]")
        self.assertEqual(chapter.expected_output("date_tag", {"date_text": "2026-12-07"}), "12\n07\n7")
        values = {"pack": ["灯", "灯"], "arrived": "绳", "used": "灯"}
        original = deepcopy(values)
        self.assertEqual(chapter.expected_output("pack_change", values), "['灯', '绳']")
        self.assertEqual(values, original)
        self.assertEqual(chapter.expected_output("light_pick", {"weights": [3, 1, 2], "take": 0}), "[]\n[3, 1, 2]")

    def test_public_conditions_and_concept_rules(self):
        chapter = self.chapter()
        from container_solutions import SOLUTIONS
        for target, lesson in chapter.lessons.items():
            self.assertEqual(len(lesson["scenarios"]), 3)
            self.assertEqual(len(lesson["hints"]), 3)
            self.assertFalse(chapter.rule_error(target, SOLUTIONS[target]), target)
            self.assertTrue(chapter.rule_error(target, 'print("固定答案")'), target)
            outputs = [chapter.expected_output(target, scene["inputs"]) for scene in lesson["scenarios"]]
            self.assertGreater(len(set(outputs)), 1, target)
        positive_index = "print(date_text[5:7])\nprint(date_text[-2:])\nprint(date_text[9])"
        self.assertTrue(chapter.rule_error("date_tag", positive_index))

    def test_old_snapshot_gains_only_defaults(self):
        chapter = self.chapter()
        old = initial_save()
        old["chapters"].pop("valley")
        for target in chapter.lessons:
            old["drafts"].pop(target)
            old["hints"].pop(target)
        old["drafts"]["shade"] = {"code": "# 我的试验", "revision": 7}
        old["hints"]["shade"] = 2
        before = deepcopy(old)
        result = validate_save(old)
        self.assertEqual(old, before)
        for key in old:
            if key not in ("chapters", "drafts", "hints"):
                self.assertEqual(result[key], old[key], key)
        for key in ("chapters", "drafts", "hints"):
            for target, value in old[key].items():
                self.assertEqual(result[key][target], value, (key, target))


if __name__ == "__main__":
    unittest.main()
