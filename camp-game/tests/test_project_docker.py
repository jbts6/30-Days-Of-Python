"""显式 opt-in 的真实 Docker 首证，只运行新增项目边界。"""
import json
import os
from pathlib import Path
import subprocess
import sys
import threading
import time
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.runner import DockerRunner

FILES = {
    "records.py": "import csv\ndef baseline():\n    with open('fixtures/readings.csv') as stream:\n        return sum(int(row['value']) for row in csv.DictReader(stream))\n",
    "main.py": """import json
from pathlib import Path
import matplotlib.pyplot as plt
import requests
from records import baseline
values = json.loads(Path('input.json').read_text())
station = input()
fresh = not Path('previous-case.txt').exists()
Path('previous-case.txt').write_text(station)
total = sum(values['readings']) + baseline()
Path('result.json').write_text(json.dumps({'station': station, 'total': total, 'fresh': fresh}, ensure_ascii=False))
figure, axes = plt.subplots(figsize=(3, 2))
axes.plot(values['readings'])
axes.set(title='Readings', xlabel='Index', ylabel='Value')
figure.tight_layout()
figure.savefig('chart.png', dpi=80)
print(station, total)
""",
}
VALIDATOR = """import json
actual = json.loads((workspace / 'result.json').read_text())
expected = {'station': case['stdin'].strip(), 'total': sum(input_data['readings']) + 7, 'fresh': True}
checks = [{'id': 'real-files-stdin-isolation', 'expected': expected, 'actual': actual, 'passed': actual == expected}]
"""
APP = """import os
from flask import Flask, request, jsonify
from pymongo import MongoClient
app = Flask(__name__)
notes = MongoClient(os.environ['MONGO_URI']).camp.notes
@app.get('/health')
def health():
    return {'ok': True}
@app.post('/notes')
def create():
    item = request.get_json()
    notes.insert_one({'_id': item['id'], 'text': item['text']})
    return {'id': item['id']}, 201
@app.get('/notes/<identifier>')
def read(identifier):
    item = notes.find_one({'_id': identifier})
    return ({'text': item['text']}, 200) if item else ({'error': 'missing'}, 404)
@app.put('/notes/<identifier>')
def update(identifier):
    notes.update_one({'_id': identifier}, {'$set': {'text': request.get_json()['text']}})
    return {'ok': True}
@app.delete('/notes/<identifier>')
def delete(identifier):
    notes.delete_one({'_id': identifier})
    return '', 204
app.run(host='127.0.0.1', port=8000)
"""
HTTP_VALIDATOR = """import time
import requests
from pymongo import MongoClient
root = 'http://127.0.0.1:8000'
for attempt in range(100):
    try:
        if requests.get(root + '/health', timeout=1).status_code == 200:
            break
    except requests.RequestException:
        time.sleep(0.05)
client = MongoClient(mongo_uri, serverSelectionTimeoutMS=3000)
notes = client.camp.notes
fresh = notes.count_documents({}) == 0
identifier = case['id']
created = requests.post(root + '/notes', json={'id': identifier, 'text': input_data['text']}, timeout=2)
stored = notes.find_one({'_id': identifier})['text']
read = requests.get(root + '/notes/' + identifier, timeout=2).json()['text']
requests.put(root + '/notes/' + identifier, json={'text': 'updated'}, timeout=2)
updated = notes.find_one({'_id': identifier})['text']
deleted = requests.delete(root + '/notes/' + identifier, timeout=2).status_code
missing = requests.get(root + '/notes/' + identifier, timeout=2).status_code
actual = [fresh, created.status_code, stored, read, updated, deleted, missing, notes.count_documents({})]
expected = [True, 201, input_data['text'], input_data['text'], 'updated', 204, 404, 0]
checks = [{'id': 'http-mongo-crud-isolation', 'expected': expected, 'actual': actual, 'passed': actual == expected}]
client.close()
"""


@unittest.skipUnless(os.environ.get("CAMP_PROJECT_DOCKER") == "1", "显式设置 CAMP_PROJECT_DOCKER=1 才运行真实容器")
class ProjectDockerTests(unittest.TestCase):
    def setUp(self):
        self.runner = DockerRunner(scope="project-first-proof")

    def assert_no_resources(self):
        for kind in ("container", "network"):
            args = ["docker", kind, "ls", "--quiet", "--filter", "label=" + self.runner.scope_label]
            if kind == "container":
                args.append("--all")
            result = subprocess.run(args, capture_output=True, text=True, check=True)
            self.assertEqual(result.stdout.strip(), "")

    def test_four_real_multifile_stdin_venv_and_png_cases(self):
        workspace = {"version": 1, "files": FILES, "stdin": "fallback\n",
                     "commands": "python -m venv --system-site-packages .venv\n.venv/bin/python -m pip install --ignore-installed requests\n.venv/bin/python main.py"}
        cases = [{"id": f"case-{index}", "inputs": {"readings": values}, "stdin": station + "\n"}
                 for index, (station, values) in enumerate([("alpha", [1, 2]), ("empty", []), ("营地", [3]), ("edge", [-100, 100])])]
        profile = {"validator": VALIDATOR, "fixtures": {"fixtures/readings.csv": "value\n3\n4\n"},
                   "mongo": False, "artifacts": ["chart.png"], "version": "first-proof-1"}
        result = self.runner.run_project(workspace, cases, profile)
        self.assertEqual(result.status, "succeeded", repr(result.project)[:4000] + result.message)
        self.assertEqual(len(result.project["cases"]), 4)
        self.assertEqual(len(result.project["artifacts"]), 2)
        self.assertTrue(all(item["bytes"] < 1_000_000 for item in result.project["artifacts"]))
        self.assert_no_resources()

    def test_four_real_http_mongo_cases(self):
        workspace = {"version": 1, "files": {"app.py": APP}, "stdin": "", "commands": "python app.py &"}
        cases = [{"id": f"case-{index}", "inputs": {"text": text}} for index, text in enumerate(["note", "", "营地", "x" * 64])]
        profile = {"validator": HTTP_VALIDATOR, "fixtures": {}, "mongo": True, "artifacts": [], "version": "crud-proof-1"}
        result = self.runner.run_project(workspace, cases, profile)
        self.assertEqual(result.status, "succeeded", repr(result.project)[:4000] + result.message)
        self.assertEqual(len(result.project["cases"]), 4)
        self.assert_no_resources()

    def test_real_one_megabyte_artifact_is_rejected(self):
        workspace = {"version": 1, "files": {"main.py": "from pathlib import Path\nPath('oversize.png').write_bytes(b'x' * 1_000_000)"},
                     "stdin": "", "commands": "python main.py"}
        cases = [{"id": f"case-{index}", "inputs": {}} for index in range(4)]
        profile = {"validator": "checks=[{'id':'ran','expected':True,'actual':True,'passed':True}]",
                   "fixtures": {}, "mongo": False, "artifacts": ["oversize.png"], "version": "size-proof-1"}
        result = self.runner.run_project(workspace, cases, profile)
        self.assertEqual(result.status, "failed")
        self.assertIn("严格小于", result.message)
        self.assertEqual(result.project["artifacts"], [])
        self.assert_no_resources()

    def test_cancel_cleans_learning_container_mongo_and_network(self):
        app = """import time
from pathlib import Path
from flask import Flask
app = Flask(__name__)
@app.get('/slow')
def slow():
    Path('request-started').write_text('真实 HTTP 请求已开始')
    time.sleep(90)
    return {'ok': True}
app.run(host='127.0.0.1', port=8000)
"""
        validator = """import time, requests
for attempt in range(100):
    try:
        requests.get('http://127.0.0.1:8000/slow', timeout=95)
        break
    except requests.ConnectionError:
        time.sleep(0.05)
checks=[]
"""
        workspace = {"version": 1, "files": {"app.py": app}, "stdin": "", "commands": "python app.py &"}
        cases = [{"id": f"case-{index}", "inputs": {}} for index in range(4)]
        profile = {"validator": validator, "fixtures": {}, "mongo": True, "artifacts": [], "version": "cancel-proof-1"}
        cancel = threading.Event()
        results = []
        worker = threading.Thread(target=lambda: results.append(self.runner.run_project(workspace, cases, profile, cancel)))
        worker.start()
        try:
            self.assertTrue(self.wait_for_request(), "未观察到真实长 HTTP 请求")
        finally:
            cancel.set()
            worker.join(timeout=20)
        self.assertFalse(worker.is_alive())
        self.assertEqual(results[0].status, "cancelled", results[0].message)
        self.assert_no_resources()

    def wait_for_request(self):
        deadline = time.monotonic() + 20
        while time.monotonic() < deadline:
            found = self.runner._docker("container", "ls", "--format", "{{.Names}}", "--filter", "label=" + self.runner.scope_label)
            for name in found.stdout.split():
                if not name.endswith("-mongo"):
                    check = self.runner._docker("exec", name, "test", "-f", "/work/project/request-started")
                    if check.returncode == 0:
                        return True
            time.sleep(0.1)
        return False


if __name__ == "__main__":
    unittest.main()
