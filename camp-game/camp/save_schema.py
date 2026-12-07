"""存档结构、版本迁移与课程内容漂移对齐。"""
import re
from copy import deepcopy

from .catalog import LESSONS, material_map
from .content import CONTENT_MIGRATIONS, CONTENT_VERSION, RETIRED_SEEDS
from .greenhouse import (
    GREENHOUSE_TARGETS,
    PREREQUISITES,
    initial_conditions,
    opened_targets,
    validate_conditions,
    validate_proof,
)
from .limits import SOURCE_BYTES
from .progress import goal_met, source_digest

FIELDS = {
    "schema_version", "generation", "selected", "inspected", "inventory",
    "installed", "completed", "ready", "hints", "drafts",
}
_SCHEMA_VERSIONS = {1, 2}


def _require(condition, message="存档内容不完整或状态不一致。"):
    if not condition:
        raise ValueError(message)


def _unique_list(value, allowed):
    _require(isinstance(value, list) and len(value) <= len(allowed))
    _require(all(isinstance(item, str) and item in allowed for item in value))
    _require(len(value) == len(set(value)))


def check_structure(save):
    """严格检查持久化结构，但不把当前课程集合当成存档格式。"""
    _require(isinstance(save, dict))
    version = save.get("schema_version")
    _require(type(version) is int and version in _SCHEMA_VERSIONS, "暂不支持这个存档版本。")
    required = FIELDS | ({"greenhouse"} if version == 2 else set())
    allowed = required | {"content_version"}
    _require(required <= set(save) <= allowed)
    if "content_version" in save:
        _require(type(save["content_version"]) is int and save["content_version"] >= 0)
    _require(isinstance(save["generation"], str) and bool(re.fullmatch(r"[a-f0-9]{32}", save["generation"])))
    _require(isinstance(save["selected"], str))
    _require(isinstance(save["inspected"], list))
    _require(isinstance(save["inventory"], list))
    _require(isinstance(save["installed"], list))
    _require(isinstance(save["completed"], list))
    _check_drafts(save["drafts"])
    _check_hints(save["hints"])
    _check_ready(save["ready"])
    if version == 2:
        validate_conditions(save["greenhouse"])
    return save


def _check_drafts(drafts):
    _require(isinstance(drafts, dict))
    for target, draft in drafts.items():
        _require(isinstance(target, str))
        _require(isinstance(draft, dict) and set(draft) == {"code", "revision"})
        _require(isinstance(draft["code"], str))
        try:
            _require(len(draft["code"].encode("utf-8")) <= SOURCE_BYTES)
        except UnicodeEncodeError as error:
            raise ValueError("代码里含有无法保存的字符。") from error
        _require(type(draft["revision"]) is int and 0 <= draft["revision"] <= 2**53 - 1)


def _check_hints(hints):
    _require(isinstance(hints, dict))
    for target, value in hints.items():
        _require(isinstance(target, str))
        _require(type(value) is int and value >= 0)


def _check_ready(ready):
    _require(isinstance(ready, dict))
    for target, proof in ready.items():
        _require(isinstance(target, str) and isinstance(proof, dict))
        fields = {"revision", "code_hash", "output"}
        if target in GREENHOUSE_TARGETS:
            fields |= {"experiment_revision", "checks"}
        _require(set(proof) == fields)
        _require(type(proof["revision"]) is int and proof["revision"] >= 0)
        _require(isinstance(proof["code_hash"], str) and bool(re.fullmatch(r"[a-f0-9]{64}", proof["code_hash"])))
        _require(isinstance(proof["output"], str) and len(proof["output"]) <= 1000)


def upgrade(save):
    """把旧存档升级到当前持久化结构；不读取或写入文件。"""
    upgraded = deepcopy(save)
    if upgraded["schema_version"] == 1:
        upgraded["schema_version"] = 2
        upgraded["greenhouse"] = initial_conditions()
        for target in GREENHOUSE_TARGETS:
            upgraded["drafts"].setdefault(target, {"code": LESSONS[target]["seed"], "revision": 0})
            upgraded["hints"].setdefault(target, 0)
    upgraded.setdefault("content_version", CONTENT_VERSION)
    while upgraded["content_version"] < CONTENT_VERSION:
        migrate = CONTENT_MIGRATIONS.get(upgraded["content_version"])
        if migrate is None:
            raise ValueError("存档需要更新，但当前版本没有对应的内容迁移。")
        upgraded = migrate(upgraded)
        upgraded["content_version"] += 1
    _require(upgraded["schema_version"] == 2, "暂不支持这个存档版本。")
    return upgraded


def reconcile(save):
    """保留玩家事实，重新计算会随课程内容变化的派生数据。"""
    result = deepcopy(save)
    notes = []
    lessons = set(LESSONS)
    draft_keys = set(result["drafts"])
    hint_keys = set(result["hints"])
    unknown = (draft_keys | hint_keys) - lessons
    if unknown:
        raise ValueError("存档包含未登记的课程内容，请使用匹配版本的课程迁移。")
    for target, lesson in LESSONS.items():
        if target not in result["drafts"]:
            result["drafts"][target] = {"code": lesson["seed"], "revision": 0}
            notes.append(f"已为{lesson['name']}补上新的代码草稿。")
        if target not in result["hints"]:
            result["hints"][target] = 0
            notes.append(f"已为{lesson['name']}补上提示进度。")
        draft = result["drafts"][target]
        if draft["revision"] == 0 and draft["code"] in RETIRED_SEEDS.get(target, ()):
            if draft["code"] != lesson["seed"]:
                draft["code"] = lesson["seed"]
                notes.append(f"{lesson['name']}还没有编辑过，已换成当前课程示例。")
        maximum = len(lesson["hints"])
        if result["hints"][target] > maximum:
            result["hints"][target] = maximum
            notes.append(f"{lesson['name']}的提示进度已按当前课程调整。")

    if result["selected"] not in lessons:
        result["selected"] = next(iter(lessons), "robot")
        notes.append("当前选中的设施已下线，已切换到营地入口。")
    _drop_invalid_ready(result, notes)
    return result, notes


def _drop_invalid_ready(save, notes):
    for target in list(save["ready"]):
        if target not in LESSONS or not _proof_is_current(save, target, save["ready"][target]):
            save["ready"].pop(target, None)
            if target in LESSONS:
                notes.append(f"{LESSONS[target]['name']}的待试用状态已重置，重新运行即可。")


def _proof_is_current(save, target, proof):
    draft = save["drafts"].get(target)
    if draft is None or proof.get("revision") != draft["revision"]:
        return False
    if proof.get("code_hash") != source_digest(draft["code"]):
        return False
    if target in GREENHOUSE_TARGETS:
        try:
            validate_proof(target, draft["code"], save["greenhouse"], proof)
        except (KeyError, TypeError, ValueError):
            return False
        return True
    return goal_met(target, draft["code"], proof.get("output", ""))


def check_relations(save):
    """检查当前世界关系；课程增删已在 reconcile 中处理。"""
    lessons = set(LESSONS)
    materials = {item: target for item, target in material_map().items() if target in lessons}
    slots = {f"{target}:{item}" for item, target in materials.items()}
    _require(save["selected"] in lessons)
    _unique_list(save["inspected"], lessons | {"toolbox"})
    _unique_list(save["inventory"], set(materials))
    _unique_list(save["installed"], slots)
    _unique_list(save["completed"], lessons)
    opened = opened_targets(save, lessons)
    _require(save["selected"] in opened)
    _require(set(save["inspected"]) - {"toolbox"} <= opened)
    _require(set(save["completed"]) <= opened)
    if "toolbox" in save["inspected"]:
        _require("robot" in save["inspected"])
    installed_items = {item.split(":", 1)[1] for item in save["installed"]}
    _require(not set(save["inventory"]) & installed_items)
    for item in set(save["inventory"]) | installed_items:
        target = materials[item]
        _require(target in opened and target in save["inspected"])
        if target == "robot":
            _require("toolbox" in save["inspected"])
    for target in save["completed"]:
        _require(set(PREREQUISITES.get(target, ())) <= set(save["completed"]))
    _validate_drafts(save, lessons)
    _validate_ready(save, lessons)
    return save


def _validate_drafts(save, lessons):
    _require(set(save["drafts"]) == lessons)
    _require(set(save["hints"]) == lessons)
    for target, draft in save["drafts"].items():
        _require(type(draft["revision"]) is int and 0 <= draft["revision"] <= 2**53 - 1)
        _require(type(save["hints"][target]) is int and 0 <= save["hints"][target] <= len(LESSONS[target]["hints"]))


def _validate_ready(save, lessons):
    _require(set(save["ready"]) <= lessons)
    for target, proof in save["ready"].items():
        draft = save["drafts"][target]
        _require(proof["revision"] == draft["revision"])
        _require(proof["code_hash"] == source_digest(draft["code"]))
        if target in GREENHOUSE_TARGETS:
            validate_proof(target, draft["code"], save["greenhouse"], proof)
        else:
            _require(goal_met(target, draft["code"], proof["output"]))


def validate_save(save):
    """返回不修改输入的当前内容快照。"""
    candidate = deepcopy(save)
    check_structure(candidate)
    candidate = upgrade(candidate)
    candidate, notes = reconcile(candidate)
    check_relations(candidate)
    return candidate
