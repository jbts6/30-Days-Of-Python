"""原书Day30只有结语；以下三关是明确标记的综合验收扩展。"""
import csv
import io
from .d26_support import HTTP, RESTART, project, group
from .d30_app import INGEST, FILES

CASES = [('合并重复物资', {'csv':'station,item,quantity\nnorth,rope,5\n north ,rope,3\nsouth,lamp,2\nnorth,water,-1\n', 'station':'north','item':'rope','quantity':2}),
         ('拒绝坏行与用尽', {'csv':'station,item,quantity\nwest,kit,4\nwest,kit,no\n,kit,2\nwest,kit,0\n', 'station':'west','item':'kit','quantity':4}),
         ('引号与不同站点', {'csv':'station,item,quantity\n"lake,side",cord,3\n"lake,side",cord,2\nridge,mat,8\n', 'station':'lake,side','item':'cord','quantity':1}),
         ('不足与小数拒绝', {'csv':'station,item,quantity\nedge,flask,1\nedge,flask,2.5\nedge,,6\n', 'station':'edge','item':'flask','quantity':2})]

def clean_expected(data):
    """独立解析输入，推导合并后的库存与拒绝行数。"""
    accepted, rejected = [], 0
    for row in csv.DictReader(io.StringIO(data['csv'])):
        try:
            number = int(row['quantity'])
        except ValueError:
            rejected += 1
            continue
        if not row['station'].strip() or not row['item'].strip() or number <= 0:
            rejected += 1
            continue
        accepted.append((row['station'].strip(), row['item'].strip(), number))
    keys = sorted({(station, item) for station, item, number in accepted})
    rows = [{'station':station,'item':item,'quantity':sum(n for s,i,n in accepted if (s,i)==(station,item))}
            for station,item in keys]
    return {'records':rows,'rejected':rejected,'total':sum(row['quantity'] for row in rows)}

CALCULATE = '''
import csv, io
accepted, rejected = [], 0
for row in csv.DictReader(io.StringIO(input_data['csv'])):
    try:
        number = int(row['quantity'])
    except ValueError:
        rejected += 1
        continue
    station, item = row['station'].strip(), row['item'].strip()
    if not station or not item or number <= 0:
        rejected += 1
        continue
    accepted.append((station,item,number))
keys = sorted({(s,i) for s,i,n in accepted})
expected_rows = [{'station':s,'item':i,'quantity':sum(n for a,b,n in accepted if (a,b)==(s,i))} for s,i in keys]
expected_report = {'records':expected_rows,'rejected':rejected,'total':sum(row['quantity'] for row in expected_rows)}
'''
INGEST_VALIDATOR = 'import json\n' + CALCULATE + '''
report = json.loads((workspace / 'report.json').read_text())
with (workspace / 'clean.csv').open(encoding='utf-8',newline='') as stream:
    records = list(csv.DictReader(stream))
for row in records:
    row['quantity'] = int(row['quantity'])
actual = [report, records]
'''
INGEST_LESSON = project('capstone_manifest', '整理最后一批补给', 'd30.independent_capstone',
    '独立创建ingest.py。读取input.json中的CSV：station/item去两端空白，quantity必须为正整数，错误行计入rejected；按站点和物资合并数量并排序。写clean.csv与report.json（records/rejected/total）。',
    "csv 模块能识别被引号包住的逗号。DictReader 用表头把每一行映射成字典，普通单元格仍是字符串。多个不可变字段可以组成元组，作为字典的复合键。数值转换失败会引发 ValueError，转换成功后仍要判断取值范围。",
    "CSV 字段、复合键与错误记录",
    ["先看一行能否被接受，再决定它应该归到哪一组。", "站点或物品只有一项相同时，能不能合并？", "核对错误记录的行号，以及清洗后名称相同的记录。"],
    CASES, {'ingest.py': INGEST}, INGEST_VALIDATOR,
    lambda d: [clean_expected(d), clean_expected(d)['records']], '[expected_report, expected_rows]',
    seed={'ingest.py':'# 根据输入和输出契约自主完成清洗、合并和导出。\nprint("等待实现")\n'}, commands='python ingest.py')

BUGGY = '''def reserve(stock, name, quantity):
    stock[name] -= quantity
    return True
'''
FIXED = '''def reserve(stock, name, quantity):
    """成功才扣减；非法请求或库存不足保持原状态。"""
    if type(quantity) is not int or quantity <= 0 or name not in stock or stock[name] < quantity:
        return False
    stock[name] -= quantity
    return True
'''
DEBUG_VALIDATOR = CALCULATE + '''
import json, subprocess
driver = "import json; from reservations import reserve; "
driver += "s={'item':" + str(input_data['quantity']) + "}; out=[]; "
driver += "out.append(reserve(s,'item',1)); out.append(reserve(s,'item',999)); "
driver += "out.append(reserve(s,'absent',1)); out.append(reserve(s,'item',0)); "
driver += "out.append(reserve(s,'item',-2)); out.append(reserve(s,'item',True)); print(json.dumps([out,s]))"
result = subprocess.run(['python','-c',driver],cwd=workspace,text=True,capture_output=True,timeout=3)
if result.returncode:
    raise AssertionError('故障修复程序退出非零：'+result.stderr[-1500:])
note = (workspace / 'debug.md').read_text(encoding='utf-8')
actual = [json.loads(result.stdout), all(word in note for word in ['原因','修复','回归']), len(note) >= 80]
'''
DEBUG = project('capstone_failure_repair', '查明库存为什么少了', 'd30.independent_capstone',
    '修复reservations.py的reserve(stock,name,quantity)：正整数且存在并足量时扣减并返回True，其余返回False且不改变stock，拒绝bool。写debug.md说明原错误原因、修复规则和回归案例。',
    "函数接收可变字典时，写入会影响调用方的对象。访问缺失的键可能引发 KeyError。bool 是 int 的子类，检查是否属于整数家族和检查精确类型的含义不同。一次失败的调用也需要核对对象在调用前后的状态。",
    "参数校验、布尔值与状态修改",
    ["找出原函数中第一处改变库存的动作。", "列出应当拒绝的请求，尤其留意布尔值与整数的关系。", "每一次失败都要比较调用前后的库存，回归记录也要说明原因。"],
    CASES, {'reservations.py':FIXED, 'debug.md':'# 原因\n原函数无条件扣减，缺少键会抛KeyError，超量出现负库存，负数反而增加库存。\n# 修复\n检查整数类型、正数、物资存在和余量充足后才修改，失败返回False。\n# 回归\n库存3预约1后为2；预约999失败仍为2；缺失、0、负数、True都失败且状态保持。\n'},
    DEBUG_VALIDATOR, lambda d: [[[True,False,False,False,False,False],{'item':d['quantity']-1}],True,True],
    "[[[True,False,False,False,False,False],{'item':input_data['quantity']-1}],True,True]",
    seed={'reservations.py':BUGGY,'debug.md':'# 记录故障原因、修复与回归证据\n'}, commands='python -m py_compile reservations.py')

SERVICE_VALIDATOR = HTTP + CALCULATE + '''
from pymongo import MongoClient
client = MongoClient(mongo_uri, serverSelectionTimeoutMS=3000)
database = client.dispatch
before = requests.get(root + '/api/v1/stock',timeout=2)
payload = {key:input_data[key] for key in ['station','item','quantity']}
created = requests.post(root + '/api/v1/reservations',json=payload,timeout=2)
invalid = requests.post(root + '/api/v1/reservations',json=dict(payload,quantity=0),timeout=2)
excess = requests.post(root + '/api/v1/reservations',json=dict(payload,quantity=999),timeout=2)
actual = [before.json(), created.status_code, invalid.status_code, excess.status_code]
matching = next(row for row in expected_rows if row['station']==payload['station'] and row['item']==payload['item'])
success = matching['quantity'] >= payload['quantity']
if success:
    matching['quantity'] -= payload['quantity']
''' + RESTART + '''
after = requests.get(root + '/api/v1/stock',timeout=2)
summary = requests.get(root + '/api/v1/summary',timeout=2)
stored = list(database.stock.find({}, {'_id':0}).sort([('station',1),('item',1)]))
actual += [after.json(), summary.json(), stored, database.reservations.count_documents({}),
           len((workspace / 'README.md').read_text(encoding='utf-8')) >= 120]
client.close()
'''

def delivery_expected(data):
    """推导预约后的库存，失败请求不得扣减。"""
    report = clean_expected(data)
    before = [dict(row) for row in report['records']]
    matching = next(row for row in report['records'] if row['station'] == data['station'] and row['item'] == data['item'])
    success = matching['quantity'] >= data['quantity']
    if success:
        matching['quantity'] -= data['quantity']
    summary = {'total':sum(row['quantity'] for row in report['records']), 'kinds':len(report['records']), 'rejected':report['rejected']}
    return [before,201 if success else 409,400,409,report['records'],summary,report['records'],int(success),True]

DELIVERY = project('capstone_independent_delivery', '让早班接着用这本账', 'd30.independent_capstone',
    '写好 app.py、serve.py、清洗模块和 README。首次把CSV合并记录导入dispatch.stock，重启不重复导入。GET /api/v1/stock返回排序库存，GET /api/v1/summary返回total/kinds/rejected。POST /api/v1/reservations按station/item/quantity预约，201成功、400非法、409不足，成功扣库存并写dispatch.reservations；真实重启后保持。',
    "数据库连接的生命周期不同于应用进程。条件更新可以让数据库一次完成匹配和单文档修改，受影响的记录数能表明条件是否成立。单文档原子性并不覆盖其他集合中的回执。重复执行同一初始化操作时，应考虑已有数据的标识和唯一性。",
    "条件更新、持久化与重复启动",
    ["区分初始化导入和每次请求都要执行的工作。", "两个请求同时读取相同余量，怎样让库存条件与修改一起生效？", "用重启和库存不足两种情况验证账本，再核对交接说明是否可操作。"],
    CASES, FILES, SERVICE_VALIDATOR, delivery_expected,
    "[expected_report['records'] if not success else [dict(row, quantity=row['quantity']+payload['quantity']) if row['station']==payload['station'] and row['item']==payload['item'] else row for row in expected_rows], 201 if success else 409,400,409,expected_rows,{'total':sum(r['quantity'] for r in expected_rows),'kinds':len(expected_rows),'rejected':rejected},expected_rows,int(success),True]",
    mongo=True)

GROUPS = [group('complete_capstone', '结营综合验收扩展', [INGEST_LESSON, DEBUG, DELIVERY], 'rest_client_delivery')]
