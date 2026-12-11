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
INGEST_LESSON = project('capstone_manifest', '结营扩展：独立清单管道', 'd30.independent_capstone',
    '独立创建ingest.py。读取input.json中的CSV：station/item去两端空白，quantity必须为正整数，错误行计入rejected；按站点和物资合并数量并排序。写clean.csv与report.json（records/rejected/total）。',
    '原教材第30天是学习结语、继续练习与反馈邀请，没有新增技术题。以下是课程另加的综合验收。新需求是补给调度：先写输入、输出和错误口径，再选择csv、字典和文件工具。CSV可能带引号与逗号，不能用split(",")代替解析；同物资重复到货要累加。这里仅给需求，不提供完成业务的脚手架，参考前面课程自主设计函数和模块。',
    "# 独立项目的接口草图，数据与任务不同\n# 输入：station,item,quantity\n#       hill,map,6\n# 输出记录：{'station':'hill','item':'map','quantity':6}\n# 先验证，再合并，最后导出。",
    ['先用csv.DictReader读取，不要把带引号的站点拆坏。', '为(站点,物资)建立组合键；每条无效行只增加一次rejected。', 'report.json和clean.csv须由程序生成；先验证两者数量一致再检查四组新数据。'],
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
DEBUG = project('capstone_failure_repair', '结营扩展：定位状态破坏', 'd30.independent_capstone',
    '修复reservations.py的reserve(stock,name,quantity)：正整数且存在并足量时扣减并返回True，其余返回False且不改变stock，拒绝bool。写debug.md说明原错误原因、修复规则和回归案例。',
    '综合交付不仅要求正常路径，还要能解释失败。当前函数先修改再判断，可能抛KeyError、产生负库存，甚至让负数“预约”增加库存。先用最小输入复现，确定不变量：失败请求不得改变库存。把输入校验放在变更之前，测试不存在、零、负数、bool和超量，最后验证正常请求仍正确。debug.md记录本次真实故障，避免空泛写“已修复”。',
    "# 一个相邻问题：转账前检查余额\nif amount <= 0 or balance < amount:\n    return False\nbalance -= amount\nreturn True",
    ['先观察种子在不存在物资时的KeyError和超量后的负库存。', '把所有失败条件放在扣减前；type(quantity) is int区分bool。', 'debug.md包含“原因”“修复”“回归”，并列出至少一次失败前后库存对照。'],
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

DELIVERY = project('capstone_independent_delivery', '结营扩展：补给服务独立交付', 'd30.independent_capstone',
    '自主交付app.py/serve.py及清洗模块、README：首次把CSV合并记录导入dispatch.stock，重启不重复导入。GET /api/v1/stock返回排序库存，GET /api/v1/summary返回total/kinds/rejected。POST /api/v1/reservations按station/item/quantity预约，201成功、400非法、409不足，成功扣库存并写dispatch.reservations；真实重启后保持。',
    '这是新增综合项目，不冒称原书结语的练习。把文件清洗、接口契约、数据库与生产运行整合为可复查交付。先列验收条件，自己分模块，再启动真实进程联调。库存检查与扣减应放进同一个数据库条件更新，避免先查再减的竞争；本课独立Mongo用于单机学习，跨集合回执一致性在README说明限制。导出目录guides/capstone提供完整独立运行方式，你的交付仍须经过新数据验收。',
    "# 不同业务的原子更新示意\nbookings.find_one_and_update(\n    {'room':'A','free':{'$gte':1}},\n    {'$inc':{'free':-1}})\n# README写明依赖、环境变量、启动、验收及限制。",
    ['先完成清洗模块与首次导入标记，再接GET和POST；不要在每次启动重置库存。', '用find_one_and_update组合quantity >= 请求量与$inc负数；None意味着不足。', 'README覆盖MONGO_URI、PORT、依赖、启动与错误码；serve.py写service.pid，最后检查重启后同库数据。'],
    CASES, FILES, SERVICE_VALIDATOR, delivery_expected,
    "[expected_report['records'] if not success else [dict(row, quantity=row['quantity']+payload['quantity']) if row['station']==payload['station'] and row['item']==payload['item'] else row for row in expected_rows], 201 if success else 409,400,409,expected_rows,{'total':sum(r['quantity'] for r in expected_rows),'kinds':len(expected_rows),'rejected':rejected},expected_rows,int(success),True]",
    mongo=True)

GROUPS = [group('complete_capstone', '结营综合验收扩展', [INGEST_LESSON, DEBUG, DELIVERY], 'rest_client_delivery')]
