"""把新记录插进队伍的课程与前置声明。"""
from .insertion_sort_content import LESSONS, RULES, KINDS
from .algorithm_chapter import AlgorithmChapter
class InsertionSortChapter(AlgorithmChapter):
    """把新记录插进队伍，公开条件与持久化证明沿用章节协议。"""
    id = "insertion_sort"
    title = "把新记录插进队伍"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"prefix_insert":["bubble_count"],"shift_gap":["prefix_insert"],"insertion_rounds":["shift_gap"],"insertion_transfer":["insertion_rounds"]}
