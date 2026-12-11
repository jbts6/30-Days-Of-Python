"""Day29 私有参考应用与只观察网络调用的验收工具。"""
from .d26_support import SERVE

APP = '''import json, os
from datetime import datetime, timezone
from pathlib import Path
from bson import ObjectId
from flask import Flask, request, jsonify, url_for
from pymongo import MongoClient
app = Flask(__name__)
app.json.ensure_ascii = False
client = MongoClient(os.environ['MONGO_URI'], serverSelectionTimeoutMS=3000)
database = client.camp_api
people = database.people
data = json.loads(Path('input.json').read_text(encoding='utf-8'))
if not database.metadata.find_one({'_id': 'initialized'}):
    for value in data['initial']:
        people.insert_one(dict(value, created_at=datetime.now(timezone.utc).isoformat()))
    database.metadata.insert_one({'_id': 'initialized'})
def serialize(document):
    return {'id': str(document['_id']), 'name': document['name'], 'age': document['age'],
            'skills': document['skills'], 'created_at': document['created_at']}
def valid(body):
    return (isinstance(body, dict) and set(body) == {'name', 'age', 'skills'}
            and isinstance(body['name'], str) and bool(body['name'].strip())
            and type(body['age']) is int and 0 <= body['age'] <= 120
            and isinstance(body['skills'], list)
            and all(isinstance(skill, str) and bool(skill.strip()) for skill in body['skills']))
def lookup(identifier):
    if not ObjectId.is_valid(identifier):
        return None, ({'error': '编号格式无效'}, 400)
    document = people.find_one({'_id': ObjectId(identifier)})
    return (document, None) if document else (None, ({'error': '资源不存在'}, 404))
@app.get('/health')
def health():
    client.admin.command('ping')
    return {'ok': True}
@app.route('/api/v1/people', methods=['GET', 'POST'])
def collection():
    if request.method == 'GET':
        return jsonify([serialize(item) for item in people.find({}).sort('name', 1)])
    body = request.get_json(silent=True)
    if not valid(body):
        return {'error': '需要合法name、age、skills'}, 400
    document = dict(body, created_at=datetime.now(timezone.utc).isoformat())
    people.insert_one(document)
    return serialize(document), 201, {'Location': url_for('single', identifier=str(document['_id']))}
@app.route('/api/v1/people/<identifier>', methods=['GET', 'PUT', 'DELETE'])
def single(identifier):
    document, error = lookup(identifier)
    if error:
        return error
    if request.method == 'GET' or request.method == 'HEAD':
        return serialize(document)
    if request.method == 'DELETE':
        people.delete_one({'_id': document['_id']})
        return '', 204
    body = request.get_json(silent=True)
    if not valid(body):
        return {'error': '需要合法name、age、skills'}, 400
    people.update_one({'_id': document['_id']}, {'$set': body})
    return serialize(people.find_one({'_id': document['_id']}))
'''

CLIENT = '''import json, os
from pathlib import Path
import requests
root = os.environ.get('API_URL', 'http://127.0.0.1:8000')
data = json.loads(Path('input.json').read_text(encoding='utf-8'))
url = root + '/api/v1/people'
created = requests.post(url, json=data['person'], timeout=3)
created.raise_for_status()
target = root + created.headers['Location']
read = requests.get(target, timeout=3)
updated = requests.put(target, json=data['update'], timeout=3)
deleted = requests.delete(target, timeout=3)
missing = requests.get(target, timeout=3)
report = {'statuses': [created.status_code, read.status_code, updated.status_code,
                       deleted.status_code, missing.status_code],
          'read_name': read.json()['name'], 'updated_name': updated.json()['name']}
Path('client-report.json').write_text(json.dumps(report, ensure_ascii=False))
print(json.dumps(report, ensure_ascii=False))
'''
TRACE_CLIENT = '''import json, runpy, sys
from pathlib import Path
from requests.sessions import Session
original = Session.request
calls = []
def observe(self, method, url, **kwargs):
    response = original(self, method, url, **kwargs)
    calls.append({'method': method.upper(), 'status': response.status_code,
                  'body': kwargs.get('json'), 'url': url})
    return response
Session.request = observe
try:
    runpy.run_path(sys.argv[1], run_name='__main__')
finally:
    Path(sys.argv[2]).write_text(json.dumps(calls, ensure_ascii=False))
'''
FILES = {'app.py': APP, 'serve.py': SERVE, 'client.py': CLIENT,
         'requirements.txt': 'Flask==3.1.3\nwaitress==3.0.2\npymongo==4.20.2\nrequests==2.32.5\n'}
