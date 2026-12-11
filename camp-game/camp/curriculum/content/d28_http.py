"""Day28：通过真实请求学习资源契约、报文与方法语义。"""
import json
from .d26_support import HTTP, SERVE, project, group

CASES = [('中文', {'message': '营地开门', 'name': '帐篷', 'replacement': '大帐篷', 'token': 'north'}),
         ('特殊字符', {'message': '<风&雨>', 'name': 'A&B', 'replacement': 'C<D', 'token': 'west'}),
         ('空正文内容', {'message': '', 'name': '灯', 'replacement': '灯二号', 'token': 'east'}),
         ('多字节', {'message': '山🌲与水', 'name': '绳', 'replacement': '登山绳', 'token': 'south'})]
APP = '''import json
from pathlib import Path
import xml.etree.ElementTree as ET
from flask import Flask, request, Response, jsonify, url_for
app = Flask(__name__)
app.json.ensure_ascii = False
data = json.loads(Path('input.json').read_text(encoding='utf-8'))
items = {}
next_id = 1
@app.get('/health')
def health():
    return {'ok': True}
@app.route('/api/v1/items', methods=['GET', 'POST'])
def collection():
    global next_id
    if request.method == 'GET':
        return jsonify(list(items.values()))
    body = request.get_json(silent=True)
    if not isinstance(body, dict) or not isinstance(body.get('name'), str) or not body['name'].strip():
        return {'error': 'name必须是非空字符串'}, 400
    item = {'id': next_id, 'name': body['name']}
    items[next_id] = item
    next_id += 1
    return item, 201, {'Location': url_for('single', identifier=item['id'])}
@app.route('/api/v1/items/<int:identifier>', methods=['GET', 'PUT', 'DELETE'])
def single(identifier):
    if identifier not in items:
        return {'error': '资源不存在'}, 404
    if request.method == 'GET' or request.method == 'HEAD':
        return items[identifier]
    if request.method == 'DELETE':
        del items[identifier]
        return '', 204
    body = request.get_json(silent=True)
    if not isinstance(body, dict) or not isinstance(body.get('name'), str) or not body['name'].strip():
        return {'error': 'name必须是非空字符串'}, 400
    items[identifier] = {'id': identifier, 'name': body['name']}
    return items[identifier]
@app.get('/representation')
def representation():
    kind = request.args.get('format', 'json')
    if kind == 'xml':
        node = ET.Element('message')
        node.text = data['message']
        return Response(ET.tostring(node, encoding='utf-8'), content_type='application/xml; charset=utf-8')
    if kind == 'html':
        from markupsafe import escape
        return '<p>' + escape(data['message']) + '</p>'
    if kind == 'text':
        return Response(data['message'], content_type='text/plain; charset=utf-8')
    return {'message': data['message']}
@app.post('/echo')
def echo():
    return {'method': request.method, 'path': request.path, 'query': request.args.get('source'),
            'version': request.environ['SERVER_PROTOCOL'], 'token': request.headers.get('X-Camp'),
            'body': request.get_data(as_text=True), 'bytes': request.content_length}
'''
CONTRACT = {'resource': '/api/v1/items', 'methods': {'GET': '读取集合，无副作用', 'POST': 'name创建资源，201和Location',
             'PUT': '按id完整替换name，重复请求不新增', 'DELETE': '按id删除，204无正文', 'HEAD': '读取响应头，不返回正文'},
            'request': ['name'], 'response': ['id', 'name'], 'errors': {'400': '输入无效', '404': '资源不存在'},
            'formats': ['JSON', 'XML']}
FILES = {'app.py': APP, 'serve.py': SERVE, 'contract.json': json.dumps(CONTRACT, ensure_ascii=False, indent=2)}
CONTRACT_VALIDATOR = HTTP + '''
import xml.etree.ElementTree as ET
contract = json.loads((workspace / 'contract.json').read_text())
json_response = requests.get(root + '/representation?format=json', timeout=2)
xml_response = requests.get(root + '/representation?format=xml', timeout=2)
missing = requests.get(root + '/api/v1/items/9999', timeout=2)
actual = [contract['resource'], sorted(contract['methods']), contract['request'], contract['response'],
          sorted(contract['errors']), sorted(contract['formats']),
          requests.get(root + '/api/v1/items', timeout=2).json(), json_response.json(),
          ET.fromstring(xml_response.content).text or '',
          json_response.headers['Content-Type'].startswith('application/json'),
          xml_response.headers['Content-Type'].startswith('application/xml'), missing.status_code, 'error' in missing.json()]
'''
RESOURCE = project('http_resource_contract', '资源契约与交换格式', 'd28.api_resource_contract',
    '编写contract.json描述/api/v1/items、GET/POST/PUT/DELETE/HEAD、请求name、响应id/name、400/404错误和JSON/XML。真实GET集合初始[]；/representation?format=json|xml返回message；未知id返回404 JSON错误。',
    'API是客户端与服务端共同遵守的请求/响应约定。REST把物资视为资源，URL标识资源，HTTP方法表达动作；版本路径让契约变化可管理。JSON对象与数组易用于程序，XML使用元素标签，两者都是交换格式，不是数据库。HTTP状态、媒体类型和响应字段也属于契约。本关先定义接口再实现读取；资源写入在后续关完成。',
    "# 一个不同资源的契约\nGET /api/v1/books -> 200 [{\"id\": 7, \"title\": \"山路\"}]\n# JSON: {\"title\": \"山路\"}\n# XML: <title>山路</title>",
    ['contract.json字段为resource、methods字典、request/response数组、errors字典、formats数组。', 'XML请用ElementTree生成，它会正确转义<与&。', '缺失资源必须同时返回404和含error的JSON，不能只返回一行文字。'],
    CASES, FILES, CONTRACT_VALIDATOR,
    lambda d: ['/api/v1/items', ['DELETE','GET','HEAD','POST','PUT'], ['name'], ['id','name'], ['400','404'], ['JSON','XML'], [], {'message': d['message']}, d['message'], True, True, 404, True],
    "['/api/v1/items', ['DELETE','GET','HEAD','POST','PUT'], ['name'], ['id','name'], ['400','404'], ['JSON','XML'], [], {'message': input_data['message']}, input_data['message'], True, True, 404, True]")

WIRE_VALIDATOR = HTTP + '''
body = input_data['message'].encode('utf-8')
response = requests.post(root + '/echo?source=camp', data=body,
                         headers={'X-Camp': input_data['token'], 'Content-Type': 'text/plain; charset=utf-8'}, timeout=2)
formats = [requests.get(root + '/representation?format=' + kind, timeout=2) for kind in ['json','html','text']]
head = requests.head(root + '/representation?format=text', timeout=2)
actual = [response.json(), response.raw.version, response.status_code, response.reason,
          [r.headers['Content-Type'].split(';')[0] for r in formats],
          [int(r.headers['Content-Length']) == len(r.content) for r in formats],
          formats[2].content.decode('utf-8'), int(formats[2].headers['Content-Length']),
          head.status_code, len(head.content), int(head.headers['Content-Length'])]
'''
WIRE = project('http_wire_headers', '请求行、响应头与字节正文',
    'd28.http_request_response d28.http_status_headers_body',
    'POST /echo?source=camp真实读取method/path/query/version、X-Camp请求头、UTF-8正文和字节长度，JSON字段名对应method/path/query/version/token/body/bytes。/representation提供json/html/text三种类型；HEAD无正文但保留GET的Content-Length。',
    'HTTP/1.1请求由请求行、头、空行和可选正文组成，服务端解析后才提供request对象。请求行含方法、路径与版本；响应行含版本、状态码和原因。Content-Type说明正文格式，Content-Length按传输字节计，不是Python字符数：汉字和emoji通常占多个UTF-8字节。requests把响应正文解码后提供text/json，content保留原字节。HEAD只返回对应GET的响应头，正文长度实际为0。',
    "POST /echo?source=demo HTTP/1.1\nContent-Type: text/plain; charset=utf-8\nContent-Length: 3\n\n山\n# response.content是bytes；len('山'.encode('utf-8'))为3",
    ['使用request.environ["SERVER_PROTOCOL"]读取实际HTTP版本；不要把版本写死。', 'request.get_data(as_text=True)读正文，request.content_length记录头部声明的字节数。', 'Flask Response自动计算长度；不要用len(中文字符串)手动写Content-Length。'],
    CASES, FILES, WIRE_VALIDATOR,
    lambda d: [{'method':'POST','path':'/echo','query':'camp','version':'HTTP/1.1','token':d['token'],'body':d['message'],'bytes':len(d['message'].encode())},11,200,'OK',['application/json','text/html','text/plain'],[True]*3,d['message'],len(d['message'].encode()),200,0,len(d['message'].encode())],
    "[{'method':'POST','path':'/echo','query':'camp','version':'HTTP/1.1','token':input_data['token'],'body':input_data['message'],'bytes':len(input_data['message'].encode())},11,200,'OK',['application/json','text/html','text/plain'],[True]*3,input_data['message'],len(input_data['message'].encode()),200,0,len(input_data['message'].encode())]")

METHOD_VALIDATOR = HTTP + '''
url = root + '/api/v1/items'
initial = requests.get(url, timeout=2).json()
created = requests.post(url, json={'name': input_data['name']}, timeout=2)
target = root + created.headers['Location']
first = requests.get(target, timeout=2)
head = requests.head(target, timeout=2)
read_again = requests.get(url, timeout=2).json()
updated = requests.put(target, json={'name': input_data['replacement']}, timeout=2)
repeated = requests.put(target, json={'name': input_data['replacement']}, timeout=2)
after_put = requests.get(url, timeout=2).json()
deleted = requests.delete(target, timeout=2)
missing = requests.get(target, timeout=2)
redelete = requests.delete(target, timeout=2)
actual = [initial, created.status_code, first.json()['name'], head.status_code, len(head.content),
          len(read_again), updated.status_code, repeated.status_code, len(after_put),
          after_put[0]['name'], deleted.status_code, len(deleted.content), missing.status_code,
          redelete.status_code, requests.get(url, timeout=2).json()]
'''
METHODS = project('http_methods_lifecycle', '同一资源的四种操作', 'd28.http_methods',
    '实现/api/v1/items的GET、POST与/<int:id>的GET、PUT、DELETE、HEAD。创建201与Location；PUT完整替换name且重复不新增；删除204无正文；缺失404；GET/HEAD不能改变资源。',
    'GET读取，POST创建，PUT按指定资源地址替换，DELETE删除。幂等指重复同一请求的资源效果相同，不要求每次状态码相同；例如首次DELETE204，再次404仍可幂等。HEAD识读用于获取元信息。这里使用进程内字典专注HTTP语义，重启会丢数据；下一天明确改为MongoDB持久化，不能把这份字典实现当作持久服务。',
    "created = requests.post(url, json={'name': '备用地图'})\nlocation = created.headers['Location']\nrequests.put(base + location, json={'name': '更新地图'})\nrequests.delete(base + location)",
    ['POST生成id并把Location指向单资源路径；GET返回数组或单对象。', 'PUT保留id只替换name，重复相同请求不会增加字典项。', 'DELETE返回空字符串和204；读不到的id统一404 JSON错误。'],
    CASES, FILES, METHOD_VALIDATOR,
    lambda d: [[],201,d['name'],200,0,1,200,200,1,d['replacement'],204,0,404,404,[]],
    "[[],201,input_data['name'],200,0,1,200,200,1,input_data['replacement'],204,0,404,404,[]]")

GROUPS = [group('complete_http', '真实HTTP协议实验', [RESOURCE, WIRE, METHODS], 'mongo_delete_scope')]
