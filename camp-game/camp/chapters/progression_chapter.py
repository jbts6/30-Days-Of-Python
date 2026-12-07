"""基础补课的既有现场接口适配。"""
from .scenario_chapter import ScenarioChapter
from .progression_oracles import expected_progression
from .progression_rules import concept_error


class ProgressionChapter(ScenarioChapter):
    """各章只声明内容、依赖及所练概念。"""

    def rule_error(self, target, code):
        """保留真实多条件检查，额外核对概念使用。"""
        return concept_error(self.lessons[target], self.rules[target], code)

    def expected_output(self, target, values):
        """从该关输入计算独立预期。"""
        return expected_progression(target, values)
