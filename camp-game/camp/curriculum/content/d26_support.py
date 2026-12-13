"""网站项目的声明构造与真实 HTTP 校验公共片段。"""
from copy import deepcopy
from ..project_starters import player_starter_files

HTTP = '''import json, os, signal, subprocess, time
from pathlib import Path
import requests
from bs4 import BeautifulSoup
root = 'http://127.0.0.1:8000'
def ready():
    for attempt in range(80):
        try:
            requests.get(root + '/health', timeout=0.4)
            return
        except requests.RequestException:
            time.sleep(0.05)
    raise AssertionError('HTTP 服务未就绪；检查终端和 PORT=8000')
ready()
'''
RESTART = '''
pid = int((workspace / 'service.pid').read_text())
os.kill(pid, signal.SIGTERM)
time.sleep(0.2)
process = subprocess.Popen([os.environ.get('PYTHON', 'python'), 'serve.py'], cwd=workspace,
                           stdout=open(workspace / 'restart.log', 'w'), stderr=subprocess.STDOUT)
ready()
'''
SEED_APP = '''from flask import Flask
app = Flask(__name__)
@app.get('/health')
def health():
    return {'ok': True}
@app.get('/')
def index():
    return '请完成网站'
'''
SERVE = '''import os
from pathlib import Path
from waitress import serve
from app import app
Path('service.pid').write_text(str(os.getpid()))
serve(app, host='0.0.0.0', port=int(os.environ.get('PORT', '8000')))
'''

def rows(value):
    """把独立计算结果转换为运行链的断言协议。"""
    return [{'id': '真实项目证据', 'expected': value}]


def project(identifier, name, objectives, goal, explanation, topic, hints,
            cases, files, validator, expected, expected_code, *, seed=None,
            commands='python serve.py &', mongo=False, fixtures=None):
    """创建完整课程记录；答案只保存在私有 solution。"""
    seed = {'app.py': SEED_APP, 'serve.py': SERVE} if seed is None else seed
    validator += chr(10) + 'expected = ' + expected_code + chr(10)
    validator += "checks = [{'id': '真实项目证据', 'expected': expected, 'actual': actual, 'passed': actual == expected}]\n"
    return {'id': identifier, 'name': name, 'goal': goal, 'explanation': explanation,
            'syntax': [{'code': topic, 'explanation': explanation}],
            'hints': hints, 'roles': {'input.json': '本组公开输入', 'PORT': '服务监听端口', 'MONGO_URI': '真实数据库连接地址'},
            'objectives': objectives.split(), 'requires': [],
            'cases': [{'label': label, 'inputs': data} for label, data in cases],
            '_retired_project_seed_files': deepcopy(seed),
            'project': {'seedFiles': player_starter_files(seed), 'commands': commands, 'stdin': ''},
            'solution': {'version': 1, 'files': deepcopy(files), 'commands': commands, 'stdin': ''},
            'spec': {'validator': validator, 'expected': lambda data: rows(expected(data)),
                     'mongo': mongo, 'fixtures': fixtures or {}, 'version': '2026-12-09-1'}}


def group(identifier, title, lessons, prerequisite='camp_guide'):
    """同组固定使用项目课型并按顺序解锁。"""
    return {'id': identifier, 'title': title, 'map': 'services',
            'prerequisite': prerequisite, 'lessons': lessons}
