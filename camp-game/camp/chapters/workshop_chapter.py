"""把重复维修动作整理成函数和模块工具。"""
import ast
import math
from .scenario_chapter import ScenarioChapter
from .workshop_content import LESSONS


class WorkshopChapter(ScenarioChapter):
    """四个工位依次教授定义、参数、返回值和模块。"""
    id = "workshop"
    title = "小灯的维修工坊"
    lessons = LESSONS
    prerequisites = {"routine": ("handover",), "calibration": ("routine",),
                     "parts_cost": ("calibration",), "measuring": ("parts_cost",)}

    def rule_error(self, target, code):
        """检查玩家确实使用了本关的函数或模块。"""
        try:
            tree = ast.parse(code)
        except SyntaxError:
            return "先按运行说明修好语法，再看看这个工具如何被调用。"
        nodes = list(ast.walk(tree))
        if target == "measuring":
            modules = {a.asname or a.name for n in nodes if isinstance(n, ast.Import) for a in n.names if a.name == "math"}
            functions = {a.asname or a.name for n in nodes if isinstance(n, ast.ImportFrom) and n.module == "math"
                         for a in n.names if a.name == "ceil"}
            used = any(isinstance(n, ast.Call) and (
                isinstance(n.func, ast.Name) and n.func.id in functions or
                isinstance(n.func, ast.Attribute) and n.func.attr == "ceil" and
                isinstance(n.func.value, ast.Name) and n.func.value.id in modules) for n in nodes)
            return "" if used else "试着导入 math 模块，调用它提供的向上取整工具。"
        name, arity = {"routine": ("inspect_device", 0), "calibration": ("calibrate", 1),
                       "parts_cost": ("parts_needed", 1)}[target]
        function = next((n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == name), None)
        if not function or len(function.args.args) != arity:
            return f"先定义 {name} 函数，它需要{arity}个参数；函数里的动作要缩进。"
        calls = [n for statement in tree.body if statement is not function for n in ast.walk(statement)
                 if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == name]
        if not calls:
            return "定义只是准备工具；还要在函数外调用它，动作才会发生。"
        if target == "parts_cost" and not any(isinstance(n, ast.Return) and n.value is not None for n in ast.walk(function)):
            return "print 只显示文字；这里需要 return 把零件数交给外面的计算。"
        return ""

    def expected_output(self, target, values):
        """计算工位在公开输入下应产生的结果。"""
        if target == "routine":
            return "\n".join([values["device_name"] + "：检查完成"] * 2)
        if target == "calibration":
            return "\n".join(values[key] + "：校准完成" for key in ("part_name", "spare_name"))
        if target == "parts_cost":
            return str(values["damaged"] * 2 + values["reserve"])
        return str(math.ceil(values["length"] / values["segment"]))
