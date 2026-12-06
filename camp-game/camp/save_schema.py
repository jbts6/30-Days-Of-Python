"""校验存档的格式与世界状态关系。"""
import re
from copy import deepcopy

from .catalog import LESSONS, material_map
from .limits import SOURCE_BYTES
from .progress import goal_met, prepared, source_digest
from .greenhouse import GREENHOUSE_TARGETS, initial_conditions, opened_targets, validate_conditions, validate_proof

FIELDS = {
    "schema_version", "generation", "selected", "inspected", "inventory",
    "installed", "completed", "ready", "hints", "drafts",
}


def _require(condition, message="存档内容不完整或状态不一致。"):
    if not condition:
        raise ValueError(message)


def _unique_list(value, allowed):
    _require(isinstance(value, list) and len(value) <= len(allowed))
    _require(all(isinstance(item, str) and item in allowed for item in value))
    _require(len(value) == len(set(value)))


def validate_save(save):
    """完整校验，不接受未知字段、重复物件或跳过前置任务的状态。"""
    _require(isinstance(save, dict))
    version = save.get("schema_version")
    _require(type(version) is int and version in (1, 2), "暂不支持这个存档版本。")
    _require(set(save) == (FIELDS if version == 1 else FIELDS | {"greenhouse"}))
    lessons = set(LESSONS) - GREENHOUSE_TARGETS if version == 1 else set(LESSONS)
    if version == 2:
        validate_conditions(save["greenhouse"])
    _validate_world(save, lessons)
    if version == 1:
        return _migrate(save)
    return save


def _validate_world(save, lessons):
    _require(isinstance(save["generation"], str) and bool(re.fullmatch(r"[a-f0-9]{32}", save["generation"])))
    _require(isinstance(save["selected"], str) and save["selected"] in lessons)
    materials = {item: target for item, target in material_map().items() if target in lessons}
    slots = {f"{target}:{item}" for item, target in materials.items()}
    _unique_list(save["inspected"], lessons | {"toolbox"})
    _unique_list(save["inventory"], set(materials))
    _unique_list(save["installed"], slots)
    _unique_list(save["completed"], lessons)
    _validate_relations(save, materials, lessons)
    _validate_drafts(save, lessons)
    _validate_ready(save, lessons)


def _validate_relations(save, materials, lessons):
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
        _require(prepared(save, target))


def _validate_drafts(save, lessons):
    _require(isinstance(save["drafts"], dict) and set(save["drafts"]) == lessons)
    _require(isinstance(save["hints"], dict) and set(save["hints"]) == lessons)
    for target, draft in save["drafts"].items():
        _require(isinstance(draft, dict) and set(draft) == {"code", "revision"})
        _require(isinstance(draft["code"], str))
        try:
            _require(len(draft["code"].encode("utf-8")) <= SOURCE_BYTES)
        except UnicodeEncodeError as error:
            raise ValueError("代码里含有无法保存的字符。") from error
        _require(type(draft["revision"]) is int and 0 <= draft["revision"] <= 2**53 - 1)
        hint = save["hints"][target]
        _require(type(hint) is int and 0 <= hint <= len(LESSONS[target]["hints"]))


def _validate_ready(save, lessons):
    _require(isinstance(save["ready"], dict) and set(save["ready"]) <= lessons)
    for target, proof in save["ready"].items():
        fields = {"revision", "code_hash", "output"}
        if target in GREENHOUSE_TARGETS:
            fields |= {"experiment_revision", "checks"}
        _require(isinstance(proof, dict) and set(proof) == fields)
        draft = save["drafts"][target]
        _require(type(proof["revision"]) is int and proof["revision"] == draft["revision"])
        _require(proof["code_hash"] == source_digest(draft["code"]))
        _require(isinstance(proof["output"], str) and len(proof["output"]) <= 1000)
        _require(prepared(save, target))
        if target in GREENHOUSE_TARGETS:
            validate_proof(target, draft["code"], save["greenhouse"], proof)
        else:
            _require(goal_met(target, draft["code"], proof["output"]))


def _migrate(save):
    migrated = deepcopy(save)
    migrated["schema_version"] = 2
    migrated["greenhouse"] = initial_conditions()
    for target in GREENHOUSE_TARGETS:
        migrated["drafts"][target] = {"code": LESSONS[target]["seed"], "revision": 0}
        migrated["hints"][target] = 0
    return validate_save(migrated)
