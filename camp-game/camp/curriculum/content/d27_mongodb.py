"""Day27：真实 MongoDB 文档、查询与修改生命周期。"""
from .d26_support import project, group

CASES = [('混合物资', {'rows': [{'name': '绳', 'kind': 'tool', 'qty': 5}, {'name': '灯', 'kind': 'tool', 'qty': 9}, {'name': '米', 'kind': 'food', 'qty': 2}], 'kind': 'tool', 'minimum': 3, 'limit': 1, 'new_qty': 12}),
         ('无匹配', {'rows': [{'name': '水', 'kind': 'food', 'qty': 1}, {'name': '锅', 'kind': 'tool', 'qty': 2}], 'kind': 'medical', 'minimum': 8, 'limit': 2, 'new_qty': 0}),
         ('同量排序', {'rows': [{'name': 'A', 'kind': 'tool', 'qty': 4}, {'name': 'B', 'kind': 'tool', 'qty': 4}, {'name': 'C', 'kind': 'tool', 'qty': 7}], 'kind': 'tool', 'minimum': 3, 'limit': 3, 'new_qty': 8}),
         ('零值边界', {'rows': [{'name': 'D', 'kind': 'food', 'qty': 0}, {'name': 'E', 'kind': 'food', 'qty': 10}, {'name': 'F', 'kind': 'tool', 'qty': 6}], 'kind': 'food', 'minimum': 0, 'limit': 2, 'new_qty': 15})]
TRACE = '''import json, runpy, sys
from pathlib import Path
calls = set()
def observe(frame, event, argument):
    if event == 'call' and frame.f_globals.get('__name__', '').startswith('pymongo'):
        calls.add(frame.f_code.co_name)
sys.setprofile(observe)
try:
    runpy.run_path(sys.argv[1], run_name='__main__')
finally:
    sys.setprofile(None)
    Path(sys.argv[2]).write_text(json.dumps(sorted(calls)))
'''
START = '''import json, os
from pathlib import Path
from bson import ObjectId
from pymongo import MongoClient
from pymongo.errors import PyMongoError
data = json.loads(Path('input.json').read_text(encoding='utf-8'))
client = MongoClient(os.environ['MONGO_URI'], serverSelectionTimeoutMS=3000)
database = client.camp_lessons
collection = database.supplies
'''
BASE_VALIDATOR = '''import json, os, subprocess, tempfile
from pathlib import Path
from bson import ObjectId
from pymongo import MongoClient
client = MongoClient(mongo_uri, serverSelectionTimeoutMS=3000)
database = client.camp_lessons
collection = database.supplies
collection.delete_many({})
database.temporary.drop()
handle, observed_calls = tempfile.mkstemp(prefix='camp-mongo-',suffix='.json')
os.close(handle)
''' + "observed = subprocess.run(['python','-c'," + repr(TRACE) + ''','main.py',observed_calls],
                          cwd=workspace,text=True,capture_output=True,timeout=8)
if observed.returncode:
    raise AssertionError('数据库程序退出非零：'+observed.stderr[-1800:])
report = json.loads((workspace / 'report.json').read_text())
calls = set(json.loads(Path(observed_calls).read_text()))
'''
SEED = {'main.py': "import json\nfrom pathlib import Path\nPath('report.json').write_text(json.dumps({}))\n"}
COMMAND = 'python main.py'
FIXTURES = {}

INSERT = START + '''
client.admin.command('ping')
first = collection.insert_one(dict(data['rows'][0]))
others = collection.insert_many([dict(row) for row in data['rows'][1:]])
identifiers = [str(first.inserted_id)] + [str(value) for value in others.inserted_ids]
found = collection.find_one({'_id': ObjectId(identifiers[0])})
missing = collection.find_one({'name': '不存在的物资'})
projected = list(collection.find({}, {'_id': 0, 'name': 1}))
excluded = list(collection.find({}, {'_id': 0, 'kind': 0}))
bad_uri = False
try:
    MongoClient('mongodb://127.0.0.1:1', serverSelectionTimeoutMS=100).admin.command('ping')
except PyMongoError:
    bad_uri = True
report = {'ids': identifiers, 'found': found['name'], 'missing': missing,
          'projected': projected, 'excluded': excluded,
          'database_exists': 'camp_lessons' in client.list_database_names(), 'bad_uri': bad_uri}
client.close()
Path('report.json').write_text(json.dumps(report, ensure_ascii=False))
'''
INSERT_VALIDATOR = BASE_VALIDATOR + '''
documents = list(collection.find({}, {'_id': 0}))
identifiers = report['ids']
actual = [documents, len(set(identifiers)) == len(input_data['rows']),
          all(collection.find_one({'_id': ObjectId(value)}) is not None for value in identifiers),
          report['found'], report['missing'], report['projected'], report['excluded'],
          report['database_exists'], report['bad_uri'],
          {'command','list_database_names','insert_one','insert_many','find_one','find'} <= calls]
client.close()
'''

def insert_expected(data):
    """独立推导插入与投影结果。"""
    return [data['rows'], True, True, data['rows'][0]['name'], None,
            [{'name': row['name']} for row in data['rows']],
            [{'name': row['name'], 'qty': row['qty']} for row in data['rows']], True, True, True]

CONNECT = project('mongo_connect_documents', '连接、插入与文档读取',
    'd27.document_model_connect d27.mongo_insert d27.mongo_find_projection',
    'main.py连接MONGO_URI，ping并选camp_lessons.supplies。第一条用insert_one，其余用insert_many；ObjectId按_id查首条、查询缺失、包含/排除投影；写report.json并诊断无效URI。数据库必须真实存储全部rows。',
    'MongoDB的数据库包含集合，集合包含文档；可类比SQL数据库/表/行，但文档字段可不同，_id是唯一标识。MongoClient惰性连接，admin.command("ping")能及时暴露URI或服务错误。insert_one/insert_many分别返回inserted_id/inserted_ids；把ObjectId转字符串才可JSON编码，查询时再转回来。find_one无匹配为None；find返回游标。包含投影与排除投影不能混用，_id是例外。校验器使用新的客户端读取，验证数据不依赖原连接。',
    "client = MongoClient(os.environ['MONGO_URI'], serverSelectionTimeoutMS=3000)\nclient.admin.command('ping')\nresult = client.demo.books.insert_one({'name': '山野手册'})\nbook = client.demo.books.find_one({'_id': result.inserted_id}, {'_id': 0, 'name': 1})",
    ['从环境读取URI；report的ids存字符串，查询_id时使用ObjectId。', 'report字段：ids、found首条名称、missing、projected仅name、excluded仅name/qty、database_exists、bad_uri。', '真实调用list_database_names；测试127.0.0.1:1时设置100ms并捕获PyMongoError，报告bad_uri=True。'],
    CASES, {'main.py': INSERT}, INSERT_VALIDATOR, insert_expected,
    "[input_data['rows'], True, True, input_data['rows'][0]['name'], None, [{'name': row['name']} for row in input_data['rows']], [{'name': row['name'], 'qty': row['qty']} for row in input_data['rows']], True, True, True]",
    seed=SEED, commands=COMMAND, mongo=True, fixtures=FIXTURES)

QUERY = START + '''
collection.insert_many([dict(row) for row in data['rows']])
query = {'kind': data['kind'], 'qty': {'$gt': data['minimum']}}
ascending = list(collection.find(query, {'_id': 0}).sort([('qty', 1), ('name', 1)]).limit(data['limit']))
descending = list(collection.find(query, {'_id': 0}).sort([('qty', -1), ('name', 1)]).limit(data['limit']))
matched = collection.update_one({'name': data['rows'][0]['name']}, {'$set': {'qty': data['new_qty']}})
missing = collection.update_one({'name': '不存在的物资'}, {'$set': {'qty': 99}})
Path('report.json').write_text(json.dumps({'ascending': ascending, 'descending': descending,
    'matched': matched.matched_count, 'modified': matched.modified_count, 'missing': missing.matched_count}, ensure_ascii=False))
client.close()
'''
QUERY_VALIDATOR = BASE_VALIDATOR + '''
actual = [report['ascending'], report['descending'], report['matched'], report['modified'], report['missing'],
          list(collection.find({}, {'_id': 0})), {'find','sort','limit','update_one'} <= calls]
client.close()
'''

def query_expected(data):
    """用Python独立筛选，避免用数据库查询结果充当预期。"""
    matched = [row for row in data['rows'] if row['kind'] == data['kind'] and row['qty'] > data['minimum']]
    final = [dict(row) for row in data['rows']]
    final[0]['qty'] = data['new_qty']
    return [sorted(matched, key=lambda row: (row['qty'], row['name']))[:data['limit']],
            sorted(matched, key=lambda row: (-row['qty'], row['name']))[:data['limit']],
            1, int(data['rows'][0]['qty'] != data['new_qty']), 0, final, True]

FILTER = project('mongo_filter_update', '筛选、排序与指定更新',
    'd27.mongo_query_sort_limit d27.mongo_update',
    '插入rows；查询kind相等且qty>minimum的文档，按qty升/降序，名称升序处理相同数量，再limit。更新首条名称的qty为new_qty；另更新不存在名称。report.json记录ascending/descending/matched/modified/missing。',
    '查询字典的多个键表示同时满足；$gt表示严格大于。find得到游标后sort指定方向1/-1，limit控制条数；数量相同时用name作为第二排序键保证稳定输出。update_one只改首个匹配文档，$set只替换指定字段，避免覆盖整个文档。matched_count与modified_count不同：相同值仍匹配却可能没有修改。不匹配应为0，不能偷偷插入。校验器重新连接检查其他字段及文档保持原样。',
    "query = {'kind': 'book', 'qty': {'$gt': 2}}\nitems = collection.find(query, {'_id': 0}).sort('qty', -1).limit(2)\nresult = collection.update_one({'name': '地图'}, {'$set': {'qty': 6}})",
    ['先记录更新前的两种排序结果，再更新首条。', '投影排除_id，组合sort使用[("qty",1),("name",1)]。', 'report写真实matched_count/modified_count；缺失更新不得使用upsert。'],
    CASES, {'main.py': QUERY}, QUERY_VALIDATOR, query_expected,
    "[sorted([r for r in input_data['rows'] if r['kind']==input_data['kind'] and r['qty']>input_data['minimum']], key=lambda r:(r['qty'],r['name']))[:input_data['limit']], sorted([r for r in input_data['rows'] if r['kind']==input_data['kind'] and r['qty']>input_data['minimum']], key=lambda r:(-r['qty'],r['name']))[:input_data['limit']], 1, int(input_data['rows'][0]['qty'] != input_data['new_qty']), 0, [dict(r, qty=input_data['new_qty']) if i==0 else r for i,r in enumerate(input_data['rows'])], True]",
    seed=SEED, commands=COMMAND, mongo=True, fixtures=FIXTURES)

DELETE = START + '''
collection.insert_many([dict(row) for row in data['rows']])
one = collection.delete_one({'name': data['rows'][0]['name']})
many = collection.delete_many({'qty': {'$gt': data['minimum']}})
temporary = database.temporary
temporary.insert_one({'purpose': '仅限本实验临时集合'})
temporary.drop()
Path('report.json').write_text(json.dumps({'one': one.deleted_count, 'many': many.deleted_count,
    'temporary_exists': 'temporary' in database.list_collection_names()}))
client.close()
'''
DELETE_VALIDATOR = BASE_VALIDATOR + '''
actual = [report['one'], report['many'], report['temporary_exists'],
          list(collection.find({}, {'_id': 0})), 'temporary' in database.list_collection_names(),
          {'delete_one','delete_many','drop'} <= calls]
client.close()
'''
REMOVE = project('mongo_delete_scope', '删除范围与临时集合清理', 'd27.mongo_delete_drop',
    '先插入rows，delete_one删除首条名称，再delete_many删除剩余qty>minimum的记录；创建专属temporary集合后drop。report写one、many删除数量和temporary_exists；其余supplies文档必须保留。',
    'delete_one只删除一个匹配文档，delete_many删除全部匹配文档；空查询会覆盖全部范围，因此先明确查询条件。drop移除整个集合及索引，与清空文档不同。本课只允许清理隔离数据库的temporary集合。通过deleted_count观察实际影响，数据库直读能发现误删非目标记录，也能区分“报告已删”与真实删除。',
    "result = collection.delete_one({'name': '过期地图'})\nprint(result.deleted_count)\ndatabase.temporary.drop()  # 专属临时集合",
    ['删除顺序影响many数量：先删除首条，再统计剩余符合条件的文档。', 'drop只针对temporary；不要drop supplies或数据库。', '写report后关闭连接，校验器会重新查询剩余记录和集合名称。'],
    CASES, {'main.py': DELETE}, DELETE_VALIDATOR,
    lambda d: [1, sum(r['qty'] > d['minimum'] for r in d['rows'][1:]), False, [r for r in d['rows'][1:] if r['qty'] <= d['minimum']], False, True],
    "[1, sum(r['qty'] > input_data['minimum'] for r in input_data['rows'][1:]), False, [r for r in input_data['rows'][1:] if r['qty'] <= input_data['minimum']], False, True]",
    seed=SEED, commands=COMMAND, mongo=True, fixtures=FIXTURES)

GROUPS = [group('complete_mongodb', '真实文档数据库', [CONNECT, FILTER, REMOVE], 'flask_production_delivery')]
