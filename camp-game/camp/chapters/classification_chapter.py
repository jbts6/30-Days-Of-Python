"""集合输出只按内容核对，不依赖哈希打印顺序。"""
import ast
from .classification_content import LESSONS
from .scenario_chapter import ScenarioChapter


def _parse_set(text):
    """只解析受限集合字面量，拒绝重复值与非精确类型。"""
    if text == "set()":
        return set()
    node = ast.parse(text, mode="eval").body
    if not isinstance(node, ast.Set):
        raise ValueError("输出应为集合")
    values = []
    for item in node.elts:
        if isinstance(item, ast.Constant) and type(item.value) in (str, int):
            value = item.value
        elif (isinstance(item, ast.UnaryOp) and isinstance(item.op, ast.USub)
              and isinstance(item.operand, ast.Constant) and type(item.operand.value) is int):
            value = -item.operand.value
        else:
            raise ValueError("集合元素应为文字或整数常量")
        if value in values:
            raise ValueError("集合字面量不能包含重复值")
        values.append(value)
    return set(values)


def _format_set(values):
    """稳定显示预期；这不代表集合有固定顺序。"""
    if not values:
        return "set()"
    return "{" + ", ".join(repr(x) for x in sorted(values, key=lambda x: (type(x).__name__, x))) + "}"


class ClassificationChapter(ScenarioChapter):
    """集合判题在运行和存档证明复核时使用相同比较器。"""
    id = "classification"
    title = "物资分类所"
    lessons = LESSONS
    prerequisites = {"unique_tags": ("light_pick",), "arrival_log": ("unique_tags",),
                     "checkout_log": ("arrival_log",), "shared_needs": ("checkout_log",),
                     "gap_check": ("shared_needs",), "expedition_kit": ("gap_check",)}

    def rule_error(self, target, code):
        """核对需要练习的操作出现，结果仍由真实多组运行判断。"""
        try:
            nodes = list(ast.walk(ast.parse(code)))
        except SyntaxError:
            return "先修好语法，再核对集合内容。"
        names = {n.id for n in nodes if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load)}
        if not set(LESSONS[target]["roles"]) <= names:
            return "使用上方全部现场变量建立集合，不要打印固定清单。"
        calls = {n.func.id for n in nodes if isinstance(n, ast.Call) and isinstance(n.func, ast.Name)}
        methods = {n.func.attr for n in nodes if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)}
        operators = {type(n) for n in nodes}
        valid = {
            "unique_tags": "len" in calls and ast.In in operators,
            "arrival_log": {"add", "update"} <= methods,
            "checkout_log": {"remove", "discard"} <= methods,
            "shared_needs": (ast.BitOr in operators or "union" in methods) and (ast.BitAnd in operators or "intersection" in methods),
            "gap_check": (ast.Sub in operators or "difference" in methods) and (ast.BitXor in operators or "symmetric_difference" in methods),
            "expedition_kit": "isdisjoint" in methods and (ast.LtE in operators or "issubset" in methods) and (ast.GtE in operators or "issuperset" in methods),
        }
        return "" if "set" in calls and valid[target] else "用本关的集合操作表达规则，再检查全部条件。"

    def output_matches(self, target, actual, expected):
        """逐行核对集合与普通文本，不执行输出内容。"""
        if not isinstance(actual, str) or not isinstance(expected, str) or len(actual) > 1000:
            return False
        actual_lines, expected_lines = actual.splitlines(), expected.splitlines()
        types = LESSONS[target]["output_types"]
        if len(actual_lines) != len(types) or len(expected_lines) != len(types):
            return False
        for kind, left, right in zip(types, actual_lines, expected_lines):
            if kind != "set":
                if left != right:
                    return False
            else:
                try:
                    if _parse_set(left.strip()) != _parse_set(right.strip()):
                        return False
                except (SyntaxError, ValueError, TypeError, RecursionError):
                    return False
        return True

    def expected_output(self, target, values):
        """计算固定排列的预期，集合的真实输出顺序不受限制。"""
        if target == "unique_tags":
            tags = set(values["labels"])
            return f'{_format_set(tags)}\n{len(tags)}\n{values["wanted"] in tags}'
        if target == "arrival_log":
            tags = set(values["stock"])
            tags.add(values["single"])
            tags.update(values["batch"])
            return _format_set(tags)
        if target == "checkout_log":
            tags = set(values["stock"])
            tags.remove(values["sent"])
            tags.discard(values["optional"])
            return _format_set(tags)
        if target == "shared_needs":
            a, b = set(values["team_a"]), set(values["team_b"])
            return _format_set(a | b) + "\n" + _format_set(a & b)
        if target == "gap_check":
            a, b = set(values["needed"]), set(values["available"])
            return _format_set(a - b) + "\n" + _format_set(a ^ b)
        stock, needs, banned = set(values["available"]), set(values["required"]), set(values["forbidden"])
        return f'{needs <= stock}\n{stock >= needs}\n{stock.isdisjoint(banned)}\n{_format_set(needs - stock)}'
