"""结营扩展的私有参考文件；同一份项目可导出独立运行。"""
from .d26_support import SERVE

INGEST = '''import csv, io, json
from pathlib import Path
def clean(source):
    totals, rejected = {}, 0
    for row in csv.DictReader(io.StringIO(source)):
        station, item = (row.get('station') or '').strip(), (row.get('item') or '').strip()
        try:
            quantity = int(row.get('quantity', ''))
        except (TypeError, ValueError):
            rejected += 1
            continue
        if not station or not item or quantity <= 0:
            rejected += 1
            continue
        key = (station, item)
        totals[key] = totals.get(key, 0) + quantity
    records = [{'station': station, 'item': item, 'quantity': quantity}
               for (station, item), quantity in sorted(totals.items())]
    return records, rejected
def export(source):
    records, rejected = clean(source)
    with open('clean.csv', 'w', newline='', encoding='utf-8') as stream:
        writer = csv.DictWriter(stream, fieldnames=['station','item','quantity'])
        writer.writeheader()
        writer.writerows(records)
    report = {'records': records, 'rejected': rejected, 'total': sum(row['quantity'] for row in records)}
    Path('report.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    return report
if __name__ == '__main__':
    data = json.loads(Path('input.json').read_text(encoding='utf-8'))
    print(json.dumps(export(data['csv']), ensure_ascii=False))
'''
APP = '''import json, os
from pathlib import Path
from datetime import datetime, timezone
from flask import Flask, request, jsonify, render_template
from pymongo import MongoClient, ReturnDocument
from ingest import clean
app = Flask(__name__)
app.json.ensure_ascii = False
database = MongoClient(os.environ['MONGO_URI'], serverSelectionTimeoutMS=3000).dispatch
stock = database.stock
stock.create_index([('station',1),('item',1)], unique=True)
data = json.loads(Path('input.json').read_text(encoding='utf-8'))
if not database.metadata.find_one({'_id':'initialized'}):
    records, rejected = clean(data['csv'])
    if records:
        stock.insert_many(records)
    database.metadata.insert_one({'_id':'initialized','rejected':rejected})
def records():
    return list(stock.find({}, {'_id':0}).sort([('station',1),('item',1)]))
@app.get('/health')
def health():
    database.command('ping')
    return {'ok': True}
@app.get('/')
def home():
    return render_template('index.html', rows=records())
@app.get('/api/v1/stock')
def inventory():
    return jsonify(records())
@app.get('/api/v1/summary')
def summary():
    rows = records()
    return {'total':sum(row['quantity'] for row in rows), 'kinds':len(rows),
            'rejected':database.metadata.find_one({'_id':'initialized'})['rejected']}
@app.post('/api/v1/reservations')
def reserve():
    body = request.get_json(silent=True)
    if (not isinstance(body,dict) or set(body) != {'station','item','quantity'}
        or not isinstance(body['station'],str) or not body['station'].strip()
        or not isinstance(body['item'],str) or not body['item'].strip()
        or type(body['quantity']) is not int or body['quantity'] <= 0):
        return {'error':'需要站点、物资和正整数数量'}, 400
    query = {'station':body['station'],'item':body['item'],'quantity':{'$gte':body['quantity']}}
    item = stock.find_one_and_update(query, {'$inc':{'quantity':-body['quantity']}}, return_document=ReturnDocument.AFTER)
    if item is None:
        return {'error':'库存不足或物资不存在'}, 409
    receipt = dict(body, created_at=datetime.now(timezone.utc).isoformat())
    database.reservations.insert_one(receipt)
    return {'id':str(receipt['_id']), 'remaining':item['quantity']}, 201
'''
TEMPLATE = '''<!doctype html><html lang="zh"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>补给调度站</title><link rel="stylesheet" href="{{ url_for('static', filename='site.css') }}"></head>
<body><main><h1>补给调度站</h1><p>导入清单，核对库存，再提交预约。</p>
<table><caption>当前库存</caption><thead><tr><th>站点</th><th>物资</th><th>数量</th></tr></thead><tbody>
{% for row in rows %}<tr><td>{{ row.station }}</td><td>{{ row.item }}</td><td>{{ row.quantity }}</td></tr>
{% else %}<tr><td colspan="3">暂无有效物资</td></tr>{% endfor %}</tbody></table>
<p><a href="{{ url_for('inventory') }}">查看库存JSON</a> · <a href="{{ url_for('summary') }}">查看汇总</a></p></main></body></html>'''
CSS = 'body{font-family:Georgia,"Microsoft YaHei",serif;background:#efe7d3;color:#223a32;margin:0}main{max-width:52rem;margin:3rem auto;padding:1.5rem}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:.7rem;border-bottom:1px solid #a8b1a0}a{color:#185747}a:focus-visible{outline:3px solid #9b5b23}\n'
FILES = {'app.py': APP, 'ingest.py': INGEST, 'serve.py': SERVE,
         'templates/index.html': TEMPLATE, 'static/site.css': CSS,
         'requirements.txt': 'Flask==3.1.3\nwaitress==3.0.2\npymongo==4.20.2\nrequests==2.32.5\n',
         'README.md': '# 补给调度站\n\n安装：python -m pip install -r requirements.txt。\n设置MONGO_URI后运行python ingest.py，再运行python serve.py。PORT默认8000。\nGET /api/v1/stock读取库存，GET /api/v1/summary读取总数。POST /api/v1/reservations提交station/item/quantity，201成功、400输入错误、409库存不足。\n\n持久化：只首次导入input.json，服务重启不会重复添加。Mongo数据须备份，重导入请使用新的专属数据库。\n\n故障：连接超时先检查MONGO_URI和Mongo进程；HTTP 409应核对实际库存。\n\n局限：单进程启动导入用于学习，不含多副本初始化锁；库存扣减是原子条件更新，扣减与回执写入在独立Mongo下不是跨集合事务，生产需副本集事务或单文档设计。\n'}
