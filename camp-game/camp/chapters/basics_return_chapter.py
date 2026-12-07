"""回到基础工位的课程与前置声明。"""
from .basics_return_content import LESSONS, RULES, KINDS
from .progression_chapter import ProgressionChapter
class BasicsReturnChapter(ProgressionChapter):
    """回到基础工位，公开条件与持久化证明沿用章节协议。"""
    id = "basics_return"
    title = "回到基础工位"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"type_desk":["light_pick"],"cast_labels":["type_desk"],"truth_labels":["cast_labels"],"share_measure":["truth_labels"]}
