"""校验存档的格式与世界状态关系。"""
import re

from .catalog import LESSONS, material_map
from .limits import SOURCE_BYTES
from .progress import goal_met, prepared, source_digest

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
    _require(isinstance(save, dict) and set(save) == FIELDS)
    _require(type(save["schema_version"]) is int and save["schema_version"] == 1, "暂不支持这个存档版本。")
    _require(isinstance(save["generation"], str) and bool(re.fullmatch(r"[a-f0-9]{32}", save["generation"])))
    _require(isinstance(save["selected"], str) and save["selected"] in LESSONS)
    materials = material_map()
    slots = {f"{target}:{item}" for item, target in materials.items()}
    _unique_list(save["inspected"], set(LESSONS) | {"toolbox"})
    _unique_list(save["inventory"], set(materials))
    _unique_list(save["installed"], slots)
    _unique_list(save["completed"], set(LESSONS))
    _validate_relations(save, materials)
    _validate_drafts(save)
    _validate_ready(save)
    return save


def _validate_relations(save, materials):
    opened = set(LESSONS) if "robot" in save["completed"] else {"robot"}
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


def _validate_drafts(save):
    _require(isinstance(save["drafts"], dict) and set(save["drafts"]) == set(LESSONS))
    _require(isinstance(save["hints"], dict) and set(save["hints"]) == set(LESSONS))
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


def _validate_ready(save):
    _require(isinstance(save["ready"], dict) and set(save["ready"]) <= set(LESSONS))
    for target, proof in save["ready"].items():
        _require(isinstance(proof, dict) and set(proof) == {"revision", "code_hash", "output"})
        draft = save["drafts"][target]
        _require(type(proof["revision"]) is int and proof["revision"] == draft["revision"])
        _require(proof["code_hash"] == source_digest(draft["code"]))
        _require(isinstance(proof["output"], str) and len(proof["output"]) <= 1000)
        _require(prepared(save, target) and goal_met(target, draft["code"], proof["output"]))
