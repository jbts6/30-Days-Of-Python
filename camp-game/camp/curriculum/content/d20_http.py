"""真实本地HTTP请求、API聚合与浏览器调度。"""
from .d15_support import group, lesson, project

SERVER = """import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
data=json.loads(Path('input.json').read_text(encoding='utf-8'))
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        with open('http-access.jsonl','a',encoding='utf-8') as access:
            access.write(json.dumps(self.path)+'\\n')
        if self.path=='/text':
            payload=data.get('text','').encode('utf-8'); kind='text/plain; charset=utf-8'; code=200
        elif self.path=='/api':
            payload=json.dumps(data.get('records',[]),ensure_ascii=False).encode('utf-8'); kind='application/json'; code=200
        elif self.path=='/page':
            payload=data.get('html','<h1>营地</h1>').encode('utf-8'); kind='text/html; charset=utf-8'; code=200
        else:
            payload=b'not found'; kind='text/plain; charset=utf-8'; code=404
        self.send_response(code); self.send_header('Content-Type',kind); self.end_headers(); self.wfile.write(payload)
    def log_message(self,*args):
        pass
HTTPServer(('127.0.0.1',8000),Handler).serve_forever()
"""
WAIT = """import time,urllib.request
for attempt in range(100):
    try:
        urllib.request.urlopen('http://127.0.0.1:8000/page',timeout=1).close()
        break
    except OSError:
        time.sleep(.05)
else:
    raise RuntimeError('本地服务未启动')
"""
HTTP_FILES = {'fixtures/server.py':SERVER,'fixtures/wait.py':WAIT}
HTTP_COMMANDS = 'python fixtures/server.py &\npython fixtures/wait.py\npython main.py'


def http_evidence(entry, routes):
    """由真实服务访问记录验证学生程序确实发出了所需请求。"""
    previous=entry['spec']['expected']
    entry['spec']['expected']=lambda inputs: previous(inputs)+[{'id':'real-http-requests','expected':[True]*len(routes)}]
    entry['spec']['validator']+=f"required_routes={routes!r}\n"
    entry['spec']['validator']+="""try:
    routes=[json.loads(line) for line in (workspace/'http-access.jsonl').read_text().splitlines()][1:]
except (OSError,ValueError):
    routes=[]
observed_routes=[route in routes for route in required_routes]
checks.append({'id':'real-http-requests','expected':[True]*len(required_routes),'actual':observed_routes,'passed':all(observed_routes)})
"""
    return entry

TEXT = project(lesson("requests_real_text", "读懂 HTTP 回信", "d20.requests_text_headers",
    "用requests.get读取本地/text和/missing，timeout=2；输出[成功状态码,Content-Type,text,404状态码,两响应是否已关闭]到result.json。",
    "本关终端启动真正的本地HTTP服务，/text内容随input.json变化；它不需要公网，也不是模拟requests接口。status_code表示HTTP状态，headers包含内容类型和字符集，text按响应编码解码。404也是HTTP响应，不等于连接失败。with requests.get(...)确保连接资源关闭；timeout限制等待，避免无限卡住。",
    "requests.Response · 状态、响应头与正文",
    ["一个响应中哪些信息来自头部，哪些来自正文？", "文字和原始字节的长度未必相同。", "资源不存在时，也可能收到完整的 HTTP 回信。"],
    """import requests
with requests.get('http://127.0.0.1:8000/text',timeout=2) as response:
    status, kind, text = response.status_code,response.headers['Content-Type'],response.text
with requests.get('http://127.0.0.1:8000/missing',timeout=2) as missing:
    absent = missing.status_code
result = [status,kind,text,absent,response.raw.closed and missing.raw.closed]""",
    [("中文",{'text':'营地晴'},[200,'text/plain; charset=utf-8','营地晴',404,True]),("空响应",{'text':''},[200,'text/plain; charset=utf-8','',404,True]),
     ("换行",{'text':'a\nb'},[200,'text/plain; charset=utf-8','a\nb',404,True]),("标点",{'text':'<hello>&'},[200,'text/plain; charset=utf-8','<hello>&',404,True])], "call:get"), files=HTTP_FILES, commands=HTTP_COMMANDS)

API = project(lesson("requests_json_analysis", "汇总各站的回信", "d20.requests_json_aggregation",
    "GET /api并response.json。每条记录含name、range='低 - 高'、languages、text；提取所有端点（非负整数），输出[端点min/max/mean/median/pstdev(6位),语言频次,文字词频,记录name列表]；空端点统计为None，频表按键排序。",
    "response.json解析响应体，并不保证响应状态成功，所以先raise_for_status。真实API常把范围写成字符串，必须先解释单位和端点再统计。本课统一非负整数端点，将所有记录的两个端点合并，标准差使用总体口径pstdev。语言与文字频表来自同一份响应，但文字先lower再提取ASCII词；空列表有明确输出。",
    "Response.json 与区间数据",
    ["确认解析后的顶层对象和每条记录分别是什么类型。", "区间字符串的两个端点都要按数字理解。", "检查多条记录共享同一种语言时怎样计数，再核对空响应。"],
    r"""import requests,re,statistics
from collections import Counter
with requests.get('http://127.0.0.1:8000/api',timeout=2) as response:
    response.raise_for_status()
    records = response.json()
values = [int(x) for row in records for x in re.findall(r'\d+',row['range'])]
stats = [min(values),max(values),statistics.mean(values),statistics.median(values),round(statistics.pstdev(values),6)] if values else None
languages = Counter(language for row in records for language in row['languages'])
words = Counter(word for row in records for word in re.findall(r'[a-z]+',row['text'].lower()))
result = [stats,[list(x) for x in sorted(languages.items())],[list(x) for x in sorted(words.items())],[row['name'] for row in records]]""",
    [("单品种",{'records':[{'name':'A','range':'2 - 4','languages':['en'],'text':'Cat cat'}]},[[2,4,3,3.0,1.0],[['en',1]],[['cat',2]],['A']]),
     ("两记录",{'records':[{'name':'B','range':'0 - 2','languages':['en','zh'],'text':'Rain'},{'name':'C','range':'2 - 4','languages':['en'],'text':'rain sun'}]},[[0,4,2,2.0,1.414214],[['en',2],['zh',1]],[['rain',2],['sun',1]],['B','C']]),
     ("空记录",{'records':[]},[None,[],[],[]]),("相同端点",{'records':[{'name':'D','range':'5 - 5','languages':[],'text':''}]},[[5,5,5,5.0,0.0],[],[],['D']])], "call:get call:json call:raise_for_status call:pstdev call:Counter"),files=HTTP_FILES,commands=HTTP_COMMANDS)

BROWSER = project(lesson("webbrowser_open_request", "标准库浏览器调度", "d20.webbrowser_module d20.package_roles",
    "用webbrowser.register注册名为capture的GenericBrowser，命令为sys.executable加fixtures/browser_capture.py与%s；调用webbrowser.get('capture').open(url)。读取browser-request.json输出[open返回值,记录URL,工具分类映射]。分类键database/web/html/gui/science/network分别值pymongo/flask/beautifulsoup4/tkinter/numpy/requests。",
    "标准库 webbrowser 把地址交给浏览器控制器。register 登记控制器，get 按名称取回控制器，open 发出打开请求。GenericBrowser 能调用一个外部程序，参数模板中的 %s 代表网址。这里通过捕获程序记录请求。",
    "webbrowser · 控制器与打开请求",
    ["先确认需要登记的是哪一种控制器。", "区分模块接受的地址和底层程序收到的参数。", "用捕获结果核对实际打开请求，注意原有顺序。"],
    """import webbrowser,sys
webbrowser.register('capture',None,webbrowser.GenericBrowser([sys.executable,'fixtures/browser_capture.py','%s']))
opened = webbrowser.get('capture').open(data['url'])
recorded = json.loads(Path('browser-request.json').read_text())
result = [opened,recorded,{'database':'pymongo','web':'flask','html':'beautifulsoup4','gui':'tkinter','science':'numpy','network':'requests'}]""",
    [(label,{'url':url},[True,url,{'database':'pymongo','web':'flask','html':'beautifulsoup4','gui':'tkinter','science':'numpy','network':'requests'}]) for label,url in [('首页','http://127.0.0.1:8000/page'),('查询','http://127.0.0.1:8000/page?q=rain'),('锚点','http://127.0.0.1:8000/page#top'),('路径','http://127.0.0.1:8000/text')]], "call:register call:GenericBrowser call:open"),
    files={'fixtures/browser_capture.py':"import json,sys\nfrom pathlib import Path\nPath('browser-request.json').write_text(json.dumps(sys.argv[1]))\n"},
    extra_validator="""opened_url=json.loads((workspace/'browser-request.json').read_text())
checks.append({'id':'browser-process','expected':input_data['url'],'actual':opened_url,'passed':opened_url==input_data['url']})
""",extra_expected=lambda d:[{'id':'browser-process','expected':d['url']}])

http_evidence(TEXT, ['/text','/missing'])
http_evidence(API, ['/api'])
GROUPS = [group("real_http_clients", "真实网络与包用途", [TEXT,API,BROWSER], "text_similarity_pipeline", "services")]
