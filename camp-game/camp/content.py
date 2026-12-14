"""课程内容版本与可审计的内容迁移表。"""
from .retired_starters import HANDWRITTEN_STARTERS, PRACTICE_STARTERS
from .curriculum.builder import retired_project_seeds

CONTENT_VERSION = 1

# 只登记玩家从未编辑过的旧种子。revision > 0 的草稿永远按玩家内容保留。
RETIRED_SEEDS = {
    **{target: (source,) for target, source in PRACTICE_STARTERS.items()},
    "lamp": (
        "battery_a = 2\nbattery_b = 1\npower = battery_a + battery_b\nprint(power)",
    ),
    "radio": (
        'camp_name = "未命名"\nprint("欢迎来到" + camp_name + "营地！")',
        'camp_name = "未命名营地"\nprint("欢迎来到" + camp_name + "！")',
    ),
    "irrigation": (
        'if water_level < 50:\n    print("浇水")',
    ),
    "shade": (
        'if temperature > 30:\n    print("展开")\nelse:\n    print("收起")',
    ),
}

for target, code in HANDWRITTEN_STARTERS.items():
    RETIRED_SEEDS[target] = (*RETIRED_SEEDS.get(target, ()), code)

for target, seeds in retired_project_seeds().items():
    RETIRED_SEEDS[target] = (*RETIRED_SEEDS.get(target, ()), *seeds)

RETIRED_SEEDS["forest_battle"] += ("",)

# 后一版国家资料练习只预填了原示例的第一行数据。
RETIRED_SEEDS["dataset_topn_functions"] += (
    PRACTICE_STARTERS["dataset_topn_functions"].splitlines(keepends=True)[0],
)

# 内容版本升级只处理明确记录过的 ID 变更；空表代表当前版本没有重命名或删除。
CONTENT_MIGRATIONS = {}
