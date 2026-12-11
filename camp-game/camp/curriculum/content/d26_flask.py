"""Day26：真实 Flask 网站、表单文本分析及本地生产交付。"""
import re
from .d26_support import HTTP, RESTART, SERVE, SEED_APP, project, group
from .d26_render_trace import OBSERVE, ROUTES as RENDER_ROUTES, FORM as RENDER_FORM

CASES = [('营地清单', {'title': '河谷站', 'items': ['帐篷', '水'], 'about_path': '/about', 'text': 'Hello camp! We learn.'}),
         ('空列表', {'title': '夜间站', 'items': [], 'about_path': '/story', 'text': '  风 吹。雨停！  '}),
         ('HTML转义', {'title': '<b>站点</b>', 'items': ['<script>x</script>'], 'about_path': '/team', 'text': 'A & B?'}),
         ('数字和换行', {'title': '3号站', 'items': ['绳', '灯', '锅'], 'about_path': '/info', 'text': 'One 2.\nThree four!'})]

APP = '''import json, re
from pathlib import Path
from flask import Flask, render_template, request, redirect, url_for
app = Flask(__name__)
data = json.loads(Path('input.json').read_text(encoding='utf-8'))
@app.get('/health')
def health():
    return {'ok': True}
@app.get('/')
def index():
    return render_template('index.html', title=data['title'], items=data['items'])
@app.get(data['about_path'])
def about():
    return render_template('about.html', title=data['title'])
@app.route('/analyze', methods=['GET', 'POST'])
def analyze():
    if request.method == 'GET':
        return render_template('form.html', title=data['title'])
    text = request.form.get('text', '').strip()
    if not text:
        return render_template('form.html', title=data['title'], error='请输入非空文本'), 400
    return redirect(url_for('result', text=text), code=303)
@app.get('/result')
def result():
    text = request.args.get('text', '').strip()
    stats = {'characters': len(text), 'words': len(re.findall(r'\\b\\w+\\b', text)),
             'sentences': len([part for part in re.split(r'[.!?。！？]+', text) if part.strip()])}
    return render_template('result.html', title=data['title'], text=text, stats=stats)
'''
FILES = {'app.py': APP, 'serve.py': SERVE, 'requirements.txt': 'Flask==3.1.3\nwaitress==3.0.2\n',
         'templates/base.html': '''<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>{{ title }}</title>
<link rel="stylesheet" href="{{ url_for('static', filename='site.css') }}"></head>
<body><header>营地文字站</header><nav><a href="{{ url_for('index') }}">首页</a>
<a id="about-link" href="{{ url_for('about') }}">介绍</a><a href="{{ url_for('analyze') }}">分析</a></nav>
<main>{% block content %}{% endblock %}</main></body></html>''',
         'templates/index.html': '''{% extends "base.html" %}{% block content %}<h1>{{ title }}</h1>
<ul>{% for item in items %}<li>{{ item }}</li>{% else %}<li class="empty">暂无物资</li>{% endfor %}</ul>{% endblock %}''',
         'templates/about.html': '{% extends "base.html" %}{% block content %}<h1>介绍 {{ title }}</h1>{% endblock %}',
         'templates/form.html': '''{% extends "base.html" %}{% block content %}<h1>文本分析</h1>
{% if error %}<p role="alert">{{ error }}</p>{% endif %}<form method="post" action="{{ url_for('analyze') }}">
<label for="text">待分析文字</label><textarea id="text" name="text"></textarea><button>分析</button></form>{% endblock %}''',
         'templates/result.html': '''{% extends "base.html" %}{% block content %}<h1>分析结果</h1><p id="source">{{ text }}</p>
{% for key, value in stats.items() %}<p id="{{ key }}">{{ value }}</p>{% endfor %}
<a href="{{ url_for('analyze') }}">再次分析</a>{% endblock %}''',
         'static/site.css': 'body { font-family: serif; color: #173d38; background: #f4efdf; max-width: 48rem; margin: 2rem auto; }\nnav { display: flex; gap: 1rem; }\ntextarea { display: block; width: 90%; min-height: 8rem; }\n'}

ROUTE_VALIDATOR = HTTP + OBSERVE + '''
home = requests.get(root, timeout=2)
page = BeautifulSoup(home.text, 'html.parser')
other = requests.get(root + input_data['about_path'], timeout=2)
actual = [home.status_code, page.h1.get_text(), [li.get_text() for li in page.select('li')],
          other.status_code, requests.get(root + '/missing', timeout=2).status_code,
          page.find('script') is None, input_data['title'] in BeautifulSoup(other.text, 'html.parser').get_text()]
''' + RENDER_ROUTES
ROUTES = project('flask_routes_templates', '真实路由与模板',
    'd26.flask_project_routes d26.jinja_templates_context',
    '创建Flask app，GET /渲染title和items；about_path指定的介绍页面可访问；未知路径404。空清单显示“暂无物资”，输入中的HTML必须显示为文字。',
    'Flask实例是WSGI应用；@app.get把路径绑定到处理函数，函数返回正文和可选状态码。render_template读取templates目录，关键字参数进入Jinja上下文。{{ value }}默认转义HTML；for遍历清单，for的else处理空列表。终端用真实Waitress运行app，先补app.py和模板文件。',
    "app = Flask(__name__)\n@app.get('/hello')\ndef hello():\n    return render_template('hello.html', name='小岚')\n# hello.html: <h1>{{ name }}</h1>",
    ['读取input.json后再注册动态介绍路由。', '首页用Jinja for/else处理items；保留默认自动转义。', '分别请求首页、介绍页和不存在路径；不要把<script>标签直接标记safe。'],
    CASES, FILES, ROUTE_VALIDATOR,
    lambda d: [200, d['title'], d['items'] or ['暂无物资'], 200, 404, True, True, True, True, True],
    "[200, input_data['title'], input_data['items'] or ['暂无物资'], 200, 404, True, True, True, True, True]")

FORM_VALIDATOR = HTTP + OBSERVE + '''
home_response = requests.get(root, timeout=2)
home = BeautifulSoup(home_response.text, 'html.parser')
href = home.select_one('#about-link')['href']
other_response = requests.get(root + href, timeout=2)
other = BeautifulSoup(other_response.text, 'html.parser')
css = requests.get(root + home.select_one('link[rel=stylesheet]')['href'], timeout=2)
form = requests.get(root + '/analyze', timeout=2)
sent = requests.post(root + '/analyze', data={'text': input_data['text']}, allow_redirects=False, timeout=2)
result_response = requests.get(root + sent.headers['Location'], timeout=2)
result = BeautifulSoup(result_response.text, 'html.parser')
bad = requests.post(root + '/analyze', data={'text': '   '}, timeout=2)
missing = requests.post(root + '/analyze', data={}, timeout=2)
actual = [href, home.header.get_text(), other.header.get_text(), css.status_code,
          css.headers['Content-Type'].startswith('text/css'), len(css.content) > 20,
          form.status_code, sent.status_code, result.select_one('#source').get_text(),
          [int(result.select_one('#' + key).get_text()) for key in ['characters','words','sentences']],
          bad.status_code, missing.status_code, bool(result.find('a', href='/analyze'))]
''' + RENDER_FORM

def form_expected(data):
    """根据输入独立计算文本统计，不读取网页答案。"""
    text = data['text'].strip()
    return [data['about_path'], '营地文字站', '营地文字站', 200, True, True, 200, 303, text,
            [len(text), len(re.findall(r'\b\w+\b', text)), len([s for s in re.split(r'[.!?。！？]+', text) if s.strip()])],
            400, 400, True, True, True, True, True]

FORM = project('flask_forms_layout', '共享布局与文字分析表单',
    'd26.navigation_layout_static d26.form_get_post_redirect d26.text_analyzer_project',
    'base.html共享header/nav，导航用url_for适应about_path变化并加载static/site.css。/analyze GET展示表单，POST读取text；空或缺字段400，成功303跳转/result，展示清理后字符数、词数、句数和再次分析入口。',
    'extends复用模板骨架，block只替换页面主体；url_for根据端点名生成地址。静态CSS响应类型text/css。request.method区分GET/POST，request.form读取表单；POST后redirect避免刷新时重复提交。先strip两端空白，字符数用len，词是Unicode的\\b\\w+\\b匹配，句子按.!?。！？切分后丢弃空白片段，统一口径再接入页面。',
    "@app.route('/message', methods=['GET', 'POST'])\ndef message():\n    if request.method == 'POST':\n        return redirect(url_for('index'), code=303)\n    return render_template('message.html')\n# {% extends 'base.html' %}{% block content %}正文{% endblock %}",
    ['先完成base.html，让首页、介绍页、表单、结果页继承它。', 'POST接收request.form；校验strip后的空文本并返回400。', '数字放入id为characters、words、sentences的元素，原文放#source；成功使用303与Location。'],
    CASES, FILES, 'import re\n' + FORM_VALIDATOR, form_expected,
    "[input_data['about_path'], '营地文字站', '营地文字站', 200, True, True, 200, 303, input_data['text'].strip(), [len(input_data['text'].strip()), len(re.findall(r'\\b\\w+\\b', input_data['text'].strip())), len([s for s in re.split(r'[.!?。！？]+', input_data['text'].strip()) if s.strip()])], 400, 400, True, True, True, True, True]")

DEPLOY_VALIDATOR = HTTP + '''
before = requests.get(root, timeout=2)
pid = int((workspace / 'service.pid').read_text())
command = Path('/proc/' + str(pid) + '/cmdline').read_bytes().decode().replace('\\x00', ' ')
requirements = (workspace / 'requirements.txt').read_text().lower()
''' + RESTART + '''
after = requests.get(root, timeout=2)
form = requests.post(root + '/analyze', data={'text': input_data['text']}, timeout=2)
actual = [before.status_code, 'waitress' in before.headers.get('Server','').lower(),
          '.venv/bin/python' in command, 'flask==' in requirements and 'waitress==' in requirements,
          after.status_code, before.text == after.text, form.status_code,
          requests.get(root + '/static/site.css', timeout=2).status_code]
'''
DEPLOY = project('flask_production_delivery', '依赖与生产进程交付', 'd26.deployment_artifact',
    '交付requirements.txt、serve.py、模板和静态文件。创建.venv并离线按清单安装；serve.py读取PORT，写service.pid，用Waitress监听8000。进程重启后网站和表单仍工作。',
    '依赖清单锁定可重建版本；本练习使用镜像里的真实wheel包。虚拟环境隔离解释器入口。Waitress接收app对象提供生产WSGI服务；端口来自环境。课程真实终止并重启进程，检查模板、CSS和表单。此处完成本地生产部署与可移植文件，不代表已发布到外部云账户。独立导出项目另含README与Docker文件。',
    "# requirements.txt\nFlask==3.1.3\nwaitress==3.0.2\n# serve.py\nserve(app, host='0.0.0.0', port=int(os.environ.get('PORT', '9000')))",
    ['使用python -m venv .venv建立空环境，再用.venv/bin/python安装和启动。', '清单固定版本；离线安装加--no-index --find-links=/wheelhouse。', 'serve.py读取PORT并写service.pid；启动命令末尾&让校验器可访问服务。'],
    CASES, FILES, DEPLOY_VALIDATOR, lambda d: [200, True, True, True, 200, True, 200, 200],
    '[200, True, True, True, 200, True, 200, 200]',
    seed={'app.py': SEED_APP, 'serve.py': SERVE, 'requirements.txt': '# 填入应用依赖\n'},
    commands='python -m venv .venv\n.venv/bin/python -m pip install --no-index --find-links=/wheelhouse -r requirements.txt\nPORT=8000 .venv/bin/python serve.py &')

GROUPS = [group('complete_flask', '网站交付实验', [ROUTES, FORM, DEPLOY])]
