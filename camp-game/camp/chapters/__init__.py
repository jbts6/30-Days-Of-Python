"""已制作章节的唯一注册处。"""
from .camp_chapter import CampChapter
from .greenhouse_chapter import GreenhouseChapter
from .waterway_chapter import WaterwayChapter
from .supply_chapter import SupplyChapter
from .workshop_chapter import WorkshopChapter
from .archive_chapter import ArchiveChapter
from .forest_chapter import ForestChapter
from .signal_chapter import SignalChapter
from .weather_chapter import WeatherChapter
from .services_chapter import ServicesChapter
from .valley_chapter import ValleyChapter
from .route_records_chapter import RouteRecordsChapter
from .classification_chapter import ClassificationChapter

CHAPTERS = {chapter.id: chapter for chapter in (
    CampChapter(), GreenhouseChapter(), WaterwayChapter(), SupplyChapter(), WorkshopChapter(),
    ArchiveChapter(), ForestChapter(), SignalChapter(), WeatherChapter(), ServicesChapter(),
    ValleyChapter(),
    RouteRecordsChapter(),
    ClassificationChapter(),
)}


def chapter_of(target):
    """返回拥有指定课程的章节，未知课程显式失败。"""
    for chapter in CHAPTERS.values():
        if target in chapter.lessons:
            return chapter
    raise ValueError("找不到这项课程所属的章节。")


def initial_states():
    """为每个已注册章节创建独立状态。"""
    return {key: chapter.initial_state() for key, chapter in CHAPTERS.items()}


def prerequisites():
    """汇总章节声明的任务前置。"""
    return {key: value for chapter in CHAPTERS.values() for key, value in chapter.prerequisites.items()}


def opened_targets(save, targets):
    """根据完成事实计算开放任务。"""
    required = prerequisites()
    return {target for target in targets if set(required.get(target, ())) <= set(save["completed"])}
