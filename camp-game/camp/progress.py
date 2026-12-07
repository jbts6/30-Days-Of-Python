"""纯状态规则；运行成功、目标达标与修复完成分别判断。"""
import ast
from copy import deepcopy
import hashlib
import uuid

from .catalog import LESSONS, material_map
from .greenhouse import GREENHOUSE_TARGETS, change_conditions, initial_conditions, opened_targets


def initial_save():
    """创建包含温室初始条件的完整存档，不写入任何文件。"""
    return {
        "schema_version": 2, "content_version": 1, "generation": uuid.uuid4().hex,
        "selected": "robot", "inspected": [], "inventory": [],
        "installed": [], "completed": [], "ready": {},
        "hints": {key: 0 for key in LESSONS},
        "drafts": {key: {"code": item["seed"], "revision": 0} for key, item in LESSONS.items()},
        "greenhouse": initial_conditions(),
    }


def source_digest(code):
    """将任务目标与精确的源码版本绑定。"""
    return hashlib.sha256(code.encode("utf-8")).hexdigest()


def ensure_open(save, target):
    """检查已知设施以及各章的开放顺序。"""
    if target not in LESSONS:
        raise ValueError("找不到这处设施。")
    if target != "robot" and "robot" not in save["completed"]:
        raise ValueError("先唤醒工作台上的小灯，它会陪你继续探索。")
    if target not in opened_targets(save, LESSONS):
        if target == "water":
            raise ValueError("先叫醒小灯、点亮路灯并修好广播，再一起进入温室。")
        raise ValueError("先完成温室里前一段实验，再继续这段实验。")


def prepared(save, target):
    """设施已经查看，且所需物件均已装好。"""
    return target in save["inspected"] and all(
        f"{target}:{m['id']}" in save["installed"] for m in LESSONS[target]["materials"]
    )


def apply_action(save, action):
    """验证并返回动作之后的新状态，失败不修改传入状态。"""
    if not isinstance(action, dict):
        raise ValueError("动作格式不正确。")
    kind, target = action.get("type"), action.get("target")
    allowed = {"type", "target", "water_level", "temperature", "prediction"} if kind == "experiment" else {"type", "target", "item"}
    if set(action) - allowed:
        raise ValueError("动作格式不正确。")
    if not isinstance(target, str) or not isinstance(kind, str):
        raise ValueError("请指定操作和设施。")
    if target == "toolbox":
        if kind != "inspect" or "robot" not in save["inspected"]:
            raise ValueError("先查看工作台上的机器人，再打开旁边的工具箱。")
    else:
        ensure_open(save, target)
    result = deepcopy(save)
    if kind == "experiment":
        change_conditions(result, action)
    elif kind == "inspect":
        if target not in result["inspected"]:
            result["inspected"].append(target)
    elif kind == "select":
        result["selected"] = target
    elif kind == "collect":
        _collect(result, target, action.get("item"))
    elif kind == "install":
        _install(result, target, action.get("item"))
    elif kind == "activate":
        _activate(result, target)
    elif kind == "hint":
        result["hints"][target] = min(len(LESSONS[target]["hints"]), result["hints"][target] + 1)
    else:
        raise ValueError("不认识这个操作，请刷新网页后重试。")
    return result


def _collect(save, target, item):
    if not isinstance(item, str) or material_map().get(item) != target:
        raise ValueError("这里没有这件物品。")
    source = "toolbox" if target == "robot" else target
    if source not in save["inspected"]:
        raise ValueError("先查看物件所在的位置。")
    if item not in save["inventory"] and f"{target}:{item}" not in save["installed"]:
        save["inventory"].append(item)


def _install(save, target, item):
    if not isinstance(item, str) or material_map().get(item) != target:
        raise ValueError("这件物品装不到这里。选择对应物件，再点击安装位置。")
    if f"{target}:{item}" in save["installed"]:
        return
    if item not in save["inventory"] or target not in save["inspected"]:
        raise ValueError("先查看设施、取出物件，再安装到插槽。")
    save["inventory"].remove(item)
    save["installed"].append(f"{target}:{item}")


def _activate(save, target):
    if target in save["completed"]:
        return
    if not prepared(save, target):
        raise ValueError("先把需要的物件装好，再试用这处设施。")
    if target not in save["ready"]:
        raise ValueError("先运行代码，让设备通过检查，再按下开关。")
    save["completed"].append(target)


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
    if number != 5:
        difference = f"还差 {5 - number:g}" if number < 5 else f"多了 {number - 5:g}"
        return False, f"检测到 {number:g} 格，目标是 5 格，{difference} 格。"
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


def _radio_judgment(tree, output):
    assignments = sorted((n for n in ast.walk(tree) if isinstance(n, ast.Assign)
                          and any(isinstance(t, ast.Name) and t.id == "camp_name" for t in n.targets)),
                         key=lambda n: (n.lineno, n.col_offset))
    value = assignments[-1].value if assignments else None
    name = value.value if isinstance(value, ast.Constant) and isinstance(value.value, str) else ""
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


def apply_run(save, lesson, code, stdout, exit_code, generation, experiment=None):
    """仅将当前代次、当前草稿的有效结果记为可现场试用。"""
    if generation != save["generation"] or lesson not in LESSONS:
        return save
    if save["drafts"][lesson]["code"] != code:
        return save
    result = deepcopy(save)
    achieved = experiment.get("passed") is True if lesson in GREENHOUSE_TARGETS and experiment else judge(lesson, code, stdout)[0]
    if exit_code == 0 and prepared(save, lesson) and achieved:
        proof = {
            "revision": save["drafts"][lesson]["revision"],
            "code_hash": source_digest(code), "output": stdout.strip(),
        }
        if lesson in GREENHOUSE_TARGETS:
            proof.update(experiment_revision=experiment["revision"], checks=deepcopy(experiment["checks"]))
        result["ready"][lesson] = proof
    else:
        result["ready"].pop(lesson, None)
    return result
