"""把范围缩到答案处的课程与前置声明。"""
from .binary_search_content import LESSONS, RULES, KINDS
from .algorithm_chapter import AlgorithmChapter
class BinarySearchChapter(AlgorithmChapter):
    """把范围缩到答案处，公开条件与持久化证明沿用章节协议。"""
    id = "binary_search"
    title = "把范围缩到答案处"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"binary_trace":["halve_window","linear_cost"],"binary_edges":["binary_trace"],"binary_cost":["binary_edges"]}
