"""巡检调度台的课程与前置声明。"""
from .scheduling_content import LESSONS, RULES, KINDS
from .progression_chapter import ProgressionChapter
class SchedulingChapter(ProgressionChapter):
    """巡检调度台，公开条件与持久化证明沿用章节协议。"""
    id = "scheduling"
    title = "巡检调度台"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"index_route":["route_choice","shift_swap","parts_cost"],"paired_route":["index_route"],"skip_stops":["paired_route"],"first_marker":["skip_stops"]}
