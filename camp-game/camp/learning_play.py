"""独立于课程通关的本地学习证据，不从点击完成推导掌握。"""
from copy import deepcopy
import hashlib
import time

from .learning_play_content import PILOTS

REVIEW_DELAY = 3 * 24 * 60 * 60
STEPS = ("prediction", "transfer", "review")


def empty_record():
    """创建一课尚未取得任何证据的记录。"""
    return {"revision": 0, "help": False, "review_help": False, "lab": None, "run": None,
            **{step: None for step in STEPS}}


def _require(condition, message="学习记录格式不正确。"):
    if not condition:
        raise ValueError(message)


def _current_run(save, target, record):
    draft, run = save["drafts"][target], record["run"]
    digest = hashlib.sha256(draft["code"].encode("utf-8")).hexdigest()
    return (run and run["code_hash"] == digest and run["revision"] == draft["revision"]
            and target in save["ready"])


def record_run(save, target, code):
    """仅由已通过真实课程检查的执行路径写入代码应用证据。"""
    if target not in PILOTS:
        return
    record = save.setdefault("learning", {}).setdefault(target, empty_record())
    record["revision"] += 1
    record["run"] = {
        "code_hash": hashlib.sha256(code.encode("utf-8")).hexdigest(),
        "revision": save["drafts"][target]["revision"], "at": int(time.time()),
        "assisted": record["help"] or save["hints"][target] > 0,
    }


def _answer(save, target, record, step, value):
    question = PILOTS[target][step]
    _require(isinstance(value, dict) and set(value) == {"choice", "reason"})
    for key, options in (("choice", "options"), ("reason", "reasons")):
        _require(type(value[key]) is int and 0 <= value[key] < len(question[options]))
    if step != "prediction":
        _require(_current_run(save, target, record), "请先运行当前代码，通过本课检查，再来换情境判断。")
    if step == "review":
        transfer = record["transfer"]
        _require(transfer and transfer["last"]["correct"], "先完成换情境判断，再预约复习。")
        _require(time.time() >= transfer["last"]["at"] + REVIEW_DELAY, "间隔复习会在三天后开放，先让知识沉淀一下。")
    answer = {**value, "at": int(time.time()),
              "correct": value["choice"] == question["answer"] and value["reason"] == question["reason"],
              "assisted": record["review_help"] if step == "review" else
              record["help"] or save["hints"][target] > 0
              or bool(record["run"] and record["run"]["assisted"])}
    previous = record[step]
    record[step] = {"first": previous["first"] if previous else deepcopy(answer),
                    "last": answer, "attempts": min(10000, previous["attempts"] + 1) if previous else 1}


def apply_learning_action(save, action):
    """处理实验动作；不接受客户端提供的正确性或掌握等级。"""
    if action.get("type") != "learning_play":
        return False
    target, step, value = action.get("target"), action.get("step"), action.get("value")
    _require(set(action) == {"type", "target", "step", "value"} and target in PILOTS)
    _require(step in (*STEPS, "help", "lab"))
    record = save.setdefault("learning", {}).setdefault(target, empty_record())
    if step in STEPS:
        _answer(save, target, record, step, value)
    elif step == "help":
        _require(value is None)
        mark_hint(save, target)
    else:
        from .learning_play_labs import operate
        record["lab"] = operate(target, value, record["lab"])
    if target not in save["inspected"]:
        save["inspected"].append(target)
    record["revision"] += 1
    return True


def mark_hint(save, target):
    """本轮帮助与延迟复习的帮助分别记录，允许学习后独立回忆。"""
    if target not in PILOTS:
        return
    record = save.setdefault("learning", {}).setdefault(target, empty_record())
    record["help"] = True
    transfer = record["transfer"]
    if transfer and time.time() >= transfer["last"]["at"] + REVIEW_DELAY:
        record["review_help"] = True
    record["revision"] += 1


def learning_feedback(save, target):
    """返回已揭晓的解析，不提前泄露迁移或复习答案。"""
    record = save.get("learning", {}).get(target)
    if not record:
        return {}
    result = {step: PILOTS[target][step]["explanation"] for step in STEPS if record[step]}
    if record["help"]:
        result["hint"] = PILOTS[target]["hint"]
    return result


def _validate_answer(answer, question):
    _require(isinstance(answer, dict) and set(answer) == {"choice", "reason", "correct", "assisted", "at"})
    for key, options in (("choice", "options"), ("reason", "reasons")):
        _require(type(answer[key]) is int and 0 <= answer[key] < len(question[options]))
    _require(type(answer["correct"]) is bool and type(answer["assisted"]) is bool)
    _require(type(answer["at"]) is int and 0 <= answer["at"] <= 2**53 - 1)
    _require(answer["correct"] == (answer["choice"] == question["answer"] and answer["reason"] == question["reason"]))


def validate_learning(learning):
    """严格检查导入的学习记录，并保留旧存档的空证据语义。"""
    _require(isinstance(learning, dict) and set(learning) <= set(PILOTS))
    for target, record in learning.items():
        _require(isinstance(record, dict) and set(record) == set(empty_record()))
        _require(type(record["help"]) is bool and type(record["review_help"]) is bool)
        _require(type(record["revision"]) is int and 0 <= record["revision"] <= 2**53 - 1)
        for step in STEPS:
            evidence = record[step]
            if evidence is None:
                continue
            _require(isinstance(evidence, dict) and set(evidence) == {"first", "last", "attempts"})
            _require(type(evidence["attempts"]) is int and 1 <= evidence["attempts"] <= 10000)
            for answer in (evidence["first"], evidence["last"]):
                _validate_answer(answer, PILOTS[target][step])
            _require(evidence["last"]["at"] >= evidence["first"]["at"])
        _validate_run(record["run"])
        if record["transfer"] or record["review"]:
            _require(record["run"] is not None)
        if record["review"]:
            _require(record["transfer"] is not None)
            _require(record["review"]["first"]["at"] >= record["transfer"]["first"]["at"] + REVIEW_DELAY)
        if record["lab"] is not None:
            from .learning_play_labs import validate_lab
            validate_lab(target, record["lab"])


def _validate_run(run):
    if run is None:
        return
    _require(isinstance(run, dict) and set(run) == {"code_hash", "revision", "at", "assisted"})
    _require(isinstance(run["code_hash"], str) and len(run["code_hash"]) == 64
             and all(c in "0123456789abcdef" for c in run["code_hash"]))
    _require(type(run["assisted"]) is bool)
    for field in ("revision", "at"):
        _require(type(run[field]) is int and 0 <= run[field] <= 2**53 - 1)
