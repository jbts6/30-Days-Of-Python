"""损坏存档只读启动、原文导出和显式恢复。"""
from contextlib import closing
import http.client
import json
from pathlib import Path
import sqlite3
import sys
import tempfile
import threading
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from camp.http_server import LocalServer
from camp.progress import initial_save
from camp.recovery import RecoveryService, RecoveryStore
from camp.runner import DockerRunner
from camp.store import RecoveryRequiredError, SaveStore


class RecoveryTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.path = Path(self.directory.name) / "save.sqlite3"
        store = SaveStore(self.path)
        store.load()
        self.raw = '{ "broken" : , "keep spaces" : true }'
        with closing(sqlite3.connect(self.path)) as connection, connection:
            connection.execute("UPDATE saves SET snapshot = ? WHERE id = 1", (self.raw,))
        self.original = self.path.read_bytes()

    def tearDown(self):
        self.directory.cleanup()

    def test_invalid_json_fails_read_only_preflight_without_touching_database(self):
        with self.assertRaises(RecoveryRequiredError):
            SaveStore(self.path)
        self.assertEqual(self.path.read_bytes(), self.original)

    def test_raw_export_is_exact_and_existing_backups_are_listed(self):
        expected_backup = self.path.parent / "backup-content-manual.sqlite3"
        expected_backup.write_bytes(b"prior backup")
        store = RecoveryStore(self.path, "损坏")
        self.assertEqual(store.raw_snapshot(), self.raw)
        self.assertEqual(store.export_raw()["raw_snapshot"], self.raw)
        self.assertIn(expected_backup.name, store.backups())
        self.assertEqual(self.path.read_bytes(), self.original)

    def test_import_preserves_bad_database_backup_and_reopens_normal_save(self):
        recovered = RecoveryStore(self.path, "损坏").import_snapshot(initial_save())
        backup_path = self.path.parent / recovered["backup"]
        self.assertTrue(backup_path.is_file())
        with closing(sqlite3.connect(backup_path)) as connection:
            self.assertEqual(connection.execute("SELECT snapshot FROM saves WHERE id = 1").fetchone()[0], self.raw)
        restored = SaveStore(self.path).load()
        self.assertEqual(restored["completed"], [])
        self.assertNotEqual(restored["generation"], initial_save()["generation"])

    def test_recovery_http_exposes_only_raw_export_and_import(self):
        service = RecoveryService(RecoveryStore(self.path, "损坏"), DockerRunner(scope=self.path))
        server = LocalServer(("127.0.0.1", 0), service)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            def request(method, route, data=None, headers=None):
                connection = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=3)
                encoded = json.dumps(data) if data is not None else None
                connection.request(method, route, encoded, headers or {})
                response = connection.getresponse()
                body = response.read()
                connection.close()
                return response.status, body

            status, body = request("GET", "/api/bootstrap")
            self.assertEqual(status, 200)
            payload = json.loads(body)["data"]
            self.assertIn("recovery", payload)
            self.assertNotIn("save", payload)
            token = payload["token"]
            status, body = request("GET", "/api/save/export")
            self.assertEqual(json.loads(body)["data"]["raw_snapshot"], self.raw)
            headers = {"Content-Type": "application/json", "X-Camp-Token": token}
            status, _ = request("POST", "/api/actions", {"type": "inspect", "target": "robot"}, headers)
            self.assertEqual(status, 503)
            status, _ = request("POST", "/api/save/import", {"save": initial_save()}, headers)
            self.assertEqual(status, 200)
            self.assertFalse(service.recovery_mode)
            self.assertEqual(request("GET", "/api/bootstrap")[0], 200)
        finally:
            server.shutdown()
            server.server_close()
            thread.join(2)
            self.assertFalse(thread.is_alive())


if __name__ == "__main__":
    unittest.main()
