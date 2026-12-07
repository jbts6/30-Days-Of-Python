"""多组执行的输入边界与结果协议。"""
import io
import json
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.execution_io import send_source
from camp.limits import validate_cases
from camp.runner import parse_cases


class BatchRunnerTests(unittest.TestCase):
    def test_cases_are_bounded_and_copied(self):
        cases = [{"water_level": 20}, {"water_level": 80}]
        checked = validate_cases(cases)
        checked[0]["water_level"] = 99
        self.assertEqual(cases[0]["water_level"], 20)
        for bad in ([], [{}] * 9, {"x": 1}, [{"bad-name": 1}]):
            with self.subTest(value=bad), self.assertRaises(ValueError):
                validate_cases(bad)

    def test_batch_payload_keeps_cases_out_of_code(self):
        class Stream(io.BytesIO):
            def close(self):
                pass
        stream = Stream()
        send_source(stream, "print(x)", cases=[{"x": 1}, {"x": 2}])
        payload = json.loads(stream.getvalue())
        self.assertEqual(payload, {"code": "print(x)", "cases": [{"x": 1}, {"x": 2}]})

    def test_failed_case_keeps_current_output_and_other_results(self):
        payload = json.dumps([
            {"status": "succeeded", "stdout": "1\n", "exit_code": 0},
            {"status": "timeout", "stdout": "", "exit_code": None},
            {"status": "succeeded", "stdout": "3\n", "exit_code": 0},
        ])
        result = parse_cases(payload, 3)
        self.assertEqual(result.status, "timeout")
        self.assertEqual(result.stdout, "1\n")
        self.assertEqual(result.cases[2].stdout, "3\n")

    def test_malformed_results_are_unavailable(self):
        for payload in ('not json', '{}', '[]', '[{"status":"succeeded"}]',
                        '[{"status":"succeeded","stdout":"ok","exit_code":true}]'):
            with self.subTest(payload=payload):
                self.assertEqual(parse_cases(payload, 1).status, "unavailable")


if __name__ == "__main__":
    unittest.main()
