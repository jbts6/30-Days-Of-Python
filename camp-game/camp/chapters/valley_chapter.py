"""溪谷的六项序列练习。"""
import ast
from .valley_content import LESSONS
from .scenario_chapter import ScenarioChapter


class ValleyChapter(ScenarioChapter):
    """长度、成员、切片与列表操作，不依赖第五章之后的课程。"""
    id = "valley"
    title = "溪谷工具箱"
    lessons = LESSONS
    prerequisites = {"rack_count": ("handover",), "trail_cut": ("rack_count",),
                     "date_tag": ("trail_cut",), "stock_note": ("date_tag",),
                     "pack_change": ("stock_note",), "light_pick": ("pack_change",)}

    def rule_error(self, target, code):
        """检查本关概念确实用于可更换的现场输入。"""
        try:
            nodes = list(ast.walk(ast.parse(code)))
        except SyntaxError:
            return "先修好语法，再核对序列的变化。"
        names = {n.id for n in nodes if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load)}
        if not set(LESSONS[target]["roles"]) <= names:
            return "使用上方全部现场变量，不要写死某一次的结果。"
        calls = {n.func.id for n in nodes if isinstance(n, ast.Call) and isinstance(n.func, ast.Name)}
        methods = {n.func.attr for n in nodes if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)}
        valid = {
            "rack_count": "len" in calls and any(isinstance(n, ast.In) for n in nodes),
            "trail_cut": any(isinstance(n, ast.Slice) for n in nodes),
            "date_tag": (any(isinstance(n, ast.Slice) for n in nodes)
                         and any(isinstance(n, ast.Subscript) and isinstance(n.slice, ast.UnaryOp)
                                 and isinstance(n.slice.op, ast.USub) for n in nodes)),
            "stock_note": any(isinstance(n, ast.JoinedStr) for n in nodes),
            "pack_change": {"append", "remove"} <= methods,
            "light_pick": "sorted" in calls and any(isinstance(n, ast.Slice) for n in nodes),
        }
        return "" if valid[target] else "用本关线索里的操作表达规则，再运行全部公开条件。"

    def expected_output(self, target, values):
        """从输入副本计算预期，不改动课程条件。"""
        if target == "rack_count":
            return f'{len(values["tools"])}\n{values["needed"] in values["tools"]}'
        if target == "trail_cut":
            return repr(values["stops"][values["start"]:values["stop"]])
        if target == "date_tag":
            return values["date_text"][5:7] + "\n" + values["date_text"][-2:] + "\n" + values["date_text"][-1]
        if target == "stock_note":
            return f'{values["item_name"]}：{values["quantity"]}件'
        if target == "pack_change":
            pack = list(values["pack"])
            pack.append(values["arrived"])
            pack.remove(values["used"])
            return repr(pack)
        return repr(sorted(values["weights"])[:values["take"]]) + "\n" + repr(values["weights"])
