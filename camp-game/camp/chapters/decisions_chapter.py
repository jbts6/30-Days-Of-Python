"""岔路上的判断的课程与前置声明。"""
from .decisions_content import LESSONS, RULES, KINDS
from .progression_chapter import ProgressionChapter
class DecisionsChapter(ProgressionChapter):
    """岔路上的判断，公开条件与持久化证明沿用章节协议。"""
    id = "decisions"
    title = "岔路上的判断"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"weather_branch":["daily_total","shade"],"gate_logic":["weather_branch"],"warning_logic":["gate_logic"],"route_choice":["warning_logic"]}
