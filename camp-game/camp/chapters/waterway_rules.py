"""水渠公开输入、语法目标和输出规则。"""
import ast
from copy import deepcopy

TARGETS = ("route", "patrol", "gates", "reservoir")
POINTS = ("取水口", "石桥", "水车")
PREREQUISITES = {"route": ("shade",), "patrol": ("route",), "gates": ("patrol",), "reservoir": ("gates",)}


def initial_state():
    """提供明确可见、不会立即满足全部目标的起始条件。"""
    return {"checkpoints": list(POINTS), "start_index": 1, "gate_count": 3,
            "initial_water": 20, "target_water": 60, "flow": 10, "revision": 0}


def validate_state(state):
    """仅允许三处地点排列及有界整数读数。"""
    if not isinstance(state, dict) or set(state) != set(initial_state()):
        raise ValueError("水渠条件不完整。")
    route = state["checkpoints"]
    if not isinstance(route, list) or len(route) != 3 or any(type(p) is not str for p in route) or set(route) != set(POINTS):
        raise ValueError("巡检路线必须包含取水口、石桥、水车，且各出现一次。")
    for key, low, high in (("start_index", 0, 2), ("gate_count", 2, 5), ("initial_water", 0, 40),
                           ("target_water", 50, 90), ("flow", 10, 10), ("revision", 0, 2**53 - 1)):
        if type(state[key]) is not int or not low <= state[key] <= high:
            raise ValueError("水渠读数超出可调范围。")
    return state


def change_state(save, action):
    """更新一组完整条件并使此前的本章结果失效。"""
    previous = save["chapters"]["waterway"]
    keys = set(initial_state()) - {"revision"}
    if set(action) != keys | {"type", "target"}:
        raise ValueError("请提交完整的水渠条件。")
    state = {key: deepcopy(action[key]) for key in keys}
    state["revision"] = previous["revision"]
    validate_state(state)
    if state != previous:
        state["revision"] += 1
        validate_state(state)
        save["chapters"]["waterway"] = state
        for target in TARGETS:
            save["ready"].pop(target, None)


def public_cases(target, state):
    """当前条件在首位，后面是界面预先公开的变化条件。"""
    if target == "route":
        current = {"checkpoints": state["checkpoints"], "start_index": state["start_index"]}
        extra = [{"checkpoints": list(POINTS), "start_index": i} for i in (0, 1, 2)]
    elif target == "patrol":
        current = {"checkpoints": state["checkpoints"]}
        extra = [{"checkpoints": list(POINTS)}, {"checkpoints": list(reversed(POINTS))}, {"checkpoints": [POINTS[1], POINTS[2], POINTS[0]]}]
    elif target == "gates":
        current = {"gate_count": state["gate_count"]}
        extra = [{"gate_count": n} for n in (2, 3, 5)]
    else:
        current = {key: state[key] for key in ("initial_water", "target_water", "flow")}
        extra = [{"initial_water": n, "target_water": goal, "flow": 10} for n, goal in ((0, 50), (20, 60), (40, 55))]
    cases = []
    for case in [current, *extra]:
        if case not in cases:
            cases.append(deepcopy(case))
    return cases


def expected_output(target, values):
    """根据可见规则生成每组期望输出。"""
    if target == "route":
        return values["checkpoints"][values["start_index"]]
    if target == "patrol":
        return "\n".join(values["checkpoints"])
    if target == "gates":
        return "\n".join(str(n) for n in range(1, values["gate_count"] + 1))
    water, values_out = values["initial_water"], []
    while water < values["target_water"]:
        water += values["flow"]
        values_out.append(str(water))
    return "\n".join(values_out)


def rule_error(target, code):
    """语法用于教学目标，执行隔离仍由容器承担。"""
    try:
        tree = ast.parse(code)
    except (SyntaxError, ValueError, RecursionError):
        return "先检查 Python 指出的冒号、括号和缩进，再重试。"
    nodes = list(ast.walk(tree))
    if not any(isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == "print" for n in nodes):
        return "用 print 显示每一步的结果，场景才能看见你的指令。"
    forbidden = (ast.Import, ast.ImportFrom, ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)
    if any(isinstance(n, forbidden) for n in nodes):
        return "这一章先练习列表与循环，函数、模块和类在后续章节再使用。"
    kinds = {"route": ast.Subscript, "patrol": ast.For, "gates": ast.For, "reservoir": ast.While}
    if not any(isinstance(n, kinds[target]) for n in nodes):
        return {"route": "用方括号和索引取出当前要求的地点。", "patrol": "用 for 逐项处理路线，固定打印不能适应新顺序。",
                "gates": "用 for 和 range 生成连续的闸门编号。", "reservoir": "用 while 表达水量不足时继续注水。"}[target]
    if target == "gates" and not any(isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == "range" for n in nodes):
        return "用 range 生成编号，想一想它是否包含终点。"
    return ""
