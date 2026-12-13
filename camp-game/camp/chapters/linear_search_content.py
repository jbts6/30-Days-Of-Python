"""一盏一盏找过去：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("linear_search", 19, 75, "docs/design/algorithm-field-guide.md", json.loads(r'''
[
  {
    "id": "compare_first",
    "name": "第一盏信标",
    "title": "先明确一次比较",
    "description": "清单非空时打印首项是否等于wanted；空清单打印False。",
    "goal": "清单非空时打印首项是否等于wanted；空清单打印False。",
    "clue": "查找从一次相等比较开始。先用长度保护下标0；空列表不能直接访问第一项。",
    "seed": "",
    "roles": {
      "items": "已按升序排列的整数列表，可能为空或重复",
      "wanted": "要查找的整数"
    },
    "scenarios": [
      {
        "label": "空清单",
        "inputs": {
          "items": [],
          "wanted": 4
        }
      },
      {
        "label": "单项命中",
        "inputs": {
          "items": [
            5
          ],
          "wanted": 5
        }
      },
      {
        "label": "重复目标",
        "inputs": {
          "items": [
            2,
            2,
            4
          ],
          "wanted": 2
        }
      },
      {
        "label": "负数目标",
        "inputs": {
          "items": [
            -4,
            -1,
            3
          ],
          "wanted": -1
        }
      },
      {
        "label": "首项目标",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 1
        }
      },
      {
        "label": "末项目标",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 5
        }
      },
      {
        "label": "目标不存在",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 4
        }
      }
    ],
    "requires": [
      "call:len",
      "node:Compare",
      "node:If"
    ],
    "kind": "compare_first",
    "syntax": [
      {"code": "len 与 if", "text": "列表长度为零时没有合法索引。条件分支可以控制何时才求值，避免提前访问不存在的位置。"},
      {"code": "== · 相等比较", "text": "比较两个值是否相等，返回布尔值。单个等号用于赋值。"}
    ],
    "hints": [
      "没有第一盏灯的时候，不能假装比较过一次。",
      "把有没有首项与首项是否匹配分成两个判断。",
      "检查空输入有没有走到读取下标的那一步。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "一盏一盏找过去",
    "view": "sort"
  },
  {
    "id": "linear_position",
    "name": "逐项探测尺",
    "title": "找到就返回位置",
    "description": "定义查找函数，按下标从左到右检查items；打印wanted第一次出现的位置，不存在打印-1。",
    "goal": "定义查找函数，按下标从左到右检查items；打印wanted第一次出现的位置，不存在打印-1。",
    "clue": "顺序查找逐项比较。命中就return下标；循环结束后才return -1。重复值返回第一次出现的位置。",
    "seed": "",
    "roles": {
      "items": "已按升序排列的整数列表，可能为空或重复",
      "wanted": "要查找的整数"
    },
    "scenarios": [
      {
        "label": "空清单",
        "inputs": {
          "items": [],
          "wanted": 4
        }
      },
      {
        "label": "单项命中",
        "inputs": {
          "items": [
            5
          ],
          "wanted": 5
        }
      },
      {
        "label": "重复目标",
        "inputs": {
          "items": [
            2,
            2,
            4
          ],
          "wanted": 2
        }
      },
      {
        "label": "负数目标",
        "inputs": {
          "items": [
            -4,
            -1,
            3
          ],
          "wanted": -1
        }
      },
      {
        "label": "首项目标",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 1
        }
      },
      {
        "label": "末项目标",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 5
        }
      },
      {
        "label": "目标不存在",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 4
        }
      }
    ],
    "requires": [
      "return_loop",
      "node:Compare"
    ],
    "kind": "linear_position",
    "syntax": [
      {"code": "顺序查找 · 索引", "text": "索引从 0 开始，同一个值可以出现多次。按位置访问能区分第一次匹配和后续匹配。"},
      {"code": "return · 查找结果", "text": "return 会结束整个函数。只有循环自然走完，才知道所有候选都已检查。"}
    ],
    "hints": [
      "第一项不相等时应继续；重复目标则要在第一次相等时停下。",
      "函数在什么情况下能提前结束，什么情况下必须继续看？",
      "目标恰好在开头时应得到第一个下标，别把它当作未找到。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "一盏一盏找过去",
    "view": "sort"
  },
  {
    "id": "linear_cost",
    "name": "实际步数表",
    "title": "结果和比较次数分开看",
    "description": "写一个顺序查找函数，用增强赋值记录比较次数。分两行打印 wanted 在 items 中的首次下标和实际比较次数。找不到返回 -1，空清单次数为 0。",
    "goal": "写一个顺序查找函数，用增强赋值记录比较次数。分两行打印 wanted 在 items 中的首次下标和实际比较次数。找不到返回 -1，空清单次数为 0。",
    "clue": "每检查一个条目，次数加1；return可把位置和次数打包返回，再解包。不存在时要检查全部条目。",
    "seed": "",
    "roles": {
      "items": "已按升序排列的整数列表，可能为空或重复",
      "wanted": "要查找的整数"
    },
    "scenarios": [
      {
        "label": "空清单",
        "inputs": {
          "items": [],
          "wanted": 4
        }
      },
      {
        "label": "单项命中",
        "inputs": {
          "items": [
            5
          ],
          "wanted": 5
        }
      },
      {
        "label": "重复目标",
        "inputs": {
          "items": [
            2,
            2,
            4
          ],
          "wanted": 2
        }
      },
      {
        "label": "负数目标",
        "inputs": {
          "items": [
            -4,
            -1,
            3
          ],
          "wanted": -1
        }
      },
      {
        "label": "首项目标",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 1
        }
      },
      {
        "label": "末项目标",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 5
        }
      },
      {
        "label": "目标不存在",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 4
        }
      }
    ],
    "requires": [
      "return_loop",
      "node:AugAssign"
    ],
    "kind": "linear_cost",
    "syntax": [
      {"code": "计数器 · +=", "text": "增强赋值可以累计事件发生的次数。计数的单位由语句所在的位置决定，访问一次和找到一次含义不同。"},
      {"code": "return · 多个结果", "text": "逗号可以把多个值打包成一个元组返回。调用者可以按位置接收这些值。"}
    ],
    "hints": [
      "最后一个位置和找不到时都走得很远，但返回值不同。",
      "把每次实际发生的相等比较画成一格。",
      "命中的那一次也算一次比较，空输入则一次都没有。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "一盏一盏找过去",
    "view": "sort"
  }
]
'''))
