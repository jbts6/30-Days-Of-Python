"""新增课程的前置、教学规则、边界和存档证明。"""
from copy import deepcopy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters import CHAPTERS
from camp.progress import initial_save
from camp.save_schema import validate_save

NEW_CHAPTERS = ("basics_return", "measurements", "decisions", "scheduling", "patrol_tools", "linear_search", "bubble_step", "bubble_sort", "selection_sort", "insertion_sort", "binary_window", "binary_search")


class AlgorithmCurriculumTests(unittest.TestCase):
    def test_all_new_courses_have_real_cases_and_concepts(self):
        self.assertTrue(set(NEW_CHAPTERS) <= set(CHAPTERS))
        from progression_solutions import SOLUTIONS
        targets = []
        for key in NEW_CHAPTERS:
            chapter = CHAPTERS[key]
            self.assertLessEqual(len(chapter.lessons), 6)
            self.assertEqual(chapter.scenario_count, 3 if key in NEW_CHAPTERS[:5] else 7)
            for target, lesson in chapter.lessons.items():
                targets.append(target)
                self.assertEqual(len(lesson["hints"]), 3)
                self.assertEqual(chapter.rule_error(target, SOLUTIONS[target]), "", target)
                self.assertTrue(chapter.rule_error(target, 'print("固定答案")'), target)
                self.assertTrue((Path(__file__).resolve().parents[2] / lesson["reference"]).is_file(), target)
        self.assertEqual(len(targets), 41)

    def test_seven_condition_proof_rechecks_algorithm_path(self):
        chapter = CHAPTERS["binary_search"]
        from progression_solutions import SOLUTIONS
        target, code, state = "binary_trace", SOLUTIONS["binary_trace"], chapter.initial_state()
        checks = []
        for values in chapter.public_cases(target, state):
            text = chapter.expected_output(target, values)
            checks.append({"inputs": values, "expected": text, "actual": text, "passed": True})
        proof = {"state_revision": 0, "checks": checks, "output": checks[0]["actual"]}
        chapter.validate_proof(target, code, state, proof)
        altered = deepcopy(proof)
        altered["checks"][1]["actual"] = "0"
        with self.assertRaises(ValueError):
            chapter.validate_proof(target, code, state, altered)

    def test_shortcuts_rejected_and_old_snapshots_only_gain_defaults(self):
        from progression_solutions import SOLUTIONS
        chapter = CHAPTERS["bubble_sort"]
        self.assertTrue(chapter.rule_error("bubble_rounds", SOLUTIONS["bubble_rounds"].replace("list(items)", "items")))
        for shortcut in ("sorted(items)", "items.sort()", "items.index(1)", "min(items)", "__import__('bisect')"):
            self.assertTrue(chapter.rule_error("bubble_rounds", SOLUTIONS["bubble_rounds"] + "\n" + shortcut))
        save = initial_save()
        for chapter_id in NEW_CHAPTERS:
            save["chapters"].pop(chapter_id)
            for target in CHAPTERS[chapter_id].lessons:
                save["drafts"].pop(target)
                save["hints"].pop(target)
        before = deepcopy(save)
        after = validate_save(save)
        for key, value in before.items():
            if key in ("chapters", "drafts", "hints"):
                for target, previous in value.items():
                    self.assertEqual(after[key][target], previous)
            else:
                self.assertEqual(after[key], value)
        self.assertEqual(save, before)


if __name__ == "__main__":
    unittest.main()
