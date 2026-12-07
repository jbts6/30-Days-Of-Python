"""章节注册与旧存档的真实字段迁移。"""
from copy import deepcopy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.progress import initial_save
from camp.chapters import CHAPTERS
from camp.save_schema import validate_save


class ChapterMigrationTests(unittest.TestCase):
    def test_v2_readings_drafts_and_hints_survive(self):
        old = initial_save()
        old["schema_version"] = 2
        old.pop("chapters", None)
        old["greenhouse"] = {"water_level": 79, "temperature": 26, "prediction": None, "revision": 4}
        old["drafts"]["shade"] = {"code": "# 我的草稿\n", "revision": 9}
        old["hints"]["shade"] = 1
        before = deepcopy(old)
        saved = validate_save(old)
        self.assertEqual(old, before)
        self.assertEqual(saved["schema_version"], 3)
        self.assertEqual(saved["chapters"]["greenhouse"], before["greenhouse"])
        for key in ("generation", "selected", "completed", "drafts", "hints"):
            self.assertEqual(saved[key], before[key])
        self.assertNotIn("greenhouse", saved)

    def test_new_save_has_independent_registered_states(self):
        left, right = initial_save(), initial_save()
        self.assertEqual(set(left["chapters"]), set(CHAPTERS))
        left["chapters"]["greenhouse"]["water_level"] = 1
        self.assertEqual(right["chapters"]["greenhouse"]["water_level"], 50)


if __name__ == "__main__":
    unittest.main()
