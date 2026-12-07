"""只在读取旧格式时使用的版本边界。"""
from copy import deepcopy
from .chapters import initial_states
from .chapters.greenhouse_rules import GREENHOUSE_TARGETS, initial_conditions, validate_conditions


def check_legacy_state(save):
    """旧结构使用当时的温室字段校验，不能混入新版字段。"""
    if save["schema_version"] == 2:
        validate_conditions(save["greenhouse"])


def legacy_proof_fields(target):
    """旧版温室证明字段与基础任务不同。"""
    fields = {"revision", "code_hash", "output"}
    return fields | {"experiment_revision", "checks"} if target in GREENHOUSE_TARGETS else fields


def upgrade_structure(save):
    """v1/v2迁到统一章节状态，保留草稿、读数和待激活证据。"""
    result = deepcopy(save)
    if result["schema_version"] < 3:
        state = result.pop("greenhouse", initial_conditions())
        result["chapters"] = initial_states()
        result["chapters"]["greenhouse"] = state
        for proof in result["ready"].values():
            proof["state_revision"] = proof.pop("experiment_revision", 0)
            proof.setdefault("checks", [])
        result["schema_version"] = 3
    return result


def structure_fields(version):
    """把旧格式顶层字段限定在迁移边界。"""
    return {"chapters"} if version == 3 else ({"greenhouse"} if version == 2 else set())
