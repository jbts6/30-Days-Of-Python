"""先找到，再换过去的课程与前置声明。"""
from .selection_sort_content import LESSONS, RULES, KINDS
from .algorithm_chapter import AlgorithmChapter
class SelectionSortChapter(AlgorithmChapter):
    """先找到，再换过去，公开条件与持久化证明沿用章节协议。"""
    id = "selection_sort"
    title = "先找到，再换过去"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"minimum_position":["bubble_rounds"],"selection_place":["minimum_position"],"selection_rounds":["selection_place"]}
