"""在真实venv里安装、查看、冻结、卸载并重建。"""
from .d15_support import group, lesson, project

COMMANDS = """python -m venv .venv
python -m venv rebuild
.venv/bin/python fixtures/probe.py before.json
.venv/bin/python -m pip install --no-index --find-links=/wheelhouse Flask requests
.venv/bin/python -m pip list --format=json > packages.json
.venv/bin/python -m pip show Flask > show.txt
.venv/bin/python -m pip freeze > requirements.txt
.venv/bin/python fixtures/probe.py installed.json
. .venv/bin/activate
python fixtures/probe.py active.json
deactivate
python fixtures/probe.py inactive.json
rebuild/bin/python -m pip install --no-index --find-links=/wheelhouse -r requirements.txt
rebuild/bin/python fixtures/probe.py rebuilt.json
.venv/bin/python -m pip uninstall -y requests
.venv/bin/python fixtures/probe.py removed.json
python main.py"""
PROBE = """import importlib.util,json,sys
from pathlib import Path
from importlib.metadata import version
has_flask=importlib.util.find_spec('flask') is not None
data={'prefix':sys.prefix,'base':sys.base_prefix,'executable':sys.executable,'requests':importlib.util.find_spec('requests') is not None,'flask':has_flask,'flask_version':version('Flask') if has_flask else None}
Path(sys.argv[1]).write_text(json.dumps(data))
"""
ENV = project(lesson("venv_dependency_lifecycle", "独立环境与依赖重建", "d20.pip_install_uninstall d20.pip_inspect_freeze d23.create_activate_venv d23.venv_dependency_lifecycle d15.module_not_found",
    "按终端脚本创建.venv和rebuild，离线安装Flask/requests，list/show/freeze，激活并退出，第二环境按requirements重建，第一环境卸载requests。main读取探针文件，写.gitignore包含.venv/和rebuild/；用rebuild的Python运行entry.py（输出输入name）。result为[初始无requests,安装后有,卸载后无,第二环境仍有,激活隔离,退出恢复,版本重建一致,freeze含Flask,show含Name,入口输出]。",
    "venv隔离解释器前缀和第三方包；应使用目标解释器-m pip避免装错环境。本容器使用Linux激活命令. .venv/bin/activate，Windows PowerShell对应.venv\\Scripts\\Activate.ps1，退出均为deactivate。/wheelhouse是已准备好的真实离线wheel，不是模拟安装。freeze记录版本，另一环境按清单重建；卸载只影响当前环境。环境目录应忽略，提交源码和requirements即可。",
    "# Linux实验终端\npython -m venv .venv\n.venv/bin/python -m pip install --no-index --find-links=/wheelhouse Flask\n.venv/bin/python -m pip freeze > requirements.txt\n# Windows激活：.venv\\Scripts\\Activate.ps1",
    ["终端步骤会生成before/installed/removed/rebuilt/active/inactive六份真实探针。", "比较prefix与base判断是否位于venv；激活后executable应指向.venv/bin/python，退出应回原解释器。", "用subprocess.check_output(['rebuild/bin/python','entry.py',name],text=True)；entry.py读取sys.argv[1]。"],
    r"""import subprocess
def read(name):
    return json.loads(Path(name+'.json').read_text())
before,installed,removed,rebuilt,active,inactive = [read(name) for name in ['before','installed','removed','rebuilt','active','inactive']]
Path('.gitignore').write_text('.venv/\nrebuild/\n',encoding='utf-8')
output = subprocess.check_output(['rebuild/bin/python','entry.py',data['name']],text=True).strip()
frozen = Path('requirements.txt').read_text().lower()
shown = Path('show.txt').read_text()
packages = json.loads(Path('packages.json').read_text())
result = [not before['requests'],installed['requests'],not removed['requests'],rebuilt['requests'],active['prefix']!=active['base'],inactive['prefix']==inactive['base'],installed['flask_version']==rebuilt['flask_version'], 'flask==' in frozen and any(row['name'].lower()=='flask' for row in packages),'Name: Flask' in shown,output]""",
    [(label,{'name':name},[True]*9+[name]) for label,name in [('中文入口','营地'),('空白以外','north'),('数字名称','42'),('符号名称','a-b')]], "call:check_output"),
    files={'fixtures/probe.py':PROBE,'entry.py':'import sys\nfrom flask import Flask\napp=Flask(__name__)\nprint(sys.argv[1])\n'},commands=COMMANDS,
    extra_validator="""import subprocess
def has(python,module):
    result=subprocess.run([python,'-c','import '+module],cwd=workspace,capture_output=True)
    return result.returncode==0
verified=[has(str(workspace/'.venv/bin/python'),'flask'),not has(str(workspace/'.venv/bin/python'),'requests'),has(str(workspace/'rebuild/bin/python'),'requests'),has(str(workspace/'rebuild/bin/python'),'flask'),set(['.venv/','rebuild/']).issubset(set((workspace/'.gitignore').read_text().splitlines()))]
checks.append({'id':'isolated-installations','expected':[True]*5,'actual':verified,'passed':all(verified)})
    """,extra_expected=lambda d:[{'id':'isolated-installations','expected':[True]*5}])

ENV['project']['commands'] = "python -m venv .venv\n# 补全安装、查看、冻结、激活退出、重建与卸载步骤。\npython main.py"

GROUPS = [group("isolated_python_environment", "解释器与包生命周期", [ENV], "local_package_modules", "workshop")]
