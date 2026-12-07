"""先看清一半在哪里的课程与前置声明。"""
from .binary_window_content import LESSONS, RULES, KINDS
from .algorithm_chapter import AlgorithmChapter
class BinaryWindowChapter(AlgorithmChapter):
    """先看清一半在哪里，公开条件与持久化证明沿用章节协议。"""
    id = "binary_window"
    title = "先看清一半在哪里"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"sorted_gate":["crate_divide","rescue_return"],"middle_window":["sorted_gate"],"halve_window":["middle_window"]}
