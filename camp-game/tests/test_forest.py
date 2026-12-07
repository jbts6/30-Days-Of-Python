"""巡林对象的独立状态和真实回合协议。"""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters.forest_chapter import ForestChapter
from check_lessons import SOLUTIONS


class ForestTests(unittest.TestCase):
    def test_each_lesson_requires_its_object_concept(self):
        chapter = ForestChapter()
        for target in chapter.lessons:
            self.assertFalse(chapter.rule_error(target, SOLUTIONS[target]))
            self.assertTrue(chapter.rule_error(target, 'print("硬写结果")'))

    def test_battle_checks_shield_and_obstacle_each_turn(self):
        chapter = ForestChapter()
        for scenario in chapter.lessons["forest_battle"]["scenarios"]:
            output = chapter.expected_output("forest_battle", scenario["inputs"])
            lines = output.splitlines()
            self.assertTrue(lines[0].startswith("防御 "))
            self.assertEqual(lines[-1], "通路打开")
            self.assertEqual(len(lines), 4)
        values = {**chapter.lessons["forest_battle"]["scenarios"][0]["inputs"], "actions": ["攻击", "攻击"]}
        self.assertEqual(chapter.expected_output("forest_battle", values).splitlines()[-1], "再试一次")

    def test_each_partner_keeps_own_energy(self):
        chapter = ForestChapter()
        self.assertEqual(chapter.expected_output("buddy_battery", {"lead_name": "搬运者", "lead_energy": 8, "scout_name": "巡检者", "scout_energy": 3}), "搬运者 8\n巡检者 3")


if __name__ == "__main__":
    unittest.main()
