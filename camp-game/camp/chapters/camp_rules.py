"""第一章学习目标；实际执行由容器负责。"""
import ast

LAMP_POWER = 5


def judge(lesson, code, stdout):
    """返回学习目标是否达标及具体原因；AST 不充当执行隔离。"""
    try:
        tree = ast.parse(code)
    except (SyntaxError, ValueError, RecursionError):
        return False, "先按 Python 的报错修好代码，再检查设备目标。"
    output = stdout.strip()
    if lesson == "robot":
        return _robot_judgment(tree, output)
    if lesson == "lamp":
        return _lamp_judgment(tree, output)
    if lesson == "radio":
        return _radio_judgment(tree, output)
    return False, "找不到这项学习目标，请重新打开维修手记。"


def _robot_judgment(tree, output):
    if output == "你好，小灯":
        return False, "这是原来的问候。把引号里的文字换成你想对小灯说的话，再运行一次。"
    has_print = any(isinstance(n, ast.Call) and isinstance(n.func, ast.Name)
                    and n.func.id == "print" for n in ast.walk(tree))
    has_words = any(isinstance(n, ast.Constant) and isinstance(n.value, str)
                    and len(n.value.strip()) >= 2 for n in ast.walk(tree))
    passed = has_print and has_words and 2 <= len(output) <= 160 and not any(ord(c) < 32 for c in output)
    return passed, "" if passed else "用 print 显示一句你想对小灯说的话，写 2–160 个字，先放在同一行里。"


def _constant_int(node):
    if isinstance(node, ast.Constant) and type(node.value) is int:
        return node.value
    if isinstance(node, ast.BinOp) and isinstance(node.op, (ast.Add, ast.Sub)):
        left, right = _constant_int(node.left), _constant_int(node.right)
        if left is not None and right is not None:
            return left + right if isinstance(node.op, ast.Add) else left - right
    return None


def _lamp_judgment(tree, output):
    if not output:
        return False, "设备没有收到读数。用 print 把总电量显示出来。"
    try:
        number = float(output)
    except ValueError:
        return False, "设备需要一个电量数字。用 print 显示两块电池的总电量。"
    if number != LAMP_POWER:
        difference = f"还差 {LAMP_POWER - number:g}" if number < LAMP_POWER else f"多了 {number - LAMP_POWER:g}"
        return False, f"检测到 {number:g} 格，目标是 {LAMP_POWER} 格，{difference} 格。"
    additions = [n for n in ast.walk(tree) if isinstance(n, ast.BinOp)
                 and isinstance(n.op, ast.Add) and isinstance(n.left, ast.Name)
                 and isinstance(n.right, ast.Name) and n.left.id != n.right.id]
    if not additions:
        return False, "电量算对了！这次请用两个变量分别记下两块电池，再把变量相加。"
    values = {}
    try:
        for node in sorted((n for n in ast.walk(tree) if isinstance(n, ast.Assign)), key=lambda n: (n.lineno, n.col_offset)):
            for target in node.targets:
                if isinstance(target, ast.Name):
                    values[target.id] = _constant_int(node.value)
    except RecursionError:
        return False, "电池的数值写得太复杂了，先分别用 2 和 3 记录标签上的电量。"
    if any({values.get(n.left.id), values.get(n.right.id)} == {2, 3} for n in additions):
        return True, ""
    return False, "变量的值要和电池标签一致：一块 2 格，一块 3 格。"


def _camp_name(tree):
    assignments = sorted((n for n in ast.walk(tree) if isinstance(n, ast.Assign)
                          and any(isinstance(t, ast.Name) and t.id == "camp_name" for t in n.targets)),
                         key=lambda n: (n.lineno, n.col_offset))
    value = assignments[-1].value if assignments else None
    return value.value if isinstance(value, ast.Constant) and isinstance(value.value, str) else ""


def radio_sign(code, output):
    """用已验证的广播草稿和真实输出生成路牌内容。"""
    return {"name": _camp_name(ast.parse(code)), "welcome": output}


def valid_sign(sign):
    """校验路牌的存档形状和文本长度。"""
    return (
        isinstance(sign, dict) and set(sign) == {"name", "welcome"}
        and isinstance(sign["name"], str) and 1 <= len(sign["name"]) <= 24
        and isinstance(sign["welcome"], str) and 2 <= len(sign["welcome"]) <= 80
        and sign["name"] in sign["welcome"]
    )


def _radio_judgment(tree, output):
    name = _camp_name(tree)
    if name in ("未命名", "未命名营地"):
        return False, "先把‘未命名营地’改成你取的名字。"
    if not 1 <= len(name) <= 24 or not name.strip() or any(ord(c) < 32 for c in name):
        return False, "把营地名字放进 camp_name 的引号里，写 1–24 个字，不要换行。"
    joined = any(isinstance(n, ast.BinOp) and isinstance(n.op, ast.Add)
                 and any(isinstance(part, ast.Name) and part.id == "camp_name" for part in (n.left, n.right))
                 for n in ast.walk(tree))
    if not joined and any(isinstance(n, ast.JoinedStr) for n in ast.walk(tree)):
        return False, "f 字符串也能做到。这一关先练习用 + 把文字接起来。"
    if not joined or name not in output:
        return False, "广播里没有听到营地的名字。用 + 把 camp_name 接进欢迎词。"
    if not 2 <= len(output) <= 80:
        return False, "把欢迎词控制在 2–80 个字，让来访的人能清楚地听完。"
    return True, ""

