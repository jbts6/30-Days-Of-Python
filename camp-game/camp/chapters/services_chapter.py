"""营地指南以进程内真实WSGI调用完成主线。"""
import ast
import json
from .services_content import LESSONS
from .scenario_chapter import ScenarioChapter


def same_json(left, right):
    """比较JSON结构，保留布尔值与数字之间的类型区别。"""
    canonical = lambda text: json.dumps(json.loads(text), sort_keys=True, ensure_ascii=False, separators=(",", ":"))
    return canonical(left) == canonical(right)


class ServicesChapter(ScenarioChapter):
    """从数据、路由到可被调用的营地服务。"""
    id = "services"
    title = "向下一位旅人招手"
    lessons = LESSONS
    prerequisites = {"guide_data": ("water_plan",), "route_desk": ("guide_data",),
                     "wsgi_gate": ("route_desk",), "camp_guide": ("wsgi_gate",)}

    def rule_error(self, target, code):
        """要求对应的数据序列化、路由函数或真实应用调用。"""
        try:
            nodes = list(ast.walk(ast.parse(code)))
        except SyntaxError:
            return "先修好语法，再看看这次服务请求。"
        names = {n.name for n in nodes if isinstance(n, ast.FunctionDef)}
        attributes = {n.func.attr for n in nodes if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)}
        if target == "guide_data" and "dumps" not in attributes:
            return "使用json.dumps把字典转换成JSON文字，不能直接打印Python字典。"
        if target == "route_desk" and "route" not in names:
            return "定义route函数，根据收到的path返回对应内容。"
        if target in ("wsgi_gate", "camp_guide") and ("app" not in names or "request" not in attributes):
            return "定义app应用，再用camp_web.request真正调用它；客户端会检查响应协议。"
        return ""

    def output_matches(self, target, actual, expected):
        """JSON比较结构，不因空格、键顺序或中文转义否定等价答案。"""
        try:
            if target == "guide_data":
                return same_json(actual, expected)
            if target == "camp_guide":
                left, right = actual.splitlines(), expected.splitlines()
                if len(left) != len(right):
                    return False
                for one, two in zip(left, right):
                    status, _, body = one.partition(" ")
                    wanted, _, payload = two.partition(" ")
                    if status != wanted:
                        return False
                    if wanted == "200" and not same_json(body, payload):
                        return False
                    if wanted != "200" and body != payload:
                        return False
                return True
        except (ValueError, TypeError):
            return False
        return actual == expected

    def expected_output(self, target, values):
        """描述公开请求应获得的数据和状态。"""
        if target == "guide_data":
            return json.dumps({"camp": values["camp_name"], "message": values["welcome"]}, ensure_ascii=False)
        if target == "route_desk":
            return {"/": values["welcome"], "/water": "水渠通畅"}.get(values["request_path"], "没有这个入口")
        if target == "wsgi_gate":
            return "200\n" + values["message"]
        guide = {"camp": values["camp_name"], "theme": values["theme"], "message": values["guide_message"]}
        lines = []
        for path in values["request_paths"]:
            if path == "/guide":
                lines.append("200 " + json.dumps(guide, ensure_ascii=False))
            elif path == "/health":
                lines.append('200 {"ready": true}')
            else:
                lines.append("404 没有这个入口")
        return "\n".join(lines)
