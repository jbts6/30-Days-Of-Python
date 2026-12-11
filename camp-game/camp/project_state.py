"""项目章节的现场状态，不依赖章节注册导入顺序。"""


class ProjectState:
    """固定四组输入，切换现场只使旧证明失效。"""

    def initial_state(self):
        """创建独立的项目现场版本。"""
        return {"scenario": 0, "revision": 0}

    def validate_state(self, state):
        """验证公开条件索引与可精确保存的版本号。"""
        if not isinstance(state, dict) or set(state) != {"scenario", "revision"}:
            raise ValueError("项目现场状态不完整。")
        if type(state["scenario"]) is not int or not 0 <= state["scenario"] < self.scenario_count:
            raise ValueError("请选择项目列出的公开条件。")
        if type(state["revision"]) is not int or not 0 <= state["revision"] <= 2**53 - 1:
            raise ValueError("项目现场版本不正确。")
        return state

    def apply_action(self, save, action):
        """改变选择时保留草稿，并清除本章节的旧运行证明。"""
        if action["type"] != "scenario":
            return False
        if set(action) != {"type", "target", "scenario"}:
            raise ValueError("项目现场操作格式不正确。")
        previous = save["chapters"][self.id]
        state = {"scenario": action["scenario"], "revision": previous["revision"]}
        self.validate_state(state)
        if state != previous:
            state["revision"] += 1
            self.validate_state(state)
            save["chapters"][self.id] = state
            for target in self.lessons:
                save["ready"].pop(target, None)
        return True
