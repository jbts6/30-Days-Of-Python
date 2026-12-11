import json, os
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
