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


def goal_met(lesson, code, stdout):
    """只判断学习目标；AST 用于判题，不充当安全隔离。"""
    try:
        tree = ast.parse(code)
    except (SyntaxError, ValueError, RecursionError):
        return False
    if lesson == "robot":
        output = stdout.strip()
        has_print = any(isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == "print" for n in ast.walk(tree))
        has_words = any(isinstance(n, ast.Constant) and isinstance(n.value, str) and len(n.value.strip()) >= 2 for n in ast.walk(tree))
        return has_print and has_words and 2 <= len(output) <= 160 and output != "你好，小灯" and not any(ord(c) < 32 for c in output)
    if lesson == "lamp":
        values = {
            target.id: node.value.value
            for node in ast.walk(tree) if isinstance(node, ast.Assign)
            and isinstance(node.value, ast.Constant) and type(node.value.value) is int
            for target in node.targets if isinstance(target, ast.Name)
        }
        addition = any(
            isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add)
            and isinstance(node.left, ast.Name) and isinstance(node.right, ast.Name)
            and {node.left.id, node.right.id} == {"battery_a", "battery_b"}
            for node in ast.walk(tree)
        )
        return values.get("battery_a") == 2 and values.get("battery_b") == 3 and addition and stdout.strip() == "5"
    if lesson == "radio":
        return _radio_goal(tree, stdout)
    return False


def _radio_goal(tree, stdout):
    names = [
        node.value.value for node in ast.walk(tree)
        if isinstance(node, ast.Assign) and isinstance(node.value, ast.Constant)
        and isinstance(node.value.value, str)
        and any(isinstance(t, ast.Name) and t.id == "camp_name" for t in node.targets)
    ]
    if not names:
        return False
    name = names[-1].strip()
    joined = any(isinstance(n, ast.BinOp) and isinstance(n.op, ast.Add) for n in ast.walk(tree))
    uses_name = any(isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load) and n.id == "camp_name" for n in ast.walk(tree))
    return (
        joined and uses_name and 1 <= len(name) <= 24 and name != "未命名"
        and not any(ord(c) < 32 for c in name)
        and stdout.strip() == "欢迎来到" + name + "营地！"
    )


def apply_run(save, lesson, code, stdout, exit_code, generation, experiment=None):
    """仅将当前代次、当前草稿的有效结果记为可现场试用。"""
    if generation != save["generation"] or lesson not in LESSONS:
        return save
    if save["drafts"][lesson]["code"] != code:
        return save
    result = deepcopy(save)
    achieved = experiment.get("passed") is True if lesson in GREENHOUSE_TARGETS and experiment else goal_met(lesson, code, stdout)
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
