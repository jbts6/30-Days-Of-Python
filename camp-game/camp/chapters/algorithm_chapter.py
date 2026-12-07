"""用真实状态轨迹核验算法；运行与存档证明走同一比较路径。"""
from .scenario_chapter import ScenarioChapter
from .progression_rules import concept_error
from .algorithm_oracles import expected_algorithm
from .algorithm_validation import sort_output_matches, binary_output_matches

TRACE_SORTS = {"bubble_rounds", "bubble_stop", "selection_rounds", "insertion_rounds", "insertion_transfer"}
COPY_OPERATIONS = TRACE_SORTS | {"adjacent_swap", "bubble_pass", "bubble_peak", "bubble_count", "selection_place", "prefix_insert", "shift_gap"}


class AlgorithmChapter(ScenarioChapter):
    """整数小样本算法课，不修改执行器或引入追踪接口。"""

    def rule_error(self, target, code):
        """检查玩家确实写出比较与迭代，而非调用排序查找捷径。"""
        required = [*self.rules[target], *(["copy"] if self.kinds[target] in COPY_OPERATIONS else [])]
        return concept_error(self.lessons[target], required, code, algorithm=True)

    def expected_output(self, target, values):
        """提供公开的参考轨迹，不把它当作玩家实际执行结果。"""
        return expected_algorithm(self.kinds[target], values)

    def check_output(self, target, values, actual, expected):
        """核对轨迹、允许的变体与计数，拒绝只打印最终有序结果。"""
        kind = self.kinds[target]
        if kind in TRACE_SORTS:
            return sort_output_matches(actual, expected)
        if kind == "bubble_count":
            if not isinstance(actual, str) or "\n" not in actual:
                return False
            trace, count = actual.rsplit("\n", 1)
            expected_trace, expected_count = expected.rsplit("\n", 1)
            return count == expected_count and sort_output_matches(trace, expected_trace)
        if kind in ("binary_trace", "binary_edges", "binary_cost"):
            return binary_output_matches(actual, values, cost=kind == "binary_cost")
        return actual == expected

    def judgement(self, lesson, code, output, experiment=None):
        """在冒泡方向不同的情况下说明练习约定，不冒称算法本身错误。"""
        passed, message = super().judgement(lesson, code, output, experiment)
        if not passed and self.kinds[lesson].startswith("bubble") and experiment and not experiment["rule_message"]:
            message += " 本关从左向右把较大值移到右端；向左移动最小值是另一种冒泡变体，逐趟状态会不同。"
        return passed, message
