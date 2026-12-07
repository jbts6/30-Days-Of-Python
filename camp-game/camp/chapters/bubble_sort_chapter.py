"""一趟之后还有下一趟的课程与前置声明。"""
from .bubble_sort_content import LESSONS, RULES, KINDS
from .algorithm_chapter import AlgorithmChapter
class BubbleSortChapter(AlgorithmChapter):
    """一趟之后还有下一趟，公开条件与持久化证明沿用章节协议。"""
    id = "bubble_sort"
    title = "一趟之后还有下一趟"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"bubble_rounds":["bubble_peak"],"bubble_stop":["bubble_rounds"],"bubble_count":["bubble_stop"]}
