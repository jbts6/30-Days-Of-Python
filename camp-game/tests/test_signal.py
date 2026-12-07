"""离线请求协议与可重试的超时。"""
from pathlib import Path
import importlib.util
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters.signal_chapter import SignalChapter
from check_lessons import SOLUTIONS


class SignalTests(unittest.TestCase):
    def load_adapter(self):
        path = Path(__file__).resolve().parents[1] / "runtime" / "modules" / "camp_requests.py"
        spec = importlib.util.spec_from_file_location("camp_requests_probe", path)
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        return module

    def test_response_has_status_text_and_independent_json(self):
        client = self.load_adapter()
        response = client.get("https://north.camp/status", timeout=1)
        self.assertEqual(response.status_code, 200)
        first = response.json()
        first["station"] = "改动"
        self.assertEqual(response.json()["station"], "北坡站")
        self.assertIn("北坡站", response.text)

    def test_retry_is_deterministic_and_unknown_urls_never_go_online(self):
        client = self.load_adapter()
        with self.assertRaises(client.Timeout):
            client.get("https://north.camp/unstable", timeout=1)
        self.assertEqual(client.get("https://north.camp/unstable", timeout=1).status_code, 200)
        with self.assertRaises(ValueError):
            client.get("https://example.com", timeout=1)

    def test_lessons_use_requests_and_expected_message_order(self):
        chapter = SignalChapter()
        for target in chapter.lessons:
            self.assertFalse(chapter.rule_error(target, SOLUTIONS[target]))
            self.assertTrue(chapter.rule_error(target, 'print("固定结果")'))
        values = {"node_urls": ["https://camp.camp/status", "https://north.camp/status"]}
        self.assertEqual(chapter.expected_output("relay_messages", values), "营地站：路灯常亮\n北坡站：山路畅通")


if __name__ == "__main__":
    unittest.main()
