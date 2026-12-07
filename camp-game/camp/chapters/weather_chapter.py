"""根据公开天气记录进行统计和供水计算。"""
import ast
import csv
from decimal import Decimal, InvalidOperation
import statistics
from .weather_content import LESSONS
from .scenario_chapter import ScenarioChapter
from ..course_environment import RUNTIME_ROOT


class WeatherChapter(ScenarioChapter):
    """标准库统计与CSV主线，不要求安装数据分析依赖。"""
    id = "weather"
    title = "森林的天气手记"
    lessons = LESSONS
    prerequisites = {"temperature_mean": ("relay_messages",), "temperature_span": ("temperature_mean",),
                     "rain_table": ("temperature_span",), "water_plan": ("rain_table",)}

    def rule_error(self, target, code):
        """检查真实使用数据，不限制等价的数值算法。"""
        try:
            nodes = list(ast.walk(ast.parse(code)))
        except SyntaxError:
            return "先修好语法，再看看这批天气数据。"
        names = {node.id for node in nodes if isinstance(node, ast.Name) and isinstance(node.ctx, ast.Load)}
        if target.startswith("temperature") and "temperatures" not in names:
            return "从temperatures这批数据计算，不要写死某一次的统计值。"
        if target == "rain_table" and not any(isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute) and n.func.attr in ("DictReader", "reader") for n in nodes):
            return "使用csv读取器逐行解析表格，再把rainfall文字转成数字。"
        if target == "water_plan" and not any(isinstance(n, ast.For) for n in nodes):
            return "用for逐日读取降雨量，计算并打印对应的补水量。"
        return ""

    def output_matches(self, target, actual, expected):
        """均值允许20与20.0等数值等价表示，拒绝非有限数。"""
        if target not in ("temperature_mean", "temperature_span"):
            return actual == expected
        try:
            number = Decimal(actual)
            return number.is_finite() and number == Decimal(expected)
        except InvalidOperation:
            return False

    def expected_output(self, target, values):
        """从同一份公开记录计算统计量和逐日供水。"""
        if target == "temperature_mean":
            return str(statistics.mean(values["temperatures"]))
        if target == "temperature_span":
            return str(max(values["temperatures"]) - min(values["temperatures"]))
        if target == "rain_table":
            path = RUNTIME_ROOT / "course" / values["data_path"].removeprefix("/course/")
            with path.open(encoding="utf-8", newline="") as source:
                return str(sum(int(row["rainfall"]) for row in csv.DictReader(source)))
        return "\n".join(str(max(0, values["daily_need"] - rain)) for rain in values["rainfall"])
