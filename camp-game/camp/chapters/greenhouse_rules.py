"""温室条件、公开实验与学习目标；AST 不承担执行隔离。"""
import ast

GREENHOUSE_TARGETS = frozenset({"water", "irrigation", "shade"})
PREREQUISITES = {
    "robot": (), "lamp": ("robot",), "radio": ("robot",),
    "water": ("robot", "lamp", "radio"),
    "irrigation": ("water",), "shade": ("irrigation",),
}
MAX_REVISION = 2**53 - 1


def initial_conditions():
    """返回新温室独立的初始传感器条件。"""
    return {"water_level": 50, "temperature": 26, "prediction": None, "revision": 0}


def validate_conditions(value):
    """严格校验可见传感器读数、预测和实验版本。"""
    if not isinstance(value, dict) or set(value) != {"water_level", "temperature", "prediction", "revision"}:
        raise ValueError("温室实验条件不完整。")
    for name, low, high in (("water_level", 0, 100), ("temperature", 10, 45), ("revision", 0, MAX_REVISION)):
        if type(value[name]) is not int or not low <= value[name] <= high:
            raise ValueError("水位必须是 0–100 的整数，温度必须是 10–45 的整数，实验版本必须有效。")
    if value["prediction"] is not None and type(value["prediction"]) is not bool:
        raise ValueError("请用 True 或 False 表达预测。")
    return value


def opened_targets(save, targets):
    """根据真实完成记录返回已经开放的课程。"""
    return {target for target in targets if set(PREREQUISITES.get(target, ())) <= set(save["completed"])}


def change_conditions(save, action):
    """应用完整的实验条件并使此前的温室待激活结果失效。"""
    fields = {"type", "target", "water_level", "temperature", "prediction"}
    if set(action) != fields or action["target"] not in GREENHOUSE_TARGETS:
        raise ValueError("请提交完整的温室实验条件。")
    previous = save["chapters"]["greenhouse"]
    value = {key: action[key] for key in ("water_level", "temperature", "prediction")}
    value["revision"] = previous["revision"]
    validate_conditions(value)
    if value != previous:
        value["revision"] += 1
        validate_conditions(value)
        save["chapters"]["greenhouse"] = value
        for target in GREENHOUSE_TARGETS:
            save["ready"].pop(target, None)


def public_conditions(target, state):
    """当前条件优先，再返回去重后的公开低值、边界值、高值。"""
    water, temperature = state["water_level"], state["temperature"]
    pairs = [(water, temperature)]
    pairs += ([(water, t) for t in (22, 30, 36)] if target == "shade"
              else [(w, temperature) for w in (20, 50, 80)])
    return list(dict.fromkeys(pairs))


def expected_output(target, water, temperature):
    """给出公开规则在一组传感器条件下的预期输出。"""
    if target == "water":
        return str(water < 50)
    if target == "irrigation":
        return "浇水" if water < 50 else ""
    return "展开" if temperature > 30 else "收起"


def rule_error(target, code):
    """检查课程需要的语法与只读传感器，实际执行仍由隔离执行器完成。"""
    try:
        tree = ast.parse(code)
    except (SyntaxError, ValueError, RecursionError):
        return "检查规则里的冒号、括号和缩进，再运行一次。"
    nodes = list(ast.walk(tree))
    sensors = {"water_level", "temperature"}
    if any(isinstance(n, ast.Name) and n.id in sensors and isinstance(n.ctx, (ast.Store, ast.Del)) for n in nodes):
        return "传感器由上方读数提供，请只修改下面的 print 和 if 规则，不要重新给传感器赋值。"
    allowed = (ast.Module, ast.Expr, ast.Call, ast.Name, ast.Load, ast.Constant,
               ast.Assign, ast.Store, ast.BinOp, ast.operator,
               ast.Compare, ast.cmpop, ast.If, ast.BoolOp, ast.boolop, ast.UnaryOp, ast.unaryop)
    unsupported = next((n for n in nodes if not isinstance(n, allowed)), None)
    if unsupported is not None:
        concept, chapter = {
            ast.For: ("for 循环", "第三章"), ast.While: ("while 循环", "第三章"),
            ast.List: ("列表", "第三章"), ast.Dict: ("字典", "第四章"),
            ast.FunctionDef: ("函数定义", "第五章"),
        }.get(type(unsupported), ("这类进阶语法", "后续章节"))
        return f"这段实验暂时用不到{concept}（{chapter}会学到），只用变量、print、比较和 if / else 就够了。"
    if any(isinstance(n, ast.Call) and not (isinstance(n.func, ast.Name) and n.func.id == "print") for n in nodes):
        return "用 print 显示规则的结果，再检查所有公开条件。"
    sensor = "temperature" if target == "shade" else "water_level"
    comparisons = [n for n in nodes if isinstance(n, ast.Compare) and any(
        isinstance(part, ast.Name) and part.id == sensor for part in ast.walk(n))]
    if not comparisons:
        return "请用当前传感器读数进行比较，固定打印答案不能适应不同条件。"
    branches = [n for n in nodes if isinstance(n, ast.If)]
    if target != "water" and not branches:
        return "请用 if 判断条件，再把动作放进缩进的分支。"
    has_else = any(n.orelse and not (len(n.orelse) == 1 and isinstance(n.orelse[0], ast.If)) for n in branches)
    if target == "shade" and not has_else:
        return "遮阳帘需要 if / else 两个分支：高温展开，否则收起。"
    return ""


def validate_proof(target, code, state, proof):
    """完整核对待激活证据的实验版本、源码目标和每组公开条件。"""
    validate_conditions(state)
    if rule_error(target, code) or type(proof.get("state_revision")) is not int:
        raise ValueError("温室代码或实验版本证据不完整。")
    if proof["state_revision"] != state["revision"]:
        raise ValueError("温室实验条件已经改变，请重新运行。")
    if target == "water" and state["prediction"] is not (state["water_level"] < 50):
        raise ValueError("请先完成当前水位的正确预测。")
    checks = proof.get("checks")
    pairs = public_conditions(target, state)
    if not isinstance(checks, list) or len(checks) != len(pairs):
        raise ValueError("温室实验没有覆盖所有公开条件。")
    for check, (water, temperature) in zip(checks, pairs):
        if not isinstance(check, dict) or set(check) != {"water_level", "temperature", "expected", "actual", "passed"}:
            raise ValueError("温室实验检查记录不完整。")
        if type(check["water_level"]) is not int or type(check["temperature"]) is not int:
            raise ValueError("温室实验检查读数不正确。")
        expected = expected_output(target, water, temperature)
        if (check["water_level"], check["temperature"]) != (water, temperature):
            raise ValueError("温室实验条件记录不一致。")
        if check["expected"] != expected or check["actual"] != expected or check["passed"] is not True:
            raise ValueError("温室实验还有未通过的公开条件。")
    if proof.get("output") != checks[0]["actual"]:
        raise ValueError("温室当前输出与检查记录不一致。")
