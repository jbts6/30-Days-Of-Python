"""六课实验的学习证据、真实语义和持久化边界。"""
from copy import deepcopy
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.progress import initial_save, apply_action
from camp.save_schema import validate_save
from camp.chapters import chapter_of
from camp.preview import _chapter_save
from camp.learning_play import record_run, REVIEW_DELAY


def playable(target):
    chapter = chapter_of(target)
    save = _chapter_save(chapter)
    for lesson in chapter.lessons:
        if lesson == target:
            break
        if lesson not in save["completed"]:
            save["completed"].append(lesson)
    save["selected"] = target
    return validate_save(save)


def act(save, step, value=None, target="irrigation"):
    return apply_action(save, {"type": "learning_play", "target": target,
                               "step": step, "value": value})


class LearningPlayTests(unittest.TestCase):
    def test_legacy_save_gets_empty_evidence_without_mastery(self):
        save = initial_save()
        save.pop("learning", None)
        restored = validate_save(save)
        self.assertEqual(restored["learning"], {})
        self.assertNotIn("learning", save)

    def test_first_prediction_survives_retry_and_reload(self):
        save = playable("irrigation")
        first = act(save, "prediction", {"choice": 0, "reason": 0})
        retried = act(first, "prediction", {"choice": 1, "reason": 1})
        evidence = validate_save(retried)["learning"]["irrigation"]
        self.assertEqual(evidence["prediction"]["first"]["choice"], 0)
        self.assertEqual(evidence["prediction"]["attempts"], 2)
        self.assertNotIn("irrigation", save["learning"])
        self.assertNotIn("irrigation", retried["completed"])

    def test_transfer_requires_current_real_code_evidence(self):
        save = playable("irrigation")
        with self.assertRaisesRegex(ValueError, "运行"):
            act(save, "transfer", {"choice": 0, "reason": 0})

    def test_rejects_forged_evidence_and_unknown_action_atomically(self):
        save = playable("irrigation")
        before = deepcopy(save)
        with self.assertRaises(ValueError):
            act(save, "award", True)
        self.assertEqual(save, before)
        save["learning"] = {"irrigation": {"status": "mastered"}}
        with self.assertRaises(ValueError):
            validate_save(save)

    def test_help_stale_code_and_review_interval_preserve_evidence(self):
        save = act(playable("irrigation"), "help")
        with patch("camp.learning_play.time.time", return_value=1000):
            record_run(save, "irrigation", save["drafts"]["irrigation"]["code"])
            save["ready"]["irrigation"] = {}  # 单测只隔离运行写入接口。
            save = act(save, "transfer", {"choice": 1, "reason": 1})
        first = save["learning"]["irrigation"]["transfer"]["first"]
        self.assertTrue(first["correct"])
        self.assertTrue(first["assisted"])
        with patch("camp.learning_play.time.time", return_value=1001):
            with self.assertRaisesRegex(ValueError, "三天"):
                act(save, "review", {"choice": 0, "reason": 0})
        with patch("camp.learning_play.time.time", return_value=1001 + REVIEW_DELAY):
            reviewed = act(save, "review", {"choice": 0, "reason": 0})
        self.assertTrue(reviewed["learning"]["irrigation"]["review"]["first"]["correct"])
        self.assertFalse(reviewed["learning"]["irrigation"]["review"]["first"]["assisted"])
        save["drafts"]["irrigation"]["revision"] += 1
        with self.assertRaisesRegex(ValueError, "运行"):
            act(save, "transfer", {"choice": 1, "reason": 1})

    def test_boundary_valve_and_exclusive_range_end(self):
        from camp.learning_play_labs import operate
        old = operate("irrigation", {"water": 50, "operator": "<="})
        new = operate("irrigation", {"water": 50, "operator": "<"})
        self.assertTrue(old["data"]["open"])
        self.assertFalse(new["data"]["open"])
        route = operate("gates", {"start": 1, "stop": 4, "cursor": 3})
        self.assertEqual(route["data"]["visited"], [1, 2, 3])
        self.assertEqual(route["data"]["missing"], [4])

    def test_print_and_return_have_different_handoff_results(self):
        from camp.learning_play_labs import operate
        printed = operate("parts_cost", {"mode": "print", "count": 3})["data"]
        returned = operate("parts_cost", {"mode": "return", "count": 3})["data"]
        self.assertEqual(printed["screen"], "6")
        self.assertIsNone(printed["received"])
        self.assertEqual(printed["error"], "TypeError")
        self.assertEqual(returned["total"], 7)

    def test_shallow_copy_shares_inner_but_not_outer_list(self):
        from camp.learning_play_labs import operate
        inner = operate("list_copy_alias", {"operation": "inner"})["data"]
        outer = operate("list_copy_alias", {"operation": "outer"})["data"]
        self.assertEqual(inner["original"], [[1, 2, 3]])
        self.assertEqual(inner["copied"], inner["original"])
        self.assertEqual(outer["original"], [[1, 2]])
        self.assertEqual(outer["copied"], [[1, 2], [3]])
        self.assertFalse(outer["same_outer"])
        self.assertTrue(outer["same_inner"])

    def test_error_detective_distinguishes_index_and_key(self):
        from camp.learning_play_labs import operate
        index = operate("repair_lookup_errors", {"source": "list", "probe": "read", "lookup": "2"})["data"]
        key = operate("repair_lookup_errors", {"source": "dict", "probe": "read", "lookup": "lamp"})["data"]
        fixed = operate("repair_lookup_errors", {"source": "dict", "probe": "read", "lookup": "灯"})["data"]
        self.assertEqual(index["error"], "IndexError")
        self.assertEqual(key["error"], "KeyError")
        self.assertEqual(fixed["result"], 4)

    def test_file_modes_use_real_temporary_files(self):
        from camp.learning_play_labs import operate
        results = {mode: operate("file_modes_and_delete", {"mode": mode, "exists": True})["data"]
                   for mode in ("a", "w", "x", "delete")}
        self.assertEqual(results["a"]["content"], "旧记录\n新记录\n")
        self.assertEqual(results["w"]["content"], "新记录\n")
        self.assertEqual(results["x"]["error"], "FileExistsError")
        self.assertEqual(results["x"]["content"], "旧记录\n")
        self.assertFalse(results["delete"]["exists"])
        fresh = operate("file_modes_and_delete", {"mode": "x", "exists": False})
        self.assertEqual(fresh["data"]["content"], "新记录\n")

    def test_labs_survive_reload_and_reject_invalid_parameters(self):
        save = act(playable("irrigation"), "lab", {"water": 50, "operator": "<"})
        self.assertEqual(validate_save(save), save)
        bad = deepcopy(save)
        bad["learning"]["irrigation"]["lab"]["data"]["open"] = True
        with self.assertRaises(ValueError):
            validate_save(bad)
        for water in (True, -1, 100, "50"):
            with self.assertRaises(ValueError):
                act(save, "lab", {"water": water, "operator": "<"})


if __name__ == "__main__":
    unittest.main()
