"""可信运行夹具：观察真实Flask模板渲染，不替学生实现页面。"""
TRACE = '''import hashlib, json, runpy, sys, threading
from pathlib import Path
from flask import Flask
import flask.templating
from jinja2 import nodes
original_render = flask.templating._render
original_url_for = Flask.url_for
local, lock = threading.local(), threading.Lock()
def url_for(self, endpoint, **values):
    result = original_url_for(self, endpoint, **values)
    if getattr(local, 'urls', None) is not None:
        local.urls.append({'endpoint':endpoint, 'url':result})
    return result
def templates(template):
    inspected, pending = [], [template.name]
    while pending:
        name = pending.pop()
        if name in [item['name'] for item in inspected]:
            continue
        source, filename, current = template.environment.loader.get_source(template.environment, name)
        tree = template.environment.parse(source)
        parents = [node.template.value for node in tree.find_all(nodes.Extends)
                   if isinstance(node.template, nodes.Const)]
        inspected.append({'name':name, 'parents':parents,
                          'blocks':[node.name for node in tree.find_all(nodes.Block)],
                          'loops':len(list(tree.find_all(nodes.For))),
                          'loop_else':any(node.else_ for node in tree.find_all(nodes.For)),
                          'conditions':len(list(tree.find_all(nodes.If)))})
        pending.extend(parents)
    return inspected
def render(app, template, context):
    local.urls = []
    output = original_render(app, template, context)
    row = {'template':template.name, 'sha256':hashlib.sha256(output.encode()).hexdigest(),
           'context':{key:context[key] for key in ['title','items','text','stats','error'] if key in context},
           'autoescape':bool(template.new_context(context).eval_ctx.autoescape),
           'templates':templates(template), 'urls':local.urls}
    local.urls = None
    with lock, open(sys.argv[1],'a',encoding='utf-8') as stream:
        stream.write(json.dumps(row,ensure_ascii=False) + chr(10))
    return output
Flask.url_for = url_for
flask.templating._render = render
runpy.run_path('serve.py', run_name='__main__')
'''

OBSERVE = '''
import tempfile
pid = int((workspace / 'service.pid').read_text())
os.kill(pid, signal.SIGTERM)
time.sleep(0.2)
handle, render_log = tempfile.mkstemp(prefix='camp-render-',suffix='.jsonl')
os.close(handle)
''' + "process = subprocess.Popen(['python','-c'," + repr(TRACE) + ''',render_log], cwd=workspace,
                           stdout=open(workspace / 'render-process.log','w'),stderr=subprocess.STDOUT)
ready()
'''

VALIDATE = '''
import hashlib
def render_record(response):
    digest = hashlib.sha256(response.content).hexdigest()
    rows = [json.loads(line) for line in Path(render_log).read_text(encoding='utf-8').splitlines()]
    return next((row for row in reversed(rows) if row['sha256'] == digest), None)
def has_template(record, name, **requirements):
    if not record:
        return False
    def matches(row, key, value):
        if key in ['loops','conditions']:
            return row.get(key,0) >= value
        if isinstance(value,list):
            return set(value) <= set(row.get(key,[]))
        return row.get(key) == value
    return any(row['name'] == name and all(matches(row,key,value) for key,value in requirements.items())
               for row in record['templates'])
'''

ROUTES = VALIDATE + '''
rendered_home, rendered_other = render_record(home), render_record(other)
actual += [bool(rendered_home and rendered_home['template']=='index.html'
                 and rendered_home['context'].get('title')==input_data['title']
                 and rendered_home['context'].get('items')==input_data['items']
                 and rendered_home['autoescape']),
           has_template(rendered_home,'index.html',loops=1,loop_else=True),
           bool(rendered_other and rendered_other['template']=='about.html'
                 and rendered_other['context'].get('title')==input_data['title']
                 and rendered_other['autoescape'])]
'''

FORM = VALIDATE + '''
responses = [home_response, other_response, form, result_response, bad, missing]
records = [render_record(response) for response in responses]
inherited = all(record and record['autoescape']
                and has_template(record,record['template'],parents=['base.html'],blocks=['content'])
                and has_template(record,'base.html',blocks=['content']) for record in records)
navigation = all(record and {'index','about','analyze','static'} <= {row['endpoint'] for row in record['urls']}
                 for record in records)
context = records[3]['context'] if records[3] else {}
actual += [inherited, navigation,
           context.get('text')==input_data['text'].strip()
           and context.get('stats')==dict(zip(['characters','words','sentences'],actual[9])),
           has_template(records[4],'form.html',conditions=1)]
'''
