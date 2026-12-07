"""天气统计容许等值数字，表格和供水边界保持明确。"""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters.weather_chapter import WeatherChapter
from check_lessons import SOLUTIONS


class WeatherTests(unittest.TestCase):
    def test_equal_numeric_mean_is_accepted_but_wrong_values_are_not(self):
        chapter = WeatherChapter()
        self.assertTrue(chapter.output_matches("temperature_mean", "20.0", "20"))
        self.assertFalse(chapter.output_matches("temperature_mean", "20.1", "20"))
        self.assertFalse(chapter.output_matches("temperature_mean", "nan", "20"))

    def test_rain_cannot_produce_negative_water_allocation(self):
        chapter = WeatherChapter()
        values = {"rainfall": [0, 10, 14], "daily_need": 10}
        self.assertEqual(chapter.expected_output("water_plan", values), "10\n0\n0")

    def test_all_lessons_have_three_different_public_conditions(self):
        chapter = WeatherChapter()
        for target, lesson in chapter.lessons.items():
            self.assertEqual(len(lesson["scenarios"]), 3)
            self.assertFalse(chapter.rule_error(target, SOLUTIONS[target]))
            outputs = {chapter.expected_output(target, s["inputs"]) for s in lesson["scenarios"]}
            self.assertGreater(len(outputs), 1)


if __name__ == "__main__":
    unittest.main()
