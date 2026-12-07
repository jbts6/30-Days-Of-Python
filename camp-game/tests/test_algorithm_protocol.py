"""公开边界、过程核验和旧条件兼容。"""
from copy import deepcopy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters.scenario_chapter import ScenarioChapter
from camp.chapters.algorithm_validation import sort_output_matches, binary_output_matches


class PublicConditionsTests(unittest.TestCase):
    def chapter(self, count):
        chapter = ScenarioChapter()
        chapter.id = "test"
        chapter.lessons = {"task": {"scenarios": [{"inputs": {"x": i}} for i in range(count)]}}
        return chapter

    def test_seven_conditions_are_all_public_and_current_first(self):
        chapter = self.chapter(7)
        self.assertEqual(chapter.validate_state({"scenario": 6, "revision": 0})["scenario"], 6)
        cases = chapter.public_cases("task", {"scenario": 6, "revision": 0})
        self.assertEqual(len(cases), 7)
        self.assertEqual(cases[0], {"x": 6})
        with self.assertRaises(ValueError):
            chapter.validate_state({"scenario": 7, "revision": 0})

    def test_old_three_conditions_and_invalid_declarations(self):
        chapter = self.chapter(3)
        chapter.validate_state({"scenario": 2, "revision": 0})
        for index in (-1, 3, True):
            with self.assertRaises(ValueError):
                chapter.validate_state({"scenario": index, "revision": 0})
        for count in (2, 8):
            with self.assertRaises(ValueError):
                self.chapter(count).validate_state({"scenario": 0, "revision": 0})

    def test_condition_change_clears_proofs_without_editing_drafts(self):
        chapter = self.chapter(7)
        save = {"chapters": {"test": {"scenario": 0, "revision": 0}}, "ready": {"task": {}}, "drafts": {"task": {"code": "我的草稿", "revision": 4}}}
        draft = deepcopy(save["drafts"])
        chapter.apply_action(save, {"type": "scenario", "target": "task", "scenario": 6})
        self.assertEqual(save["drafts"], draft)
        self.assertEqual(save["ready"], {})
        self.assertEqual(save["chapters"]["test"]["revision"], 1)


class AlgorithmOutputTests(unittest.TestCase):
    def test_bubble_accepts_early_end_but_requires_real_intermediate_states(self):
        expected = "[2, 1, 3]\n[1, 2, 3]\n[1, 2, 3]"
        self.assertTrue(sort_output_matches("[2, 1, 3]\n[1, 2, 3]", expected))
        self.assertFalse(sort_output_matches("[1, 2, 3]", expected))
        self.assertFalse(sort_output_matches("[1, 3, 2]\n[1, 2, 3]", expected))

    def test_sort_rejects_wrong_types_and_changed_elements(self):
        for bad in ("(1, 2)", "[True, 2]", "[1.0, 2]", "[1, 1]", "list([1, 2])"):
            self.assertFalse(sort_output_matches(bad, "[1, 2]"), bad)
        self.assertTrue(sort_output_matches("[]", "[]"))
        self.assertTrue(sort_output_matches("[-1]", "[-1]"))

    def test_binary_accepts_any_observed_duplicate_position(self):
        values = {"items": [2, 2, 2, 4], "wanted": 2}
        self.assertTrue(binary_output_matches("0 1 3\n1", values))
        self.assertTrue(binary_output_matches("0 1 3\n2 2 3\n2", values))
        self.assertFalse(binary_output_matches("0 1 3\n0", values))
        self.assertFalse(binary_output_matches("1", values))

    def test_binary_requires_valid_shrinking_and_exhaustion(self):
        values = {"items": [1, 3, 5], "wanted": 4}
        self.assertTrue(binary_output_matches("0 1 2\n2 2 2\n-1", values))
        self.assertFalse(binary_output_matches("0 1 2\n-1", values))
        self.assertFalse(binary_output_matches("0 1 2\n0 1 2\n-1", values))
        self.assertFalse(binary_output_matches("0 1 2\n2 2 2\n2", values))
        self.assertTrue(binary_output_matches("-1", {"items": [], "wanted": 4}))

    def test_count_protocol_comes_from_observed_steps(self):
        values = {"items": [1, 3, 5], "wanted": 5}
        self.assertTrue(binary_output_matches("0 1 2\n2 2 2\n2\n3\n2", values, cost=True))
        self.assertFalse(binary_output_matches("0 1 2\n2 2 2\n2\n3\n1", values, cost=True))


if __name__ == "__main__":
    unittest.main()
