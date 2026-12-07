"""元组、交换和编辑草稿的可复核边界。"""
from copy import deepcopy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters import CHAPTERS, opened_targets
from camp.progress import initial_save


class RouteRecordsTests(unittest.TestCase):
    def chapter(self):
        self.assertIn("route_records", CHAPTERS)
        return CHAPTERS["route_records"]

    def test_independent_branch_and_five_public_lessons(self):
        chapter = self.chapter()
        self.assertEqual(len(chapter.lessons), 5)
        self.assertEqual(chapter.prerequisites["waypoint"], ("light_pick",))
        save = initial_save()
        save["completed"].append("light_pick")
        self.assertIn("waypoint", opened_targets(save, chapter.lessons))
        from container_solutions import SOLUTIONS
        for target, lesson in chapter.lessons.items():
            self.assertEqual(len(lesson["scenarios"]), 3)
            self.assertFalse(chapter.rule_error(target, SOLUTIONS[target]), target)
            self.assertTrue(chapter.rule_error(target, 'print("固定答案")'), target)
            self.assertGreater(len({chapter.expected_output(target, s["inputs"]) for s in lesson["scenarios"]}), 1)

    def test_tuple_empty_single_and_swap(self):
        chapter = self.chapter()
        self.assertEqual(chapter.expected_output("waypoint", {"east": -2, "north": 5}), "(-2, 5)\n-2")
        self.assertEqual(chapter.expected_output("route_check", {"stops": [], "needed": "灯"}), "0\nFalse\n()")
        self.assertEqual(chapter.expected_output("route_join", {"stops": [], "branch": "溪口"}), "('溪口',)\n()")
        self.assertEqual(chapter.expected_output("shift_swap", {"first_name": "甲", "second_name": "乙"}), "乙\n甲")

    def test_draft_change_keeps_original(self):
        chapter = self.chapter()
        values = {"stops": ["石桥", "山坡"], "change_index": 0, "replacement": "木桥"}
        old = deepcopy(values)
        self.assertEqual(chapter.expected_output("draft_route", values), "['木桥', '山坡']\n('石桥', '山坡')")
        self.assertEqual(values, old)


if __name__ == "__main__":
    unittest.main()
