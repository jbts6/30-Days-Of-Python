"""营地服务的进程内WSGI请求、错误协议和JSON等值。"""
from pathlib import Path
import importlib.util
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.chapters.services_chapter import ServicesChapter
from check_lessons import SOLUTIONS


class ServicesTests(unittest.TestCase):
    def client(self):
        path = Path(__file__).resolve().parents[1] / "runtime" / "modules" / "camp_web.py"
        spec = importlib.util.spec_from_file_location("camp_web_probe", path)
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        return module

    def test_real_wsgi_callable_receives_path_and_returns_utf8(self):
        client = self.client()
        def app(environ, start_response):
            start_response("200 OK", [("Content-Type", "text/plain; charset=utf-8")])
            return [("收到" + environ["PATH_INFO"]).encode("utf-8")]
        response = client.request(app, "/guide")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.text, "收到/guide")

    def test_invalid_wsgi_text_body_and_missing_status_are_rejected(self):
        client = self.client()
        def bad_text(environ, start_response):
            start_response("200 OK", [("Content-Type", "text/plain")])
            return ["没有编码"]
        with self.assertRaises((AssertionError, TypeError)):
            client.request(bad_text, "/")
        with self.assertRaises((AssertionError, ValueError)):
            client.request(lambda environ, start: [b"missing"], "/")

    def test_json_format_can_differ_but_fields_cannot(self):
        chapter = ServicesChapter()
        self.assertTrue(chapter.output_matches("guide_data", '{"b":2,"a":1}', '{"a": 1, "b": 2}'))
        self.assertFalse(chapter.output_matches("guide_data", '{"a":1}', '{"a":1,"b":2}'))
        self.assertFalse(chapter.output_matches("guide_data", '{"ready":1}', '{"ready":true}'))
        for target in chapter.lessons:
            self.assertFalse(chapter.rule_error(target, SOLUTIONS[target]))

    def test_final_guide_includes_good_missing_and_health_routes(self):
        chapter = ServicesChapter()
        for scenario in chapter.lessons["camp_guide"]["scenarios"]:
            output = chapter.expected_output("camp_guide", scenario["inputs"])
            self.assertEqual([line.split(' ')[0] for line in output.splitlines()], ["200", "200", "404"])
            self.assertIn(scenario["inputs"]["theme"], output)


if __name__ == "__main__":
    unittest.main()
