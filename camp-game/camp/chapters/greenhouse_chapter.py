"""温室章节的条件、课程和执行适配。"""
from .greenhouse_content import GREENHOUSE_LESSONS
from . import greenhouse_rules as rules
from .greenhouse_execution import experiment_snapshot, experiment_message, run_experiment


class GreenhouseChapter:
    """比较与分支课程绑定公开传感器条件。"""
    id = "greenhouse"
    title = "温室醒来"
    lessons = GREENHOUSE_LESSONS
    prerequisites = {key: rules.PREREQUISITES[key] for key in GREENHOUSE_LESSONS}

    def initial_state(self):
        """返回本章初始读数。"""
        return rules.initial_conditions()

    def validate_state(self, state):
        """严格检查传感器状态。"""
        return rules.validate_conditions(state)

    def apply_action(self, save, action):
        """处理本章实验条件，其余操作交给共享流程。"""
        if action["type"] != "experiment":
            return False
        rules.change_conditions(save, action)
        return True

    def before_run(self, lesson, code, state):
        """运行前确认预测，并生成条件快照。"""
        if lesson == "water" and state["prediction"] is None:
            raise ValueError("先预测当前水位是否低于 50，选择 True 或 False 再运行。")
        return experiment_snapshot(lesson, code, state)

    def run(self, runner, lesson, code, state, cancel):
        """在一批容器执行中检查所有公开读数。"""
        return run_experiment(runner, lesson, code, state, cancel)

    def judgement(self, lesson, code, output, experiment=None):
        """给出实验结论与首个反例。"""
        if experiment is None:
            return False, "请运行全部公开条件后再试用。"
        return experiment.get("passed") is True, experiment_message(experiment)

    def validate_proof(self, lesson, code, state, proof):
        """校验完整的温室待激活证据。"""
        rules.validate_proof(lesson, code, state, proof)
