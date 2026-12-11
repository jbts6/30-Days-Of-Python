"""批量加工课的公开条件与判题。"""

import ast

from .batch_work_content import LESSONS, RULES
from .progression_rules import concept_error
from .scenario_chapter import ScenarioChapter


def _has_list_comprehension(code, *, loops=1, filtered=False):
    return any(
        isinstance(node, ast.ListComp)
        and len(node.generators) >= loops
        and (not filtered or any(part.ifs for part in node.generators))
        for node in ast.walk(ast.parse(code))
    )


class BatchWorkChapter(ScenarioChapter):
    """让同一小段 Python 在不同批次和边界输入上运行。"""

    id = "batch_work"
    title = "工坊里的批量加工"
    lessons = LESSONS
    prerequisites = {
        "convert_readings": ("light_pick", "parts_cost"),
        "filter_readings": ("convert_readings",),
        "flatten_batches": ("filter_readings",),
        "order_labels": ("flatten_batches",),
    }

    def rule_error(self, target, code):
        """检查课程要求的写法，运行结果还需通过全部公开条件。"""
        issue = concept_error(self.lessons[target], RULES[target], code)
        if issue:
            return issue
        if target == "filter_readings" and not _has_list_comprehension(code, filtered=True):
            return "把筛选条件写在推导式 for 后面的 if 子句里。"
        if target == "flatten_batches" and not _has_list_comprehension(code, loops=2):
            return "在同一个推导式里依次遍历批次和批次里的编号。"
        if target == "order_labels":
            nodes = ast.walk(ast.parse(code))
            if not any(
                isinstance(node, ast.Call) and isinstance(node.func, ast.Name)
                and node.func.id == "sorted"
                and any(keyword.arg == "key" and isinstance(keyword.value, ast.Lambda) for keyword in node.keywords)
                for node in nodes
            ):
                return "把 lambda 写作 sorted 的 key 参数，交给排序函数比较。"
        return ""

    def expected_output(self, target, values):
        """用独立的参考计算给出保持顺序的清单。"""
        if target == "convert_readings":
            return repr([length * 100 for length in values["lengths"]])
        if target == "filter_readings":
            return repr([level for level in values["readings"] if level >= values["limit"]])
        if target == "flatten_batches":
            numbers = []
            for key in ("first_batch", "second_batch", "third_batch"):
                numbers.extend(values[key])
            return repr(numbers)
        if target == "order_labels":
            return repr(sorted(values["labels"], key=lambda label: len(label.strip())))
        raise ValueError("找不到指定的批量加工任务。")
