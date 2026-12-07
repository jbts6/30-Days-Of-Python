"""把范围缩到答案处：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("binary_search", 25, 94, "docs/design/algorithm-field-guide.md", json.loads(r'''
[
  {
    "id": "binary_trace",
    "name": "闭区间搜索台",
    "title": "循环收缩直到找到或耗尽",
    "description": "用闭区间二分：每轮先打印left mid right，最终打印下标；找不到打印-1。重复目标允许返回实际检查到的任一正确位置。",
    "goal": "用闭区间二分：每轮先打印left mid right，最终打印下标；找不到打印-1。重复目标允许返回实际检查到的任一正确位置。",
    "clue": "while left<=right时区间仍有候选。相等可return；其他情况排除已比较的中点。循环结束仍未命中才返回-1。",
    "seed": "def search(values, target):\n    left = 0\n    right = len(values) - 1\n    while left < right:\n        mid = (left + right) // 2\n        print(left, mid, right)\n        return -1\n    return -1\nprint(search(items, wanted))",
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
      "node:FloorDiv",
      "node:Compare"
    ],
    "kind": "binary_trace",
    "syntax": [
      {
        "code": "while left <= right:\n    mid = (left + right) // 2\n    print(left, mid, right)",
        "text": "while left<=right时区间仍有候选。相等可return；其他情况排除已比较的中点。循环结束仍未命中才返回-1。"
      }
    ],
    "hints": [
      "只剩一个位置时仍要比较；把<=写成<会漏掉它。",
      "语法形状：while left <= right:\n    mid = (left + right) // 2\n    print(left, mid, right)",
      "另一个题材的例子：\nleft, right = 0, 0\nprint(left <= right)\nprint(left < right)"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把范围缩到答案处",
    "view": "window"
  },
  {
    "id": "binary_edges",
    "name": "边界复核站",
    "title": "独立处理空表与重复目标",
    "description": "在新的有序清单上独立写出同样的闭区间二分轨迹与结果。必须真实访问返回的位置；不要求首个或最后一个重复值。",
    "goal": "在新的有序清单上独立写出同样的闭区间二分轨迹与结果。必须真实访问返回的位置；不要求首个或最后一个重复值。",
    "clue": "先想空表初始区间，再想首尾命中和目标落在间隙。重复值只需找到一个相等位置，无需额外遍历全表。",
    "seed": "# 自行定义查找函数并打印实际窗口\npass",
    "roles": {
      "items": "已按升序排列的整数列表，可能为空或重复",
      "wanted": "要查找的整数"
    },
    "scenarios": [
      {
        "label": "空清单",
        "inputs": {
          "items": [],
          "wanted": 0
        }
      },
      {
        "label": "单项命中",
        "inputs": {
          "items": [
            -2
          ],
          "wanted": 1
        }
      },
      {
        "label": "重复目标",
        "inputs": {
          "items": [
            1,
            1,
            1,
            1
          ],
          "wanted": 1
        }
      },
      {
        "label": "负数目标",
        "inputs": {
          "items": [
            -8,
            -3,
            2,
            9
          ],
          "wanted": -3
        }
      },
      {
        "label": "首项目标",
        "inputs": {
          "items": [
            0,
            2,
            4,
            6
          ],
          "wanted": 0
        }
      },
      {
        "label": "末项目标",
        "inputs": {
          "items": [
            0,
            2,
            4,
            6
          ],
          "wanted": 6
        }
      },
      {
        "label": "目标不存在",
        "inputs": {
          "items": [
            0,
            2,
            4,
            6
          ],
          "wanted": 3
        }
      }
    ],
    "requires": [
      "return_loop",
      "node:FloorDiv",
      "node:Compare"
    ],
    "kind": "binary_edges",
    "syntax": [
      {
        "code": "空表right=-1 / 单项left==right",
        "text": "先想空表初始区间，再想首尾命中和目标落在间隙。重复值只需找到一个相等位置，无需额外遍历全表。"
      }
    ],
    "hints": [
      "不要为重复值写固定位置，换组条件下相等位置会改变。",
      "语法形状：空表right=-1 / 单项left==right",
      "另一个题材的例子：\nvalues = [4, 4]\nprint(values[0] == values[1])"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把范围缩到答案处",
    "view": "window"
  },
  {
    "id": "binary_cost",
    "name": "两条搜索路线表",
    "title": "用实际次数比较搜索方法",
    "description": "先打印二分每轮left mid right，再打印找到的下标；最后两行分别打印顺序查找的比较次数、二分实际轮数。两种方法都在命中时停止。",
    "goal": "先打印二分每轮left mid right，再打印找到的下标；最后两行分别打印顺序查找的比较次数、二分实际轮数。两种方法都在命中时停止。",
    "clue": "一次二分轮次检查一个中点。记录真实轮数，再和顺序从头找的次数对照；二分并非每一组都更少，首项命中就是反例。",
    "seed": "print(-1)\nprint(len(items))\nprint(0)",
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
      "node:FloorDiv",
      "node:AugAssign"
    ],
    "kind": "binary_cost",
    "syntax": [
      {
        "code": "steps += 1\n# 返回结果时同时返回steps",
        "text": "一次二分轮次检查一个中点。记录真实轮数，再和顺序从头找的次数对照；二分并非每一组都更少，首项命中就是反例。"
      }
    ],
    "hints": [
      "先看真实次数，不要把“二分总是更快”写成固定结论。",
      "语法形状：steps += 1\n# 返回结果时同时返回steps",
      "另一个题材的例子：\nwalk_steps = 1\njump_steps = 2\nprint(walk_steps < jump_steps)"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把范围缩到答案处",
    "view": "window"
  }
]
'''))
