"""真实标准输入和交互式帮助查询。"""
from .d01_support import group, lesson, observe_project_calls, project_lesson

INPUT = lesson("stdin_geometry", "标准输入计算站", "d02.input d02.input_formula d09.input_branch",
    "在 main.py 用两次 input 读取长与宽，转float，输出 JSON：[面积, 周长, 相等/长边多/宽边多, 差的绝对值]。",
    "input(prompt) 会打印提示，并从进程标准输入读取一行，结果始终是字符串。本题标准输入面板提供两行数字，先转 float 再计算。矩形面积为长乘宽、周长为两边和乘2；比较用 ==，分支分别处理相等及两种大小关系。最后一行只打印 JSON，提示可以单独 print。",
    "# 标准输入两行：5 和 2\na = float(input())\nb = float(input())\nprint(a * b, 2 * (a + b))  # 10.0 14.0",
    ["用 input() 取两行，不要读取游戏变量替代标准输入。", "相等输出‘相等’，长大输出‘长边多’，否则‘宽边多’。", "json.dumps([length*width, 2*(length+width), relation, abs(length-width)], ensure_ascii=False)。"],
    "", [("零边", {"length": 0, "width": 0}, [0.0, 0.0, "相等", 0.0]),
         ("长边", {"length": 4, "width": 2}, [8.0, 12.0, "长边多", 2.0]),
         ("宽边", {"length": 1.5, "width": 3}, [4.5, 9.0, "宽边多", 1.5]),
         ("正方形", {"length": 2, "width": 2}, [4.0, 8.0, "相等", 0.0])],
    "call:input call:float node:If", {"length": "第一行长度", "width": "第二行宽度"})
project_lesson(INPUT, {"main.py": "import json\n# 用两次 input 读取并计算。\nprint(json.dumps([]))\n"},
    {"main.py": "import json\nprint('输入长度与宽度（各一行）')\nlength = float(input())\nwidth = float(input())\nif length == width:\n    relation = '相等'\nelif length > width:\n    relation = '长边多'\nelse:\n    relation = '宽边多'\nprint(json.dumps([length * width, 2 * (length + width), relation, abs(length - width)], ensure_ascii=False))\n"},
    stdin="4\n2\n", case_stdin=["0\n0\n", "4\n2\n", "1.5\n3\n", "2\n2\n"])

HELP = lesson("builtin_help_lab", "内置帮助检索", "d02.builtin_discovery",
    "实际调用 help('keywords')、help(str) 与 dir(str)；最后输出 JSON：[查找的成员是否存在, 关键字帮助是否含return, str帮助是否含split]。",
    "print、len、help、dir 是内置名称，无需导入它们。dir(str) 列出字符串类型的成员名，help(str) 给出类型和方法说明；help('keywords') 列出关键字，必须传字符串。项目用 redirect_stdout 临时收集帮助文字，避免长文淹没结果；这不改变 help 的真实执行。查帮助用于发现 API，仍应自己验证边界。",
    "print('strip' in dir(str))  # True\nhelp('keywords')  # 输出真实关键字列表",
    ["用 io.StringIO 和 contextlib.redirect_stdout 捕获两次 help 的输出。", "成员查询使用 input.json 中的 member；另外查询两段帮助中固定文字。", "输出 [member in dir(str), 'return' in key_help, 'split' in str_help] 的 JSON。"],
    "", [("存在成员", {"member": "upper"}, [True, True, True]), ("不存在成员", {"member": "missing_method"}, [False, True, True]),
         ("空查询", {"member": ""}, [False, True, True]), ("特殊成员", {"member": "__len__"}, [True, True, True])],
    "call:help call:dir", {"member": "待查询的字符串成员名"})
project_lesson(HELP, {"main.py": "import json\nprint(json.dumps([]))\n"},
    {"main.py": "import contextlib\nimport io\nimport json\ndata = json.load(open('input.json', encoding='utf-8'))\nkeys, strings = io.StringIO(), io.StringIO()\nwith contextlib.redirect_stdout(keys):\n    help('keywords')\nwith contextlib.redirect_stdout(strings):\n    help(str)\nprint(json.dumps([data['member'] in dir(str), 'return' in keys.getvalue(), 'split' in strings.getvalue()]))\n"})

observe_project_calls(INPUT, ["input"])
observe_project_calls(HELP, ["help:keywords", "help:str", "dir"])
GROUPS = [group("input_and_help", "真实输入与帮助实验", [INPUT, HELP], "minimum_arguments")]
