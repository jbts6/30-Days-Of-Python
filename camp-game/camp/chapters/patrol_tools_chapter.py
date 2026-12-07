"""巡检工具架的课程与前置声明。"""
from .patrol_tools_content import LESSONS, RULES, KINDS
from .progression_chapter import ProgressionChapter
class PatrolToolsChapter(ProgressionChapter):
    """巡检工具架，公开条件与持久化证明沿用章节协议。"""
    id = "patrol_tools"
    title = "巡检工具架"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"grid_patrol":["first_marker"],"swap_posts":["grid_patrol"],"rescue_return":["swap_posts"]}
