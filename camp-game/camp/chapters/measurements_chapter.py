"""量具与计数台的课程与前置声明。"""
from .measurements_content import LESSONS, RULES, KINDS
from .progression_chapter import ProgressionChapter
class MeasurementsChapter(ProgressionChapter):
    """量具与计数台，公开条件与持久化证明沿用章节协议。"""
    id = "measurements"
    title = "量具与计数台"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"crate_divide":["share_measure"],"power_check":["crate_divide"],"charge_update":["power_check"],"daily_total":["charge_update"]}
