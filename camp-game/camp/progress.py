"""纯状态规则；运行成功、目标达标与修复完成分别判断。"""
from copy import deepcopy
import hashlib
import uuid

from .catalog import LESSONS, material_map
from .chapters import chapter_of, initial_states, opened_targets
from .chapters.camp_rules import radio_sign
from .scene_objects import apply_scene_action, material_targets
from .learning_play import apply_learning_action, record_run, mark_hint
from .learning_play_content import PILOTS


def initial_save():
    """创建包含温室初始条件的完整存档，不写入任何文件。"""
    return {
        "schema_version": 3, "content_version": 1, "generation": uuid.uuid4().hex,
        "selected": "robot", "inspected": [], "inventory": [],
        "installed": [], "completed": [], "ready": {},
        "hints": {key: 0 for key in LESSONS},
        "drafts": {key: {"code": item["seed"], "revision": 0} for key, item in LESSONS.items()},
        "chapters": initial_states(),
        "learning": {},
    }


def source_digest(code):
    """将任务目标与精确的源码版本绑定。"""
    return hashlib.sha256(code.encode("utf-8")).hexdigest()


def ensure_open(save, target):
    """检查已知设施以及各章的开放顺序。"""
    if target not in LESSONS:
        raise ValueError("找不到这处设施。")
    if target != "robot" and "robot" not in save["completed"]:
        raise ValueError("先唤醒工作台上的小灯，它会陪你继续探索。")
    if target not in opened_targets(save, LESSONS):
        required = chapter_of(target).prerequisites.get(target, ())
        names = "、".join(LESSONS[key]["name"] for key in required if key not in save["completed"])
        raise ValueError(f"先完成{names}，再继续这个地点。")


def prepared(save, target):
    """设施已经查看，且所需物件均已装好。"""
    return target in PILOTS or (target in save["inspected"] and all(
        f"{target}:{m['id']}" in save["installed"] for m in LESSONS[target]["materials"]
    ))


def apply_action(save, action):
    """验证并返回动作之后的新状态，失败不修改传入状态。"""
    if not isinstance(action, dict):
        raise ValueError("动作格式不正确。")
    kind, target = action.get("type"), action.get("target")
    if not isinstance(target, str) or not isinstance(kind, str):
        raise ValueError("请指定操作和设施。")
    if target == "toolbox":
        if kind != "inspect" or "robot" not in save["inspected"]:
            raise ValueError("先查看工作台上的机器人，再打开旁边的工具箱。")
    else:
        ensure_open(save, target)
    result = deepcopy(save)
    if apply_learning_action(result, action):
        return result
    if kind in {"collect", "install", "fit"} and isinstance(action.get("item"), str) and action["item"] in material_targets():
        raise ValueError("请在场景工位完成这件物品的实际操作。")
    if apply_scene_action(result, action):
        if kind == "scene_object" and target == "numpy_reshape_copy":
            scenarios = LESSONS[target]["scenarios"]
            index = next(index for index, case in enumerate(scenarios) if case["inputs"]["rows"] == action["value"])
            chapter_of(target).apply_action(result, {"type": "scenario", "target": target, "scenario": index})
        return result
    if target != "toolbox" and chapter_of(target).apply_action(result, action):
        return result
    if set(action) - {"type", "target", "item"}:
        raise ValueError("动作格式不正确。")
    if kind == "inspect":
        if target not in result["inspected"]:
            result["inspected"].append(target)
    elif kind == "select":
        result["selected"] = target
    elif kind == "collect":
        _collect(result, target, action.get("item"))
    elif kind == "install":
        _install(result, target, action.get("item"))
    elif kind == "fit":
        _fit(result, target, action.get("item"))
    elif kind == "activate":
        _activate(result, target)
    elif kind == "hint":
        result["hints"][target] = min(len(LESSONS[target]["hints"]), result["hints"][target] + 1)
        mark_hint(result, target)
    else:
        raise ValueError("不认识这个操作，请刷新网页后重试。")
    return result


def _collect(save, target, item):
    if not isinstance(item, str) or material_map().get(item) != target:
        raise ValueError("这里没有这件物品。")
    source = "toolbox" if target == "robot" else target
    if source not in save["inspected"]:
        raise ValueError("先查看物件所在的位置。")
    if item not in save["inventory"] and f"{target}:{item}" not in save["installed"]:
        save["inventory"].append(item)


def _install(save, target, item):
    if not isinstance(item, str) or material_map().get(item) != target:
        raise ValueError("这件物品装不到这里。选择对应物件，再点击安装位置。")
    if f"{target}:{item}" in save["installed"]:
        return
    if item not in save["inventory"] or target not in save["inspected"]:
        raise ValueError("先查看设施、取出物件，再安装到插槽。")
    save["inventory"].remove(item)
    save["installed"].append(f"{target}:{item}")


def _fit(save, target, item):
    """在同一次保存中记录观察和零件安装，兼容已取出的零件。"""
    if not isinstance(item, str) or material_map().get(item) != target:
        raise ValueError("这件零件装不到这里。")
    for location in (target, "toolbox") if target == "robot" else (target,):
        if location not in save["inspected"]:
            save["inspected"].append(location)
    _collect(save, target, item)
    _install(save, target, item)


def _activate(save, target):
    if target in save["completed"]:
        return
    if not prepared(save, target):
        raise ValueError("先把需要的物件装好，再试用这处设施。")
    if target not in save["ready"]:
        raise ValueError("先运行代码，让设备通过检查，再按下开关。")
    save["completed"].append(target)


def judge(lesson, code, stdout, experiment=None):
    """把课程目标交给所属章节判断。"""
    return chapter_of(lesson).judgement(lesson, code, stdout, experiment)


def apply_run(save, lesson, code, stdout, exit_code, generation, experiment=None):
    """仅将当前代次、当前草稿的有效结果记为可现场试用。"""
    if generation != save["generation"] or lesson not in LESSONS:
        return save
    if save["drafts"][lesson]["code"] != code:
        return save
    result = deepcopy(save)
    achieved = judge(lesson, code, stdout, experiment)[0]
    if exit_code == 0 and prepared(save, lesson) and achieved:
        proof = {
            "revision": save["drafts"][lesson]["revision"],
            "code_hash": source_digest(code),
            "output": experiment.get("proof_output", stdout.strip()) if experiment else stdout.strip(),
            "state_revision": save["chapters"][chapter_of(lesson).id]["revision"],
            "checks": deepcopy(experiment["checks"]) if experiment else [],
        }
        result["ready"][lesson] = proof
        record_run(result, lesson, code)
        if lesson == "radio":
            result["chapters"]["camp"]["sign"] = radio_sign(code, proof["output"])
    else:
        result["ready"].pop(lesson, None)
    return result
