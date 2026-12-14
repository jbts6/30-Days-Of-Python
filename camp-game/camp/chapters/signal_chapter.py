"""通讯站只使用公开的离线HTTP课例。"""
import ast
from .signal_content import LESSONS, STATIONS
from .scenario_chapter import ScenarioChapter


class SignalChapter(ScenarioChapter):
    """检查状态、解析、重试和消息顺序，容器仍然无网络。"""
    id = "signal"
    title = "来自远方的回声"
    lessons = LESSONS
    prerequisites = {"signal_status": ("forest_battle",), "signal_data": ("signal_status",),
                     "signal_retry": ("signal_data",), "relay_messages": ("signal_retry",)}

    def rule_error(self, target, code):
        """每关确实发起适配器请求；超时关保留明确的异常分支。"""
        try:
            nodes = list(ast.walk(ast.parse(code)))
        except SyntaxError:
            return "先改好报错那一行，再试着联系站点。"
        imports = {a.asname or a.name for n in nodes if isinstance(n, ast.Import) for a in n.names if a.name == "camp_requests"}
        functions = {a.asname or a.name for n in nodes if isinstance(n, ast.ImportFrom) and n.module == "camp_requests" for a in n.names if a.name == "get"}
        used = any(isinstance(n, ast.Call) and (isinstance(n.func, ast.Name) and n.func.id in functions or
            isinstance(n.func, ast.Attribute) and n.func.attr == "get" and isinstance(n.func.value, ast.Name) and n.func.value.id in imports) for n in nodes)
        if not used:
            return "还没发出请求。先导入 camp_requests，再用它的 get 方法联系站点。"
        if target == "signal_retry" and not any(isinstance(n, ast.ExceptHandler) for n in nodes):
            return "第一次请求会超时。用 try 和 except 捕获 camp_requests.Timeout，再请求一次。"
        if target == "relay_messages" and not any(isinstance(n, ast.For) for n in nodes):
            return "用 for 按清单顺序联系每座站，每次只取一个地址。"
        return ""

    def expected_output(self, target, values):
        """给出公开节点的固定离线响应。"""
        if target == "signal_status":
            return str(404 if values["node_url"].endswith("missing") else 503 if values["node_url"].endswith("busy") else 200)
        urls = values.get("node_urls", [values.get("node_url")])
        rows = [STATIONS[url.split("//")[1].split(".")[0]] for url in urls]
        if target == "signal_data":
            return str(rows[0]["temperature"])
        if target == "signal_retry":
            return rows[0]["message"]
        return "\n".join(row["station"] + "：" + row["message"] for row in rows)
