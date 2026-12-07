"""相邻货箱的换位的课程与前置声明。"""
from .bubble_step_content import LESSONS, RULES, KINDS
from .algorithm_chapter import AlgorithmChapter
class BubbleStepChapter(AlgorithmChapter):
    """相邻货箱的换位，公开条件与持久化证明沿用章节协议。"""
    id = "bubble_step"
    title = "相邻货箱的换位"
    lessons = LESSONS
    rules = RULES
    kinds = KINDS
    prerequisites = {"adjacent_swap":["swap_posts","rescue_return"],"bubble_pass":["adjacent_swap"],"bubble_peak":["bubble_pass"]}
