"""汇总已注册章节的公开课程内容。"""
from copy import deepcopy
from .chapters import CHAPTERS, chapter_of, prerequisites, greenhouse_rules, waterway_rules, supply_rules
from .chapters.camp_rules import LAMP_POWER
from .chapters.scenario_chapter import ScenarioChapter
from .scene_objects import public_spec, material_targets
from .learning_play_content import public_pilot

LESSONS = {key: value for chapter in CHAPTERS.values() for key, value in chapter.lessons.items()}


_DIRECTORY_FIELDS = ("id", "name", "label", "title", "number", "concept", "goal", "course_group", "objectives")


def public_catalog(chapter_id=None, *, directory=False):
    """提供完整的当前课程，并可附带其它章节的目录字段。"""
    if chapter_id is not None and chapter_id not in CHAPTERS:
        raise KeyError("没有找到这个章节。")
    catalog = {}
    required = prerequisites()
    for chapter in CHAPTERS.values():
        if chapter_id is not None and chapter.id != chapter_id and not directory:
            continue
        index_only = directory and chapter.id != chapter_id
        for target, source in chapter.lessons.items():
            if index_only:
                lesson = {key: deepcopy(source[key]) for key in _DIRECTORY_FIELDS if key in source}
                lesson["syntax"] = [{"code": note["code"]} for note in source.get("syntax", [])]
                if "project" in source:
                    lesson["project"] = {}
            else:
                lesson = deepcopy(source)
                pilot = public_pilot(target)
                if pilot:
                    lesson["learning_play"] = pilot
                spec = public_spec(target)
                if spec:
                    lesson["scene_object"] = spec
            lesson["chapter"] = chapter.id
            lesson["prerequisites"] = list(required.get(target, ()))
            catalog[target] = lesson
    return catalog


def expected_output_for(save):
    """按判题时的当前输入预览打印目标。空字符串代表无需输出，None 代表没有固定目标。"""
    target = save["selected"]
    chapter = chapter_of(target)
    state = save["chapters"][chapter.id]
    if isinstance(chapter, ScenarioChapter):
        return chapter.expected_output(target, chapter.public_cases(target, state)[0])
    if chapter.id in ("waterway", "supply"):
        rules = waterway_rules if chapter.id == "waterway" else supply_rules
        return rules.expected_output(target, rules.public_cases(target, state)[0])
    if chapter.id == "greenhouse":
        if target == "water" and state["prediction"] is None:
            return None
        return greenhouse_rules.expected_output(target, state["water_level"], state["temperature"])
    if target == "lamp":
        return str(LAMP_POWER)
    return None


def material_map():
    """返回物件到所属设施的固定映射。"""
    return {**{m["id"]: target for target, lesson in LESSONS.items() for m in lesson["materials"]},
            **material_targets()}
