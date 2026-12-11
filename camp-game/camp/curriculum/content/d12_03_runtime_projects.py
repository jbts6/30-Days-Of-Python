"""进程参数、退出状态与输入驱动的生成器。"""
from .d01_support import group, lesson, observe_project_calls, project_lesson

WORKER = """import json
import sys
from pathlib import Path
value = int(sys.argv[1])
status = int(sys.argv[2])
print(json.dumps([value * 2, Path(sys.argv[0]).name == 'worker.py', len(sys.argv), sys.maxsize > 0, 2**100 > sys.maxsize, bool(sys.version), any(Path(p or '.').resolve() == Path.cwd() for p in sys.path)]))
sys.exit(status)
"""
DRIVER = """import json
import subprocess
import sys
data = json.load(open('input.json', encoding='utf-8'))
run = subprocess.run([sys.executable, 'worker.py', str(data['value']), str(data['exit_code'])], capture_output=True, text=True, check=False)
print(json.dumps([json.loads(run.stdout), run.returncode]))
"""
RUNTIME = lesson("sys_process_lab", "进程参数与退出码", "d12.argv d12.sys_runtime",
    "worker.py从sys.argv读取value与exit_code，输出JSON：[value*2,脚本名是否worker.py,argv长度,maxsize>0,2**100>maxsize,version非空,path包含当前目录]，然后sys.exit(exit_code)。main.py实际启动worker并输出[worker结果,退出码]。",
    "sys.argv[0]是脚本路径，其后才是命令行实参，实参仍是字符串。sys.exit给进程返回状态码，0代表成功，非0常表示失败；父进程用returncode观察。sys.maxsize是平台容器索引等使用的上限，不是Python整数的最大值；整数可以更大。sys.version描述解释器，sys.path是模块搜索路径，不等于操作系统PATH。",
    "# python worker.py 6 0\n# worker中的sys.argv依次为脚本名、'6'、'0'\n# sys.exit(3)令父进程读到returncode=3",
    ["worker把argv[1]和argv[2]转int，先输出后exit。", "main用subprocess.run的参数列表启动，不用shell拼接。", "父进程check=False才能收集非零退出；校验器还会直接再运行worker确认真实退出。"],
    "", [("成功零", {"value": 0, "exit_code": 0}, [[0, True, 3, True, True, True, True], 0]),
         ("成功正数", {"value": 4, "exit_code": 0}, [[8, True, 3, True, True, True, True], 0]),
         ("失败码", {"value": -2, "exit_code": 3}, [[-4, True, 3, True, True, True, True], 3]),
         ("其他失败码", {"value": 5, "exit_code": 7}, [[10, True, 3, True, True, True, True], 7])],
    "call:exit node:Subscript", {"value": "命令行数值", "exit_code": "进程退出码"})
project_lesson(RUNTIME, {"main.py": "import json\nprint(json.dumps([]))\n", "worker.py": "print('[]')\n"},
               {"main.py": DRIVER, "worker.py": WORKER})
BASE_RUNTIME = RUNTIME['spec']['expected']
RUNTIME['spec']['expected'] = lambda data: BASE_RUNTIME(data) + [{"id": "process", "expected": BASE_RUNTIME(data)[0]['expected']}]
RUNTIME['spec']['validator'] += """
import subprocess
import sys
run = subprocess.run([sys.executable, 'worker.py', str(input_data['value']), str(input_data['exit_code'])], cwd=workspace, capture_output=True, text=True, timeout=5)
try:
    actual_process = [json.loads(run.stdout), run.returncode]
except ValueError:
    actual_process = None
checks.append({'id':'process','expected':expected,'actual':actual_process,'passed':actual_process==expected})
"""

GENERATOR = """import json
import random
import string
length = int(input())
count = int(input())
data = json.load(open('input.json', encoding='utf-8'))
rng = random.Random(data['seed_value'])
def make_id(size):
    return ''.join(rng.choice(string.ascii_letters + string.digits) for _ in range(size))
ids = [make_id(length) for _ in range(count)]
rgb = [tuple(rng.randint(0, 255) for _ in range(3)) for _ in range(count)]
hex_colors = ['#' + ''.join(rng.choice('0123456789abcdef') for _ in range(6)) for _ in range(count)]
with open('generated.json', 'w', encoding='utf-8') as handle:
    json.dump({'ids':ids, 'rgb':rgb, 'hex':hex_colors}, handle)
print(json.dumps([count, length, count, count]))
"""
GENERATORS = lesson("random_generation_lab", "输入驱动随机生成", "d12.generators",
    "用input读取ID长度与生成数量（两行），生成该数量的字母数字ID、RGB三元组和#加六位小写hex颜色。将{'ids':...,'rgb':...,'hex':...}写入generated.json，最后输出JSON：[数量,长度,RGB数量,hex数量]。",
    "生成器先明确形状契约，再选择字符池与范围。ID使用ascii_letters+digits，允许重复，不承诺唯一；RGB每通道为0到255整数，hex为#后六位十六进制字符。Random(seed_value)固定实验，输入控制length与count；零数量得到三组空列表，零长度ID是空字符串。校验器读取真实文件中的每个值，不只看打印的数量。",
    "import random\nrng = random.Random(9)\ncolor = tuple(rng.randint(0, 255) for _ in range(3))\nprint(len(color))  # 3",
    ["length=int(input())，count=int(input())；种子从input.json读取。", "用函数生成一个ID，再循环count次；RGB循环3次，hex循环6次。", "json.dump保存实际对象；检查ASCII字符和每个通道范围。"],
    "", [("无输出", {"length": 4, "count": 0, "seed_value": 0}, [0, 4, 0, 0]),
         ("零长度", {"length": 0, "count": 2, "seed_value": 1}, [2, 0, 2, 2]),
         ("短ID", {"length": 3, "count": 2, "seed_value": 2}, [2, 3, 2, 2]),
         ("长ID", {"length": 12, "count": 3, "seed_value": 3}, [3, 12, 3, 3])],
    "call:input call:choice call:randint node:FunctionDef", {"length": "输入第一行ID长度", "count": "输入第二行数量", "seed_value": "随机种子"})
project_lesson(GENERATORS, {"main.py": "import json\nprint(json.dumps([]))\n"}, {"main.py": GENERATOR}, stdin="3\n2\n",
               case_stdin=["4\n0\n", "0\n2\n", "3\n2\n", "12\n3\n"])
BASE_GENERATOR = GENERATORS['spec']['expected']
GENERATORS['spec']['expected'] = lambda data: BASE_GENERATOR(data) + [{"id": "generated_shapes", "expected": [True, True, True]}]
GENERATORS['spec']['validator'] += """
import string
import re
try:
    generated = json.loads((workspace/'generated.json').read_text(encoding='utf-8'))
    count, length = input_data['count'], input_data['length']
    ids, rgb, colors = generated['ids'], generated['rgb'], generated['hex']
    id_ok = len(ids)==count and all(isinstance(value,str) and len(value)==length and all(c in string.ascii_letters+string.digits for c in value) for value in ids)
    rgb_ok = len(rgb)==count and all(isinstance(value,list) and len(value)==3 and all(type(c) is int and 0<=c<=255 for c in value) for value in rgb)
    hex_ok = len(colors)==count and all(isinstance(value,str) and re.fullmatch(r'#[0-9a-f]{6}',value) for value in colors)
    shapes = [bool(id_ok), bool(rgb_ok), bool(hex_ok)]
except (OSError, ValueError, KeyError, TypeError):
    shapes = None
checks.append({'id':'generated_shapes','expected':[True,True,True],'actual':shapes,'passed':shapes==[True,True,True]})
"""
observe_project_calls(GENERATORS, lambda data: ["input"] + (["choice", "randint"] if data['count'] else []))
GROUPS = [group("runtime_generation_labs", "进程与生成器实验", [RUNTIME, GENERATORS], "os_workspace_lab")]
