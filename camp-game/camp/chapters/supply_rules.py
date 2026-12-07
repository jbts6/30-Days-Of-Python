"""补给站的有界试配状态与公开课程条件。"""
import ast
from copy import deepcopy

TARGETS = ("parcel_label", "stockroom", "packing", "handover")
GOODS = ("饮水", "干粮", "绷带")
PREREQUISITES = {"parcel_label": ("reservoir",), "stockroom": ("parcel_label",),
                 "packing": ("stockroom",), "handover": ("packing",)}


def initial_state():
    """给新旅人一张待整理的便条和可反复试配的物资。"""
    return {"visitor_name": "  阿岚  ", "stock": {"饮水": 6, "干粮": 8, "绷带": 4},
            "requested_item": "饮水", "quantity": 2, "manifest": {"饮水": 2, "干粮": 1}, "revision": 0}


def _valid_counts(values, low, high, complete=False):
    return (isinstance(values, dict) and 1 <= len(values) <= len(GOODS)
            and set(values) <= set(GOODS) and (not complete or set(values) == set(GOODS))
            and all(type(value) is int and low <= value <= high for value in values.values()))


def validate_state(state):
    """限制物资、份数与姓名；不接受嵌套数据和空包裹。"""
    if not isinstance(state, dict) or set(state) != set(initial_state()):
        raise ValueError("补给站条件不完整。")
    name = state["visitor_name"]
    if not isinstance(name, str) or not name.strip() or len(name) > 32 or any(c in name for c in "\r\n\x00"):
        raise ValueError("便条需要一行不超过32个字的姓名。")
    if not _valid_counts(state["stock"], 3, 12, complete=True) or not _valid_counts(state["manifest"], 1, 3):
        raise ValueError("库存需包含三种用品且各为3至12份；包裹需有至少一种用品，各为1至3份。")
    if state["requested_item"] not in GOODS or type(state["quantity"]) is not int or not 1 <= state["quantity"] <= 3:
        raise ValueError("请选择货架上的用品和1至3份装包数量。")
    if type(state["revision"]) is not int or not 0 <= state["revision"] <= 2**53 - 1:
        raise ValueError("补给站状态版本不正确。")
    return state


def change_state(save, action):
    """替换试配条件，使本章旧运行结果失效并保留草稿。"""
    previous = save["chapters"]["supply"]
    keys = set(initial_state()) - {"revision"}
    if set(action) != keys | {"type", "target"}:
        raise ValueError("请提交完整的补给站条件。")
    state = {key: deepcopy(action[key]) for key in keys}
    state["revision"] = previous["revision"]
    validate_state(state)
    if state != previous:
        state["revision"] += 1
        validate_state(state)
        save["chapters"]["supply"] = state
        for target in TARGETS:
            save["ready"].pop(target, None)


def public_cases(target, state):
    """把当前试配放在首位，其余固定条件在界面提前公开。"""
    if target == "parcel_label":
        current = {"visitor_name": state["visitor_name"]}
        extra = [{"visitor_name": name} for name in ("  阿岚  ", " 小夏", "岩 叔 ")]
    elif target in ("stockroom", "packing"):
        keys = ("stock", "requested_item", "quantity") if target == "packing" else ("stock", "requested_item")
        current = {key: state[key] for key in keys}
        stock = {"饮水": 5, "干粮": 9, "绷带": 3}
        extra = [{key: {"stock": stock, "requested_item": item, "quantity": count}[key] for key in keys}
                 for item, count in (("饮水", 3), ("干粮", 1), ("绷带", 3))]
    else:
        current = {"manifest": state["manifest"]}
        extra = [{"manifest": values} for values in ({"饮水": 2, "干粮": 1}, {"绷带": 1}, {"干粮": 3, "绷带": 2, "饮水": 1})]
    cases = []
    for case in [current, *extra]:
        if case not in cases:
            cases.append(deepcopy(case))
    return cases


def expected_output(target, values):
    """计算可见标签、数量或逐项交接清单。"""
    if target == "parcel_label":
        return "给" + values["visitor_name"].strip() + "的补给"
    if target == "stockroom":
        return str(values["stock"][values["requested_item"]])
    if target == "packing":
        return str(values["stock"][values["requested_item"]] - values["quantity"])
    return "\n".join(f"{item} {count}" for item, count in values["manifest"].items())


def rule_error(target, code):
    """校验本关教学动作；程序仍在受限容器中实际执行。"""
    try:
        nodes = list(ast.walk(ast.parse(code)))
    except (SyntaxError, ValueError, RecursionError):
        return "先检查 Python 指出的括号、引号和缩进，再重试。"
    if any(isinstance(n, (ast.Import, ast.ImportFrom, ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)) for n in nodes):
        return "这一章先用字符串、字典和已学的循环；函数和模块在后续章节使用。"
    if not any(isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == "print" for n in nodes):
        return "用 print 显示核对结果，柜台才能看见你的清单。"
    if target == "parcel_label" and not any(isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute) and n.func.attr == "strip" for n in nodes):
        return "用 strip 整理姓名首尾空白，保留名字中间的空格。"
    if target == "stockroom" and not any(isinstance(n, ast.Subscript) for n in nodes):
        return "用字典的键取出对应数量，想想这次的用品名称放在哪个变量里。"
    if target == "packing" and not any(isinstance(n, ast.Subscript) and isinstance(n.ctx, ast.Store) for n in nodes):
        return "算出余量还不够：把它写回字典对应的键，再查看更新后的库存。"
    if target == "handover" and not any(isinstance(n, ast.For) for n in nodes):
        return "用 for 逐项处理需求，清单变化后也不能漏掉任何用品。"
    return ""
