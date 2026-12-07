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
    "seed": "print(items[0] == wanted)",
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
      {
        "code": "if len(values) > 0:\n    values[0] == target",
        "text": "查找从一次相等比较开始。先用长度保护下标0；空列表不能直接访问第一项。"
      }
    ],
    "hints": [
      "没有第一盏灯的时候，不能假装比较过一次。",
      "语法形状：if len(values) > 0:\n    values[0] == target",
      "另一个题材的例子：\nletters = [\"北\"]\nif len(letters) > 0:\n    print(letters[0] == \"南\")"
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
    "seed": "def find(values, target):\n    for i in range(len(values)):\n        if values[i] != target:\n            return i\n    return -1\nprint(find(items, wanted))",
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
      {
        "code": "for i in range(len(values)):\n    if values[i] == target:\n        return i",
        "text": "顺序查找逐项比较。命中就return下标；循环结束后才return -1。重复值返回第一次出现的位置。"
      }
    ],
    "hints": [
      "第一项不相等时应继续；重复目标则要在第一次相等时停下。",
      "语法形状：for i in range(len(values)):\n    if values[i] == target:\n        return i",
      "另一个题材的例子：\ndef first_small(values):\n    for i in range(len(values)):\n        if values[i] < 3:\n            return i\n    return -1"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "一盏一盏找过去",
    "view": "sort"
  },
  {
    "id": "linear_cost",
    "name": "实际步数表",
    "title": "结果和比较次数分开看",
    "description": "按同样的顺序查找，分两行打印首次下标、实际相等比较次数；空清单次数为0。",
    "goal": "按同样的顺序查找，分两行打印首次下标、实际相等比较次数；空清单次数为0。",
    "clue": "每检查一个条目，次数加1；return可把位置和次数打包返回，再解包。不存在时要检查全部条目。",
    "seed": "print(-1)\nprint(len(items))",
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
      {
        "code": "steps += 1\nreturn position, steps",
        "text": "每检查一个条目，次数加1；return可把位置和次数打包返回，再解包。不存在时要检查全部条目。"
      }
    ],
    "hints": [
      "最后一个位置和找不到时都走得很远，但返回值不同。",
      "语法形状：steps += 1\nreturn position, steps",
      "另一个题材的例子：\nchecks = 0\nfor value in [8, 4]:\n    checks += 1\nprint(checks)"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "一盏一盏找过去",
    "view": "sort"
  }
]
'''))
