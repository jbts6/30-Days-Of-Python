"""真实多文件模块与工作目录操作。"""
from .d01_support import group, lesson, observe_project_calls, project_lesson

MODULE_MAIN = """import json
import camp_tools
from camp_tools import add, multiply as times
from camp_tools import *
data = json.load(open('input.json', encoding='utf-8'))
a, b = data['a'], data['b']
print(json.dumps([camp_tools.add(a, b), add(a, b), times(a, b), LABEL], ensure_ascii=False))
"""
MODULE_CODE = "\"\"\"两项营地数值的计算工具。\"\"\"\n" + """__all__ = ['LABEL']
LABEL = '营地工具'
def add(a, b):
    return a + b
def multiply(a, b):
    return a * b
"""
MODULE = lesson("local_module_imports", "两文件模块实验", "d12.module_create d12.from_alias",
    "建立camp_tools.py与main.py。工具模块提供add、multiply和LABEL='营地工具'；主脚本实际使用import、from多成员/as、import *，输出四项JSON：[两次加法结果,乘法结果,LABEL]。",
    "模块就是可导入的.py文件，import camp_tools后通过camp_tools.add调用；from camp_tools import add, multiply as times导入两个成员并给乘法别名。import *一般不推荐，因为名称来源不清；此实验仅识读它，用__all__=['LABEL']限定星号只导入标签。模块不应在导入时主动运行主程序或读取input.json。",
    "# tools.py: def double(x): return x * 2\n# main.py: from tools import double as twice\n# print(twice(3))  # 6",
    ["在独立camp_tools.py中定义函数并return结果。", "main.py从input.json读a、b，用三种导入形式完成四项输出。", "校验器会在另一进程导入camp_tools，直接调用两个函数，不能只在main.py打印答案。"],
    "", [("零", {"a": 0, "b": 0}, [0, 0, 0, "营地工具"]),
         ("正数", {"a": 2, "b": 3}, [5, 5, 6, "营地工具"]),
         ("负数", {"a": -2, "b": 4}, [2, 2, -8, "营地工具"]),
         ("抵消", {"a": 5, "b": -5}, [0, 0, -25, "营地工具"])],
    "node:Import node:ImportFrom", {"a": "第一数", "b": "第二数"})
project_lesson(MODULE,
    {"camp_tools.py": "# 补全两个函数与LABEL。\ndef add(a, b):\n    return 0\ndef multiply(a, b):\n    return 0\nLABEL = ''\n",
     "main.py": "import json\nprint(json.dumps([]))\n"},
    {"camp_tools.py": MODULE_CODE, "main.py": MODULE_MAIN})
BASE_MODULE_EXPECTED = MODULE['spec']['expected']
MODULE['spec']['expected'] = lambda data: BASE_MODULE_EXPECTED(data) + [
    {"id": "module_api", "expected": [data['a']+data['b'], data['a']*data['b'], "营地工具"]},
    {"id": "imports", "expected": True}]
MODULE['spec']['validator'] += """
import ast
import subprocess
import sys
probe = "import json,camp_tools; d=json.load(open('input.json')); print(json.dumps([camp_tools.add(d['a'],d['b']),camp_tools.multiply(d['a'],d['b']),camp_tools.LABEL],ensure_ascii=False))"
run = subprocess.run([sys.executable, '-c', probe], cwd=workspace, capture_output=True, text=True, timeout=5)
try:
    api = json.loads(run.stdout.strip())
except ValueError:
    api = None
expected_api = [input_data['a']+input_data['b'], input_data['a']*input_data['b'], '营地工具']
checks.append({'id':'module_api','expected':expected_api,'actual':api,'passed':run.returncode==0 and api==expected_api})
tree = ast.parse((workspace/'main.py').read_text(encoding='utf-8'))
nodes = list(ast.walk(tree))
plain = any(isinstance(n,ast.Import) and any(a.name=='camp_tools' for a in n.names) for n in nodes)
named = any(isinstance(n,ast.ImportFrom) and n.module=='camp_tools' and any(a.name=='add' for a in n.names) and any(a.name=='multiply' and a.asname=='times' for a in n.names) for n in nodes)
star = any(isinstance(n,ast.ImportFrom) and n.module=='camp_tools' and any(a.name=='*' for a in n.names) for n in nodes)
checks.append({'id':'imports','expected':True,'actual':plain and named and star,'passed':plain and named and star})
"""

OS_CODE = """import json
import os
data = json.load(open('input.json', encoding='utf-8'))
root = os.getcwd()
os.mkdir('survey')
os.chdir('survey')
inside = os.getcwd()
with open('note.txt', 'w', encoding='utf-8') as handle:
    handle.write(data['note'])
os.chdir(root)
os.mkdir('empty_room')
os.rmdir('empty_room')
with open('os_report.json', 'w', encoding='utf-8') as handle:
    json.dump({'root':root, 'inside':inside, 'restored':os.getcwd()}, handle)
print(json.dumps([data['note'], True, True], ensure_ascii=False))
"""
OS = lesson("os_workspace_lab", "换个目录找工具", "d12.os",
    "用os.mkdir建survey，chdir进入并写note.txt，再回原目录；另建空目录empty_room后rmdir删除。写os_report.json保存root/inside/restored三个getcwd结果，最后输出JSON：[note,已回原目录,empty_room已不存在]。",
    "getcwd给出当前工作目录，chdir改变相对路径的基准；必须先保存原目录再进入子目录。mkdir创建一个目录，已存在会FileExistsError；rmdir只删除空目录，不删除文件或非空目录。本实验每组独立工作区，保留survey/note.txt作为真实产物供检查。",
    "import os\noriginal = os.getcwd()\nos.mkdir('scratch')\nos.chdir('scratch')\nos.chdir(original)\nos.rmdir('scratch')",
    ["先root=os.getcwd()，再创建survey并chdir。", "写文件之后os.chdir(root)，empty_room要先建后删。", "报告里inside应是root下的survey；校验器读取真实目录与note.txt，不相信打印成功。"],
    "", [("空文字", {"note": ""}, ["", True, True]), ("中文", {"note": "巡查完成"}, ["巡查完成", True, True]),
         ("换行", {"note": "A\nB"}, ["A\nB", True, True]), ("符号", {"note": "x=3"}, ["x=3", True, True])],
    "call:mkdir call:chdir call:getcwd call:rmdir", {"note": "需要真实写入的文字"})
project_lesson(OS, {"main.py": "import json\nprint(json.dumps([]))\n"}, {"main.py": OS_CODE})
BASE_OS_EXPECTED = OS['spec']['expected']
OS['spec']['expected'] = lambda data: BASE_OS_EXPECTED(data) + [{"id": "filesystem", "expected": [data['note'], True, True]}]
OS['spec']['validator'] += """
try:
    note = (workspace/'survey/note.txt').read_text(encoding='utf-8')
    report = json.loads((workspace/'os_report.json').read_text(encoding='utf-8'))
    from pathlib import Path
    paths_ok = Path(report['root']) == workspace and Path(report['inside']) == workspace/'survey' and Path(report['restored']) == workspace
    actual_files = [note, paths_ok, not (workspace/'empty_room').exists()]
except (OSError, ValueError, KeyError):
    actual_files = None
expected_files = [input_data['note'], True, True]
checks.append({'id':'filesystem','expected':expected_files,'actual':actual_files,'passed':actual_files==expected_files})
"""
observe_project_calls(MODULE, ["add", "multiply"])
observe_project_calls(OS, ["mkdir", "chdir", "getcwd", "rmdir"])
GROUPS = [group("module_workspace_labs", "模块与工作目录实验", [MODULE, OS], "shuffle_sample_contract")]
