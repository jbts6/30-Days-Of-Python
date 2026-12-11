"""第一章的状态与执行适配。"""
from .camp_content import LESSONS
from .camp_rules import judge, valid_sign


class CampChapter:
    """营地基础课程保存广播路牌，不设置多条件实验。"""
    id = "camp"
    title = "营地的第一盏灯"
    lessons = LESSONS
    prerequisites = {"robot": (), "lamp": ("robot",), "radio": ("robot",)}

    def initial_state(self):
        """返回独立的章节状态。"""
        return {"revision": 0}

    def validate_state(self, state):
        """校验基础章节的稳定状态。"""
        if (not isinstance(state, dict) or set(state) not in ({"revision"}, {"revision", "sign"})
                or type(state["revision"]) is not int or state["revision"] != 0
                or ("sign" in state and not valid_sign(state["sign"]))):
            raise ValueError("营地状态不完整。")
        return state

    def apply_action(self, save, action):
        """基础任务使用共享观察、安装与激活流程。"""
        return False

    def before_run(self, lesson, code, state):
        """基础章节没有多条件实验快照。"""
        return None

    def run(self, runner, lesson, code, state, cancel):
        """通过同一隔离执行器完成基础运行。"""
        return runner.run(code, cancel), None

    def judgement(self, lesson, code, output, experiment=None):
        """委托基础语法目标判定。"""
        return judge(lesson, code, output)

    def validate_proof(self, lesson, code, state, proof):
        """校验基础任务待激活的真实输出与目标。"""
        self.validate_state(state)
        if proof["state_revision"] != 0 or proof["checks"] != [] or not judge(lesson, code, proof["output"])[0]:
            raise ValueError("营地代码目标尚未达标，请重新运行。")
