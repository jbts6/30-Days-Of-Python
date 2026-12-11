"""普通补课沿用四组真实Python执行与既有通关证明。"""
from ..chapters.scenario_chapter import ScenarioChapter
from ..chapters.progression_rules import concept_error


class SupplementalChapter(ScenarioChapter):
    """将声明式教学稿中的独立预期结果接入普通课程判题。"""
    entries = {}

    def rule_error(self, target, code):
        """要求玩家实际使用现场输入和本关教学概念。"""
        return concept_error(self.lessons[target], self.entries[target].get('requires', []), code)

    def expected_output(self, target, values):
        """只接受公开条件中的输入，预期值来自课程作者的独立推导。"""
        for case in self.entries[target]['cases']:
            if case['inputs'] == values:
                return case['expected']
        raise ValueError('输入不属于本关公开条件。')
