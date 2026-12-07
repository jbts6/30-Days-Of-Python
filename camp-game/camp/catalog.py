"""汇总已注册章节的公开课程内容。"""
from copy import deepcopy
from .chapters import CHAPTERS, chapter_of, prerequisites

LESSONS = {key: value for chapter in CHAPTERS.values() for key, value in chapter.lessons.items()}


def public_catalog():
    """提供独立副本并声明所属章节与前置任务。"""
    catalog = deepcopy(LESSONS)
    required = prerequisites()
    for target, lesson in catalog.items():
        lesson["prerequisites"] = list(required.get(target, ()))
        lesson["chapter"] = chapter_of(target).id
    return catalog


def material_map():
    """返回物件到所属设施的固定映射。"""
    return {m["id"]: target for target, lesson in LESSONS.items() for m in lesson["materials"]}
