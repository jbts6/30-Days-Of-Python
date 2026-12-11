"""独立审查发现的教学方法绕过反例，必须在真实运行中拒绝。"""
from copy import deepcopy
import json
from pathlib import Path
import sys
import threading
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.curriculum.builder import build_chapters
from camp.curriculum.content.d26_flask import GROUPS as FLASK
from camp.curriculum.content.d26_support import SERVE
from camp.curriculum.content.d27_mongodb import GROUPS as MONGO
from camp.runner import DockerRunner

HTML = '''import json
from pathlib import Path
from html import escape
from flask import Flask
app=Flask(__name__)
data=json.loads(Path('input.json').read_text())
@app.get('/health')
def health():
    return {'ok':True}
@app.get('/')
def home():
    return '<h1>'+escape(data['title'])+'</h1><ul>'+''.join('<li>'+escape(item)+'</li>' for item in (data['items'] or ['暂无物资']))+'</ul>'
@app.get(data['about_path'])
def about():
    return escape(data['title'])
'''
FAKE_MONGO = '''import json, os
from pathlib import Path
from pymongo import MongoClient
data=json.loads(Path('input.json').read_text())
rows=data['rows']
matched=[r for r in rows if r['kind']==data['kind'] and r['qty']>data['minimum']]
final=[dict(r) for r in rows]
final[0]['qty']=data['new_qty']
MongoClient(os.environ['MONGO_URI']).camp_lessons.supplies.insert_many(final)
report={'ascending':sorted(matched,key=lambda r:(r['qty'],r['name']))[:data['limit']],
        'descending':sorted(matched,key=lambda r:(-r['qty'],r['name']))[:data['limit']],
        'matched':1,'modified':int(rows[0]['qty']!=data['new_qty']),'missing':0}
Path('report.json').write_text(json.dumps(report))
Path('mongo-calls.json').write_text(json.dumps(['find','sort','limit','update_one']))
'''


def flattened_forms(chapter):
    """把模板预展开并替换url_for，保持网页结果却绕过目标技能。"""
    files = deepcopy(chapter.entries['flask_forms_layout']['solution']['files'])
    layout = files['templates/base.html']
    for name in ['index', 'about', 'form', 'result']:
        source = files['templates/' + name + '.html']
        body = source.split('{% block content %}', 1)[1].rsplit('{% endblock %}', 1)[0]
        source = layout.replace('{% block content %}{% endblock %}', body)
        source = source.replace("{{ url_for('index') }}", '/').replace("{{ url_for('about') }}", "{{ about_path }}")
        source = source.replace("{{ url_for('analyze') }}", '/analyze')
        source = source.replace("{{ url_for('static', filename='site.css') }}", '/static/site.css')
        files['templates/' + name + '.html'] = source
    files.pop('templates/base.html')
    files['app.py'] = files['app.py'].replace("title=data['title']", "title=data['title'], about_path=data['about_path']")
    return files


def main():
    """真实拒绝手拼HTML、复制布局与伪造Mongo观察日志。"""
    runner, evidence = DockerRunner(scope='web-bypass-proof'), []
    flask = next(iter(build_chapters(FLASK).values()))
    mongo = next(iter(build_chapters(MONGO).values()))
    examples = [(flask,'flask_routes_templates',{'app.py':HTML,'serve.py':SERVE},'python serve.py &'),
                (flask,'flask_forms_layout',flattened_forms(flask),'python serve.py &'),
                (mongo,'mongo_filter_update',{'main.py':FAKE_MONGO},'python main.py')]
    try:
        for chapter,target,files,commands in examples:
            draft = {'version':1,'files':files,'commands':commands,'stdin':''}
            result,state = chapter.run(runner,target,json.dumps(draft,ensure_ascii=False),chapter.initial_state(),threading.Event())
            evidence.append({'lesson':target,'status':result.status,'passed':state['passed'],'project':result.project})
            print(target,'绕过反例',result.status,state['passed'],flush=True)
            assert not state['passed'], target
            boundary = {'flask_routes_templates':7,'flask_forms_layout':13,'mongo_filter_update':6}[target]
            for case in result.project['cases']:
                check = case['checks'][0]
                assert check['actual'][:boundary] == check['expected'][:boundary], target + '原行为不符'
                assert check['actual'][boundary:] != check['expected'][boundary:], target + '未识别方法绕过'
    finally:
        runner.cleanup()
        output=Path(__file__).resolve().parents[2]/'.superpowers/sdd/web-bypass-proof.json'
        output.parent.mkdir(parents=True,exist_ok=True)
        output.write_text(json.dumps(evidence,ensure_ascii=False,indent=2),encoding='utf-8')


if __name__ == '__main__':
    main()
