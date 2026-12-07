"""固定路线的元组与赋值规则。"""
import ast
from .route_records_content import LESSONS
from .scenario_chapter import ScenarioChapter


class RouteRecordsChapter(ScenarioChapter):
    """固定的有序记录，独立于集合章开放。"""
    id = "route_records"
    title = "固定的路线记录"
    lessons = LESSONS
    prerequisites = {"waypoint": ("light_pick",), "route_check": ("waypoint",),
                     "route_join": ("route_check",), "shift_swap": ("route_join",),
                     "draft_route": ("shift_swap",)}

    def rule_error(self, target, code):
        """要求表达元组与解包概念，具体结果由多组执行核验。"""
        try:
            nodes = list(ast.walk(ast.parse(code)))
        except SyntaxError:
            return "先修好语法，再查看固定记录。"
        names = {n.id for n in nodes if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load)}
        if not set(LESSONS[target]["roles"]) <= names:
            return "从上方现场变量建立记录，不要写死一组坐标或名字。"
        calls = {n.func.id for n in nodes if isinstance(n, ast.Call) and isinstance(n.func, ast.Name)}
        tuples = [n for n in nodes if isinstance(n, ast.Tuple)]
        valid = {
            "waypoint": bool(tuples) or "tuple" in calls,
            "route_check": "tuple" in calls,
            "route_join": "tuple" in calls and any(len(n.elts) == 1 for n in tuples) and any(isinstance(n, ast.Add) for n in nodes),
            "shift_swap": any(isinstance(n.ctx, ast.Store) and len(n.elts) == 2 for n in tuples),
            "draft_route": {"tuple", "list"} <= calls,
        }
        return "" if valid[target] else "用本关的元组、转换或解包操作表达规则，再试全部条件。"

    def expected_output(self, target, values):
        """保留原记录，分别计算各任务预期。"""
        if target == "waypoint":
            return repr((values["east"], values["north"])) + "\n" + str(values["east"])
        if target == "shift_swap":
            return values["second_name"] + "\n" + values["first_name"]
        route = tuple(values["stops"])
        if target == "route_check":
            return f'{len(route)}\n{values["needed"] in route}\n{route[-2:]}'
        if target == "route_join":
            return repr(route + (values["branch"],)) + "\n" + repr(route)
        draft = list(route)
        draft[values["change_index"]] = values["replacement"]
        return repr(draft) + "\n" + repr(route)
