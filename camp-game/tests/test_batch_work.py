"""批量加工章的开放顺序、公开条件与旧存档补齐。"""
from copy import deepcopy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from camp.chapters import CHAPTERS, opened_targets
from camp.progress import initial_save
from camp.save_schema import validate_save


class BatchWorkTests(unittest.TestCase):
    def test_first_station_needs_both_previous_lessons_then_unlocks_in_order(self):
        chapter = CHAPTERS["batch_work"]
        targets = list(chapter.lessons)
        for completed in ([], ["light_pick"], ["parts_cost"]):
            self.assertEqual(opened_targets({"completed": completed}, targets), set())
        completed = ["light_pick", "parts_cost"]
        for index, target in enumerate(targets):
            self.assertEqual(opened_targets({"completed": completed}, targets), set(targets[:index + 1]))
            completed.append(target)

    def test_each_station_exposes_four_independent_public_conditions(self):
        chapter = CHAPTERS["batch_work"]
        self.assertEqual(chapter.scenario_count, 4)
        for target, lesson in chapter.lessons.items():
            expected = [scene["inputs"] for scene in lesson["scenarios"]]
            for selected in range(4):
                state = {"scenario": selected, "revision": 0}
                chapter.validate_state(state)
                cases = chapter.public_cases(target, state)
                self.assertEqual(len(cases), 4)
                self.assertEqual(cases[0], expected[selected])
                self.assertCountEqual(cases, expected)
                self.assertTrue(all(case is not scene for case in cases for scene in expected))
        with self.assertRaises(ValueError):
            chapter.validate_state({"scenario": 4, "revision": 0})

    def test_old_save_gains_four_drafts_and_counters_without_losing_facts(self):
        chapter = CHAPTERS["batch_work"]
        save = initial_save()
        save["completed"] = ["robot"]
        save["inspected"] = ["robot", "toolbox"]
        save["drafts"]["robot"] = {"code": 'print("一起出发吧，小灯")', "revision": 2}
        save["hints"]["robot"] = 1
        save["chapters"].pop(chapter.id)
        for target in chapter.lessons:
            save["drafts"].pop(target)
            save["hints"].pop(target)
        before = deepcopy(save)

        loaded = validate_save(save)

        self.assertEqual(save, before)
        self.assertEqual(loaded["chapters"][chapter.id], chapter.initial_state())
        self.assertEqual(len(loaded["drafts"]), len(before["drafts"]) + 4)
        self.assertEqual(len(loaded["hints"]), len(before["hints"]) + 4)
        for target, lesson in chapter.lessons.items():
            self.assertEqual(loaded["drafts"][target], {"code": lesson["seed"], "revision": 0})
            self.assertEqual(loaded["hints"][target], 0)
        for key, value in before.items():
            if key in ("chapters", "drafts", "hints"):
                for item, old in value.items():
                    self.assertEqual(loaded[key][item], old)
            else:
                self.assertEqual(loaded[key], value)


if __name__ == "__main__":
    unittest.main()
