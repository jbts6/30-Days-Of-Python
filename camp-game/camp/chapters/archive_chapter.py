"""雨夜档案室的文件、结构化记录、日期与异常。"""
import ast
from datetime import date
import json
from .archive_content import LESSONS
from .scenario_chapter import ScenarioChapter
from ..course_environment import RUNTIME_ROOT


class ArchiveChapter(ScenarioChapter):
    """只读取明确公开的镜像课例，结合多组条件核验。"""
    id = "archive"
    title = "雨夜留下的记录"
    lessons = LESSONS
    prerequisites = {"logbook": ("measuring",), "station_record": ("logbook",),
                     "date_trail": ("station_record",), "record_repair": ("date_trail",)}

    def rule_error(self, target, code):
        """确认课程概念，语法错误由真实解释器定位。"""
        try:
            nodes = list(ast.walk(ast.parse(code)))
        except SyntaxError:
            return "先按运行说明修好语法，再读取这一份记录。"
        calls = [n for n in nodes if isinstance(n, ast.Call)]
        names = {n.func.id for n in calls if isinstance(n.func, ast.Name)}
        attributes = {n.func.attr for n in calls if isinstance(n.func, ast.Attribute)}
        if target == "logbook" and not ("open" in names or "read_text" in attributes):
            return "这次要从文件取得线索，请读取 record_path 指向的记录。"
        if target == "station_record" and not attributes.intersection({"load", "loads"}) and not names.intersection({"load", "loads"}):
            return "把JSON记录解析为字典，再按键找到站点和路线。"
        if target == "date_trail" and not attributes.intersection({"fromisoformat", "strptime"}) and not names.intersection({"fromisoformat", "strptime"}):
            return "先把日期文字解析成日期对象，再计算间隔；不要只减日号。"
        if target == "record_repair":
            handlers = [n for n in nodes if isinstance(n, ast.ExceptHandler)]
            specific = lambda n: isinstance(n, ast.Attribute) and n.attr == "JSONDecodeError" or isinstance(n, ast.Name) and n.id == "JSONDecodeError"
            if not handlers or not all(specific(n.type) for n in handlers):
                return "用try读取记录，并用except json.JSONDecodeError只处理JSON损坏；不要把其他错误一并吞掉。"
        return ""

    def expected_output(self, target, values):
        """根据只读课例及日期规则计算公开的目标。"""
        if target in ("logbook", "station_record"):
            path = RUNTIME_ROOT / "course" / values["record_path"].removeprefix("/course/")
            text = path.read_text(encoding="utf-8")
            if target == "logbook":
                return text.splitlines()[0]
            data = json.loads(text)
            return data["station"] + "：" + data["route"]
        if target == "date_trail":
            return str((date.fromisoformat(values["last_seen"]) - date.fromisoformat(values["first_seen"])).days)
        try:
            return json.loads(values["raw_record"])["station"]
        except json.JSONDecodeError:
            return "记录损坏"
