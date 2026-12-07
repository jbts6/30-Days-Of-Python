"""一盏一盏找过去的课程与前置声明。"""
from .linear_search_content import LESSONS, RULES, KINDS
from .algorithm_chapter import AlgorithmChapter
class LinearSearchChapter(AlgorithmChapter):
    """一盏一盏找过去，公开条件与持久化证明沿用章节协议。"""
    id = "linear_search"
    title = "一盏一盏找过去"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"compare_first":["rescue_return"],"linear_position":["compare_first"],"linear_cost":["linear_position"]}
