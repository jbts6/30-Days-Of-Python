"""Day29：真实客户端与Mongo持久化REST接口。"""
from .d26_support import HTTP, RESTART, project, group
from .d29_app import FILES, TRACE_CLIENT

CASES = [('空集合', {'initial': [], 'person': {'name':'阿岚','age':22,'skills':['Python']}, 'update':{'name':'阿岚二号','age':23,'skills':['Python','Flask']}}),
         ('已有成员', {'initial': [{'name':'志愿者','age':40,'skills':['急救']}], 'person':{'name':'小林','age':0,'skills':[]}, 'update':{'name':'林','age':1,'skills':['走路']}}),
         ('年龄边界', {'initial':[{'name':'乙','age':19,'skills':[]},{'name':'甲','age':20,'skills':['营地']}], 'person':{'name':'长者','age':120,'skills':['故事']}, 'update':{'name':'长者','age':119,'skills':[]}}),
         ('多字节内容', {'initial': [{'name':'A','age':30,'skills':['R']}], 'person':{'name':'<新伙伴>','age':18,'skills':['数据','徒步']}, 'update':{'name':'伙伴🌲','age':19,'skills':['数据库']}})]
DATABASE = '''
from bson import ObjectId
from datetime import datetime
from pymongo import MongoClient
dbclient = MongoClient(mongo_uri, serverSelectionTimeoutMS=3000)
people = dbclient.camp_api.people
url = root + '/api/v1/people'
def fields(item):
    return {key: item[key] for key in ['name','age','skills']}
def error_ok(response, status):
    return response.status_code == status and isinstance(response.json().get('error'), str)
'''
READ_VALIDATOR = HTTP + DATABASE + '''
before = requests.get(url, timeout=2)
initial = [fields(item) for item in before.json()]
inserted = people.insert_one(dict(input_data['person'], created_at='2026-12-09T00:00:00+00:00'))
target = url + '/' + str(inserted.inserted_id)
single = requests.get(target, timeout=2)
people.update_one({'_id': inserted.inserted_id}, {'$set': {'name': input_data['update']['name']}})
updated = requests.get(target, timeout=2)
actual = [before.status_code, before.headers['Content-Type'].startswith('application/json'), initial,
          single.status_code, fields(single.json()), single.json()['id'] == str(inserted.inserted_id),
          single.json()['created_at'], updated.json()['name'],
          len(requests.get(url, timeout=2).json()),
          error_ok(requests.get(url + '/invalid', timeout=2), 400),
          error_ok(requests.get(url + '/000000000000000000000000', timeout=2), 404)]
dbclient.close()
'''
READ = project('rest_mongo_reads', '集合与单资源读取', 'd29.api_collection_get d29.api_single_get',
    '连接camp_api.people，首次启动把initial写入Mongo并用metadata中的initialized标记避免重启重复导入。GET /api/v1/people按name排序返回数组；GET /<id>返回id/name/age/skills/created_at，非法id400、未知id404 JSON错误。',
    'Flask负责HTTP，PyMongo负责持久文档，JSON序列化把二者连接。BSON ObjectId不能直接交给JSON：输出时转字符串，查询前验证并转回ObjectId。集合接口空集合仍返回[]和200；单资源区分格式错误400与找不到404。created_at用带时区ISO时间文本。初始化数据只做一次，后续每次GET必须查询数据库；校验器会绕过HTTP修改Mongo，确认接口实时读取而非启动时缓存。',
    "@app.get('/api/v1/books/<identifier>')\ndef book(identifier):\n    if not ObjectId.is_valid(identifier):\n        return {'error': '编号无效'}, 400\n    document = books.find_one({'_id': ObjectId(identifier)})",
    ['数据库camp_api，集合people；initial输入不带_id，由Mongo生成。', '序列化只返回id、name、age、skills、created_at；列表按name升序。', '用ObjectId.is_valid先判断，404与400都含error字符串；不要把GET结果保存在全局数组。'],
    CASES, FILES, READ_VALIDATOR,
    lambda d: [200,True,sorted(d['initial'],key=lambda x:x['name']),200,d['person'],True,'2026-12-09T00:00:00+00:00',d['update']['name'],len(d['initial'])+1,True,True],
    "[200,True,sorted(input_data['initial'],key=lambda x:x['name']),200,input_data['person'],True,'2026-12-09T00:00:00+00:00',input_data['update']['name'],len(input_data['initial'])+1,True,True]", mongo=True)

WRITE_VALIDATOR = HTTP + DATABASE + '''
count_before = people.count_documents({})
bad_values = [{}, {'name': ' ', 'age': 1, 'skills': []}, {'name':'X','age':True,'skills':[]},
              {'name':'X','age':121,'skills':[]}, {'name':'X','age':1,'skills':'Python'},
              {'name':'X','age':1,'skills':[7]}, {'name':'X','age':-1,'skills':[]}]
bad = [error_ok(requests.post(url, json=value, timeout=2),400) for value in bad_values]
malformed = requests.post(url, data='{broken', headers={'Content-Type':'application/json'}, timeout=2)
clean = people.count_documents({}) == count_before
created = requests.post(url, json=input_data['person'], timeout=2)
item = created.json()
target = root + created.headers['Location']
stamp = datetime.fromisoformat(item['created_at'])
stored = people.find_one({'_id':ObjectId(item['id'])})
updated = requests.put(target, json=input_data['update'], timeout=2)
repeated = requests.put(target, json=input_data['update'], timeout=2)
invalid_put = requests.put(target, json={'name':'错误'}, timeout=2)
after = people.find_one({'_id':ObjectId(item['id'])})
unknown_put = requests.put(url + '/000000000000000000000000', json=input_data['update'], timeout=2)
actual = [bad, error_ok(malformed,400), clean, created.status_code, fields(stored),
          stamp.tzinfo is not None, updated.status_code, repeated.status_code, fields(after),
          error_ok(invalid_put,400), error_ok(unknown_put,404), people.count_documents({}),
          after['created_at'] == stored['created_at']]
''' + RESTART + '''
actual += [fields(requests.get(target, timeout=2).json()), people.count_documents({})]
dbclient.close()
'''
WRITE = project('rest_validated_writes', '校验、创建与持久更新',
    'd29.api_post d29.api_put d29.api_validation_persistence',
    'POST只接受JSON的name/age/skills三个字段，name非空，age为0–120整数且拒绝bool，skills为非空字符串组成的列表（允许空列表）。创建201含Location和created_at；PUT完整替换三字段但保留id/created_at。非法JSON/字段400、未知id404，不写脏记录；重启仍保留。',
    '请求正文不可信，先解析再逐项验证，成功后才写数据库。Python的bool是int子类，年龄校验用type(age) is int。PUT在本接口约定完整替换业务字段，必须再次提供全部三字段，重复相同PUT不新增记录。created_at只在创建时生成。数据库写入已提交后才能回应成功；实际重启服务并GET是持久化证明，单靠字典或“已保存”字符串不能满足。此可靠性部分补足原书示例，属于实现完整性扩展。',
    "body = request.get_json(silent=True)\nif not isinstance(body, dict):\n    return {'error': '需要JSON对象'}, 400\nif type(body.get('age')) is not int:\n    return {'error': '年龄需要整数'}, 400",
    ['先完成valid函数，拒绝缺字段、错类型、空name、非法年龄和列表中的非字符串。', 'POST使用insert_one；PUT用update_one和$set，保留created_at。', '读取写入后的Mongo文档返回JSON；service.pid与serve.py支持校验器真实重启。'],
    CASES, FILES, WRITE_VALIDATOR,
    lambda d: [[True]*7,True,True,201,d['person'],True,200,200,d['update'],True,True,len(d['initial'])+1,True,d['update'],len(d['initial'])+1],
    "[[True]*7,True,True,201,input_data['person'],True,200,200,input_data['update'],True,True,len(input_data['initial'])+1,True,input_data['update'],len(input_data['initial'])+1]", mongo=True)

CLIENT_VALIDATOR = HTTP + DATABASE + '''
import tempfile
handle, client_trace = tempfile.mkstemp(prefix='camp-client-',suffix='.json')
os.close(handle)
''' + "result = subprocess.run(['python','-c'," + repr(TRACE_CLIENT) + ''','client.py',client_trace], cwd=workspace, text=True, capture_output=True, timeout=12)
if result.returncode:
    raise AssertionError('客户端退出非零：' + result.stderr[-2000:])
report = json.loads((workspace / 'client-report.json').read_text())
calls = json.loads(Path(client_trace).read_text())
actual = [report['statuses'], report['read_name'], report['updated_name'],
          [row['method'] for row in calls], [row['status'] for row in calls],
          [row['body'] for row in calls if row['method'] in ['POST','PUT']],
          [fields(row) for row in people.find({}).sort('name',1)]]
created = requests.post(url, json=input_data['person'], timeout=2)
target = root + created.headers['Location']
''' + RESTART + '''
retained = requests.get(target, timeout=2)
deleted = requests.delete(target, timeout=2)
missing = requests.get(target, timeout=2)
again = requests.delete(target, timeout=2)
actual += [retained.status_code, fields(retained.json()), deleted.status_code, len(deleted.content),
           error_ok(missing,404), error_ok(again,404), people.count_documents({})]
dbclient.close()
'''
CLIENT = project('rest_client_delivery', '真实客户端联调与删除',
    'd29.api_delete d29.api_client_integration d29.api_validation_persistence',
    '完善DELETE与独立client.py。客户端读取person/update，通过requests依次POST、GET、PUT、DELETE、GET，写client-report.json含statuses、read_name、updated_name。删除204无正文，再次GET/DELETE404；保留其他成员。另有真实重启验收。',
    '客户端与服务端是独立进程，通过HTTP联调才能发现路径、方法、头和JSON契约的分歧。客户端检查创建响应后使用Location访问资源，设置timeout避免无限等待。DELETE后数据库必须实际失去该_id，其他记录保持不变。课程的可信观察器记录真实requests调用，不接受自造步骤日志；数据库直读与服务重启同时检查资源生命周期和持久化。',
    "created = requests.post(base + '/api/v1/books', json={'title':'星空'}, timeout=3)\ncreated.raise_for_status()\nresource = base + created.headers['Location']\nremoved = requests.delete(resource, timeout=3)\nprint(removed.status_code)",
    ['client.py只发HTTP，不直接连接Mongo；从input.json取person和update。', '报告statuses依次为五次实际响应状态，read_name来自GET，updated_name来自PUT。', '删除接口先查存在性；成功返回空204，未知id返回404；不要清空整个集合。'],
    CASES, FILES, CLIENT_VALIDATOR,
    lambda d: [[201,200,200,204,404],d['person']['name'],d['update']['name'],['POST','GET','PUT','DELETE','GET'],[201,200,200,204,404],[d['person'],d['update']],sorted(d['initial'],key=lambda x:x['name']),200,d['person'],204,0,True,True,len(d['initial'])],
    "[[201,200,200,204,404],input_data['person']['name'],input_data['update']['name'],['POST','GET','PUT','DELETE','GET'],[201,200,200,204,404],[input_data['person'],input_data['update']],sorted(input_data['initial'],key=lambda x:x['name']),200,input_data['person'],204,0,True,True,len(input_data['initial'])]",
    mongo=True)

GROUPS = [group('complete_rest', '持久REST服务交付', [READ, WRITE, CLIENT], 'http_methods_lifecycle')]
