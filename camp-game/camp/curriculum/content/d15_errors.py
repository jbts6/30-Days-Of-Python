"""把错误类型、出错位置与业务修复连起来。"""
from .d15_support import group, lesson

SYNTAX = lesson("repair_syntax_names", "故障纸条与正确程序", "d15.syntax_error d15.name_error",
    "分别compile两张坏纸条并捕获SyntaxError，记录[类型,lineno]；写正确循环计算1到count的和。另读取拼错的misspelled_count，再exec('saved=total\\ntotal=1',{})观察先用后定义，捕获两次NameError。输出[语法诊断列表,两个名称错误类型,总和]。",
    "语法错误发生在执行前，箭头附近可能缺冒号、括号或引号；先看文件名与行号，再检查该行前后。compile(text, filename, 'exec') 允许把坏程序作为数据检查，不让整关无法启动。NameError 发生在执行时：名称拼错、尚未定义都会导致查找失败。修复要统一变量名并先赋值，不能把错误消息当计算结果。",
    "try:\n    compile('if True print(7)', '<note>', 'exec')\nexcept SyntaxError as error:\n    print(error.lineno)  # 1\ncount = 3\nprint(count)",
    ["对两个字符串各用一次compile；except SyntaxError as error可读取lineno。", "两个独立try分别观察拼错和先用后定义，exec传空字典避免借用外部total。", "正确版本先定义total=0，再用带冒号的for累加，最后完整闭合print；这同时修复定义顺序与语法。"],
    r"""errors = []
for source in [broken_a, broken_b]:
    try:
        compile(source, '<note>', 'exec')
    except SyntaxError as error:
        errors.append([type(error).__name__, error.lineno])
try:
    misspelled_count
except NameError as error:
    name_error = type(error).__name__
try:
    exec('saved=total\ntotal=1',{})
except NameError as error:
    order_error = type(error).__name__
total = 0
for number in range(1, count + 1):
    total += number
result = [errors, [name_error,order_error], total]
print(repr(result))""",
    [("缺冒号与括号", {"broken_a": "if True\n    pass", "broken_b": "print(3", "count": 3}, [[['SyntaxError', 1], ['SyntaxError', 1]], ['NameError','NameError'], 6]),
     ("第二行错误", {"broken_a": "x=1\nif x\n    pass", "broken_b": "x='open", "count": 0}, [[['SyntaxError', 2], ['SyntaxError', 1]], ['NameError','NameError'], 0]),
     ("缺引号", {"broken_a": "x='hello", "broken_b": "x=(2+4", "count": 1}, [[['SyntaxError', 1], ['SyntaxError', 1]], ['NameError','NameError'], 1]),
     ("循环错误", {"broken_a": "for x in []\n    pass", "broken_b": "x=1\nprint(2", "count": 5}, [[['SyntaxError', 1], ['SyntaxError', 2]], ['NameError','NameError'], 15])], "call:compile node:Try node:For")

BOUNDS = lesson("repair_lookup_errors", "边界与缺失登记", "d15.index_error d15.key_error d15.attribute_error",
    "对 readings[index]、stock[key]、text.uper() 各捕获对应错误；越界返回'越界'，缺键返回'缺键'，错误方法改用 upper。输出三项列表。",
    "列表合法正索引从0到长度减1，负索引从-1到负长度；空列表没有合法索引。字典缺键报 KeyError，和列表越界的 IndexError 不同。AttributeError 表示对象没有指定成员，字符串方法是 upper 而不是 uper。每个 try 只包围一个可能失败的操作，让修复与失败来源对应。",
    "try:\n    value = [8][2]\nexcept IndexError:\n    value = '越界'\nprint('hi'.upper())  # HI",
    ["分别捕获 IndexError、KeyError，不要返回同一种错误。", "先调用 text.uper()，在 AttributeError 分支改为 text.upper()。", "三项依次为序列读取、字典读取、修复后的大写字符串。"],
    """try:
    first = readings[index]
except IndexError:
    first = '越界'
try:
    second = stock[key]
except KeyError:
    second = '缺键'
try:
    third = text.uper()
except AttributeError:
    third = text.upper()
result = [first, second, third]
print(repr(result))""",
    [("正常查找", {"readings": [2, 5], "index": 1, "stock": {"a": 3}, "key": "a", "text": "hello"}, [5, 3, 'HELLO']),
     ("空列表缺键", {"readings": [], "index": 0, "stock": {}, "key": "a", "text": ""}, ['越界', '缺键', '']),
     ("负索引", {"readings": [7, 9], "index": -1, "stock": {"A": 1}, "key": "a", "text": "Hi"}, [9, '缺键', 'HI']),
     ("超过负边界", {"readings": [1], "index": -2, "stock": {"a": 0}, "key": "a", "text": "营地x"}, ['越界', 0, '营地X'])], "node:Try call:upper")

VALUES = lesson("repair_value_errors", "数值故障分诊", "d15.type_error d15.value_error d15.zero_division_error",
    "先尝试 raw+1 并捕获 TypeError，再计算(int(raw)+1)/divisor。输出 [诊断, 结果]；转换失败为['ValueError',None]，除零为['ZeroDivisionError',None]，成功诊断保留'TypeError'。",
    "TypeError 是操作不接受当前类型，例如字符串与整数相加；ValueError 是类型可接受但内容不合法，例如 int('雨')；ZeroDivisionError 是除数为零。本关 raw 始终是字符串。修复时先显式转换，保留无效文字与零分母两种业务反馈。不要用裸 except 把所有错误隐藏成同一个结果。",
    "try:\n    print(int('12') / 3)  # 4.0\nexcept (ValueError, ZeroDivisionError):\n    print('无法计算')",
    ["先尝试raw+1并捕获TypeError，再开始实际计算。", "int转换和除法放在另一个try，分别捕获ValueError和ZeroDivisionError。", "成功分支第一个字段仍是最初捕获的TypeError名称。"],
    """try:
    raw + 1
except TypeError as error:
    diagnosis = type(error).__name__
try:
    result = [diagnosis, (int(raw) + 1) / divisor]
except ValueError:
    result = ['ValueError', None]
except ZeroDivisionError:
    result = ['ZeroDivisionError', None]
print(repr(result))""",
    [("正整数", {"raw": "5", "divisor": 2}, ['TypeError', 3.0]), ("零分母", {"raw": "4", "divisor": 0}, ['ZeroDivisionError', None]),
     ("非法内容", {"raw": "雨", "divisor": 2}, ['ValueError', None]), ("负数", {"raw": "-3", "divisor": 4}, ['TypeError', -0.5])], "node:Try call:int")

IMPORTS = lesson("repair_import_errors", "导入与成员分诊", "d15.import_error d15.module_not_found",
    "importlib.import_module(module) 成功诊断为'正常'，失败记录 ModuleNotFoundError；再正确导入math。尝试from math import missing_member并捕获ImportError。输出 [模块诊断, 成员错误类型, math.isqrt(number)]。",
    "ModuleNotFoundError 表示模块搜索失败：先核对拼写，再核对当前解释器及其pip，不能见到导入错误就随意安装包。ImportError还可能是模块存在但成员不存在；本关math是标准库，missing_member并不存在。真实隔离环境中未安装依赖的情形将在‘独立环境与依赖’项目亲手验证。",
    "import importlib\nmath = importlib.import_module('math')\nprint(math.isqrt(30))  # 5\n# from math import missing_member 会报 ImportError",
    ["模块导入单独放在try；成功时诊断为'正常'。", "后面始终import math，使用exec尝试错误成员导入并捕获ImportError。", "用math.isqrt(number)计算整数平方根。"],
    """import importlib
try:
    importlib.import_module(module)
    diagnosis = '正常'
except ModuleNotFoundError:
    diagnosis = 'ModuleNotFoundError'
import math
try:
    exec('from math import missing_member')
except ImportError as error:
    member_error = type(error).__name__
result = [diagnosis, member_error, math.isqrt(number)]
print(repr(result))""",
    [("拼错模块", {"module": "maht", "number": 9}, ['ModuleNotFoundError', 'ImportError', 3]),
     ("正确模块", {"module": "math", "number": 20}, ['正常', 'ImportError', 4]),
     ("未提供模块", {"module": "camp_missing_dependency_xyz", "number": 0}, ['ModuleNotFoundError', 'ImportError', 0]),
     ("另一个标准库", {"module": "json", "number": 99}, ['正常', 'ImportError', 9])], "call:import_module call:isqrt node:Try")

GROUPS = [group("error_diagnosis", "故障诊断实验室", [SYNTAX, BOUNDS, VALUES, IMPORTS])]
