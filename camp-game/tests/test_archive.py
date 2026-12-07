"""雨夜记录的真实课例与边界日期。"""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters.archive_chapter import ArchiveChapter
from camp.course_environment import RUNTIME_ROOT
from check_lessons import SOLUTIONS


class ArchiveTests(unittest.TestCase):
    def test_all_public_files_exist_and_solutions_cover_concepts(self):
        chapter = ArchiveChapter()
        for target, lesson in chapter.lessons.items():
            self.assertFalse(chapter.rule_error(target, SOLUTIONS[target]))
            for scenario in lesson["scenarios"]:
                for key, value in scenario["inputs"].items():
                    if key.endswith("_path"):
                        self.assertTrue((RUNTIME_ROOT / "course" / value.removeprefix("/course/")).is_file())

    def test_date_difference_handles_year_and_leap_day(self):
        chapter = ArchiveChapter()
        self.assertEqual(chapter.expected_output("date_trail", {"first_seen": "2026-12-31", "last_seen": "2027-01-02"}), "2")
        self.assertEqual(chapter.expected_output("date_trail", {"first_seen": "2028-02-28", "last_seen": "2028-03-01"}), "2")

    def test_broken_record_is_a_public_condition_not_silent_success(self):
        chapter = ArchiveChapter()
        values = chapter.lessons["record_repair"]["scenarios"][1]["inputs"]
        self.assertEqual(chapter.expected_output("record_repair", values), "记录损坏")
        self.assertTrue(chapter.rule_error("record_repair", 'import json\nprint("记录损坏")'))


if __name__ == "__main__":
    unittest.main()
