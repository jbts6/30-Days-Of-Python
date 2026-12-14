"""巡林伙伴的实例、属性、方法与可重试回合。"""
import ast
from .forest_battle import battle_error
from .forest_blueprint import blueprint_error
from .forest_content import LESSONS
from .scenario_chapter import ScenarioChapter


class ForestChapter(ScenarioChapter):
    """伙伴状态来自真实程序输出，失败不消耗永久资源。"""
    id = "forest"
    title = "巡林伙伴"
    lessons = LESSONS
    prerequisites = {"blueprint": ("record_repair",), "buddy_battery": ("blueprint",),
                     "field_charge": ("buddy_battery",), "forest_battle": ("field_charge",)}

    def rule_error(self, target, code):
        """课程需要实例及其方法，不能只写出结果文字。"""
        try:
            tree = ast.parse(code)
        except SyntaxError as error:
            return f"第 {error.lineno} 行：检查类和方法末尾的冒号、括号和缩进。"
        except (ValueError, RecursionError):
            return "先修好语法，再创建伙伴并观察它的状态。"
        if target == "blueprint":
            return blueprint_error(tree)
        if target == "forest_battle":
            return battle_error(tree)
        nodes = list(ast.walk(tree))
        class_name = "Scout"
        blueprint = next((n for n in nodes if isinstance(n, ast.ClassDef) and n.name == class_name), None)
        if not blueprint:
            return f"用class定义{class_name}类，伙伴会按照这份蓝图创建。"
        calls = [n for n in nodes if isinstance(n, ast.Call)]
        if not any(isinstance(n.func, ast.Name) and n.func.id == class_name for n in calls):
            return "蓝图已经有了，还要调用类来创建具体的伙伴对象。"
        if target == "field_charge":
            method = "charge"
            if not any(isinstance(n, ast.FunctionDef) and n.name == method for n in blueprint.body):
                return f"在类里定义{method}方法，让伙伴自己完成这个动作。"
            if not any(isinstance(n.func, ast.Attribute) and n.func.attr == method for n in calls):
                return "定义方法后，要通过伙伴对象调用它，状态才会改变。"
        return ""

    def expected_output(self, target, values):
        """计算独立伙伴状态及每一回合的预期日志。"""
        if target == "blueprint":
            return values["partner_name"]
        if target == "buddy_battery":
            return f"{values['lead_name']} {values['lead_energy']}\n{values['scout_name']} {values['scout_energy']}"
        if target == "field_charge":
            return str(values["initial_energy"] + values["charge_gain"])
        shield, barrier, lines = 0, values["barrier"], []
        for action in values["actions"]:
            if action == "防御":
                shield += values["guard_gain"]
            else:
                barrier = max(0, barrier - values["power"])
                shield -= values["retaliation"]
            lines.append(f"{action} {shield} {barrier}")
        lines.append("通路打开" if barrier == 0 and shield >= 0 else "再试一次")
        return "\n".join(lines)
