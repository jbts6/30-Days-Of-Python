"""执行入口的代码大小边界。"""
from pathlib import Path
import io
import json
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.limits import validate_source
from camp.execution_io import send_source
from camp.limits import validate_globals
from camp.runner import DockerRunner


class SourceLimitTests(unittest.TestCase):
    def test_unicode_source_uses_byte_limit(self):
        with self.assertRaises(ValueError):
            validate_source("中" * 6000)

    def test_regular_source_is_preserved(self):
        self.assertEqual(validate_source("print(2 + 3)"), "print(2 + 3)")

    def test_missing_image_is_reported_without_implicit_download(self):
        from unittest.mock import patch
        from subprocess import CompletedProcess
        runner = DockerRunner(image="restartcamp-image-not-prepared:missing")
        responses = [
            CompletedProcess([], 0, "linux\n", ""),
            CompletedProcess([], 1, "", "No such image"),
        ]
        with patch.object(runner, "_docker", side_effect=responses) as command:
            result = runner.availability()
        self.assertFalse(result["available"])
        self.assertIn("--prepare", result["message"])
        self.assertNotIn("pull", [arg for call in command.call_args_list for arg in call.args])

    def test_execution_payload_keeps_source_and_sensor_globals_separate(self):
        class InspectableStream(io.BytesIO):
            def close(self):
                self.closed_after_send = True

        stream = InspectableStream()
        code = "print(water_level)"
        send_source(stream, code, {"water_level": 50, "temperature": 26})
        payload = json.loads(stream.getvalue().decode("utf-8"))
        self.assertTrue(stream.closed_after_send)
        self.assertEqual(payload, {
            "code": code,
            "globals": {"water_level": 50, "temperature": 26},
        })

    def test_execution_globals_reject_invalid_names_and_values(self):
        self.assertEqual(validate_globals(None), {})
        self.assertEqual(validate_globals({"water_level": 50, "enabled": True}), {"water_level": 50, "enabled": True})
        self.assertEqual(validate_globals({"stock": {}}), {"stock": {}})
        for value in ({"bad-name": 1}, {"sensor": {"nested": {}}}, ["not", "a", "mapping"]):
            with self.subTest(value=value), self.assertRaises(ValueError):
                validate_globals(value)


if __name__ == "__main__":
    unittest.main()
