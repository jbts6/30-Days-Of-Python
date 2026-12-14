"""本机 API 的跨来源保护与输入边界。"""
from pathlib import Path
import http.client
import json
import sqlite3
import sys
import tempfile
import threading
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.http_server import LocalServer
from camp.service import GameService
from camp.store import SaveStore


class IdleRunner:
    def availability(self):
        return {"available": True, "message": "就绪"}


class HTTPTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        store = SaveStore(Path(self.directory.name) / "save.sqlite3")
        self.service = GameService(store, IdleRunner())
        self.server = LocalServer(("127.0.0.1", 0), self.service)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join(2)
        self.assertFalse(self.thread.is_alive())
        self.directory.cleanup()

    def request(self, method, path, data=None, headers=None):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=3)
        encoded = json.dumps(data) if data is not None else None
        connection.request(method, path, encoded, headers or {})
        response = connection.getresponse()
        body = response.read()
        connection.close()
        return response.status, body

    def test_classification_closeups_and_objects_are_png(self):
        for name in ('tags', 'arrival', 'checkout', 'shared', 'gap', 'expedition',
                     'tag', 'rope', 'lamp', 'blanket'):
            with self.subTest(name=name):
                connection = http.client.HTTPConnection('127.0.0.1', self.server.server_port, timeout=3)
                self.addCleanup(connection.close)
                connection.request('GET', f'/assets/classification/{name}.png')
                response = connection.getresponse()
                self.assertEqual(response.status, 200)
                self.assertEqual(response.getheader('Content-Type'), 'image/png')
                self.assertTrue(response.read().startswith(b'\x89PNG\r\n\x1a\n'))

    def test_chapter_preview_can_play_without_changing_the_regular_save(self):
        before = self.service.store.load()
        headers = {"X-Camp-Test-Chapter": "binary_search", "X-Camp-Token": self.server.token,
                   "Content-Type": "application/json"}
        status, body = self.request("GET", "/api/bootstrap", headers=headers)
        self.assertEqual(status, 200)
        preview = json.loads(body)["data"]["save"]
        self.assertEqual(preview["selected"], "binary_trace")
        self.assertNotIn("binary_trace", preview["completed"])
        action = {"type": "inspect", "target": "binary_trace"}
        status, body = self.request("POST", "/api/actions", action, headers)
        self.assertEqual(status, 200)
        self.assertIn("binary_trace", json.loads(body)["data"]["save"]["inspected"])
        self.assertEqual(self.request("GET", "/api/save/export", headers=headers)[0], 403)
        self.assertEqual(self.request("GET", "/api/bootstrap", headers={"X-Camp-Test-Chapter": "unknown"})[0], 404)
        self.assertEqual(self.service.store.load(), before)

    def test_scene_objects_use_preview_storage_and_reload_from_server(self):
        before = self.service.store.load()
        headers = {"X-Camp-Test-Chapter": "batch_work", "X-Camp-Token": self.server.token,
                   "Content-Type": "application/json"}
        action = {"type": "scene_object", "target": "convert_readings", "item": 0, "slot": 0}
        status, body = self.request("POST", "/api/actions", action, headers)
        self.assertEqual(status, 200)
        installed = json.loads(body)["data"]["save"]["installed"]
        self.assertIn("convert_readings:scene_convert_readings_0", installed)
        status, body = self.request("GET", "/api/bootstrap", headers=headers)
        self.assertEqual(json.loads(body)["data"]["save"]["installed"], installed)
        self.assertEqual(self.service.store.load(), before)
        for path in ["/scene-objects/index.js", "/scene-objects/gestures.js", "/styles/scene-objects.css"]:
            self.assertEqual(self.request("GET", path)[0], 200)

    def test_foreign_origin_and_missing_token_cannot_change_save(self):
        status, body = self.request("GET", "/api/bootstrap")
        self.assertEqual(status, 200)
        token = json.loads(body)["data"]["token"]
        action = {"type": "inspect", "target": "robot"}
        for headers in [
            {"Content-Type": "application/json"},
            {"Content-Type": "application/json", "X-Camp-Token": token, "Origin": "https://foreign.example"},
        ]:
            self.assertEqual(self.request("POST", "/api/actions", action, headers)[0], 403)
        self.assertEqual(self.service.store.load()["inspected"], [])
        valid = {"Content-Type": "application/json", "X-Camp-Token": token}
        self.assertEqual(self.request("POST", "/api/actions", action, valid)[0], 200)

    def test_unlisted_files_and_invalid_json_are_rejected(self):
        for path in ["/../camp/store.py", "/%2e%2e/camp/store.py", "/.git/config"]:
            self.assertEqual(self.request("GET", path)[0], 404)
        headers = {"X-Camp-Token": self.server.token, "Content-Type": "text/plain"}
        self.assertEqual(self.request("POST", "/api/actions", {}, headers)[0], 415)
    def test_references_match_local_chinese_lessons(self):
        references = {
            "robot": ("Chinese/README.md", "第 1 天 · 入门"),
            "lamp": ("Chinese/02_variables_builtin_functions.md", "第 2 天 · 变量与内置函数"),
            "radio": ("Chinese/04_strings.md", "第 4 天 · 字符串"),
            "water": ("Chinese/03_operators.md", "第 3 天 · 运算符"),
            "irrigation": ("Chinese/09_conditionals.md", "第 9 天 · 条件语句"),
            "shade": ("Chinese/09_conditionals.md", "第 9 天 · 条件语句"),
        }
        root = Path(__file__).resolve().parents[2]
        for lesson, (path, title) in references.items():
            with self.subTest(lesson=lesson):
                status, body = self.request("GET", "/api/reference/" + lesson)
                self.assertEqual(status, 200)
                self.assertEqual(json.loads(body)["data"], {
                    "title": title, "text": (root / path).read_bytes().decode("utf-8"),
                })
    def test_textbook_links_and_illustrations_stay_in_the_course(self):
        for document, heading in [("zh-21_classes_and_objects_cn.md", "## 类和对象"),
                                  ("en-21_classes_and_objects.md", "## Classes and Objects")]:
            status, body = self.request("GET", "/api/guide/" + document)
            self.assertEqual(status, 200)
            self.assertIn(heading, json.loads(body)["data"]["text"])
        for name in ("builtin-functions.png", "mongoDB/sql-vs-nosql.png"):
            status, body = self.request("GET", "/textbook-images/" + name)
            self.assertEqual(status, 200)
            self.assertTrue(body.startswith(b"\x89PNG\r\n\x1a\n"))
        for path in ("/api/guide/zh-AGENTS.md", "/textbook-images/../camp/store.py",
                     "/textbook-images/%2e%2e/README.md", "/textbook-images/unknown.png"):
            self.assertEqual(self.request("GET", path)[0], 404)

    def test_reference_rejects_unknown_lessons_and_path_traversal(self):
        for suffix in ["unknown", "..", "../camp/store.py", "%2e%2e", "robot/../../camp/store.py"]:
            with self.subTest(suffix=suffix):
                self.assertEqual(self.request("GET", "/api/reference/" + suffix)[0], 404)
    def test_reference_read_errors_have_specific_feedback(self):
        for context in [
            patch("camp.reference.REFERENCE_LIMIT", 1),
            patch("camp.reference.Path.open", side_effect=FileNotFoundError("missing")),
        ]:
            with context:
                status, body = self.request("GET", "/api/reference/robot")
            self.assertEqual(status, 503)
            self.assertEqual(json.loads(body)["error"]["code"], "reference_unavailable")

    def test_unwritable_save_reports_service_error_without_overwrite(self):
        previous = self.service.store.load()
        headers = {"X-Camp-Token": self.server.token, "Content-Type": "application/json"}
        with patch.object(self.service.store, "mutate", side_effect=sqlite3.OperationalError("readonly")):
            with self.assertLogs("camp.http_server", level="ERROR"):
                status, body = self.request("POST", "/api/actions", {"type": "inspect", "target": "robot"}, headers)
        self.assertEqual(status, 503)
        self.assertEqual(json.loads(body)["error"]["code"], "save_unavailable")
        self.assertEqual(self.service.store.load(), previous)
