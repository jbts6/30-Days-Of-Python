"""把范围缩到答案处：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("binary_search", 25, 94, "docs/design/algorithm-field-guide.md", json.loads(r'''
[
  {
    "id": "binary_trace",
    "name": "闭区间搜索台",
    "title": "循环收缩直到找到或耗尽",
    "description": "写函数在 items 中按闭区间二分查找 wanted。每轮打印左端、中点、右端下标，最后打印命中的下标，找不到打印 -1。重复目标允许返回实际检查到的任一匹配位置。",
    "goal": "写函数在 items 中按闭区间二分查找 wanted。每轮打印左端、中点、右端下标，最后打印命中的下标，找不到打印 -1。重复目标允许返回实际检查到的任一匹配位置。",
    "clue": "两个端点相等时还有一个候选。每轮继续之前，候选数量必须比先前少，否则循环可能停在同一位置。",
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
      "node:FloorDiv",
      "node:Compare"
    ],
    "kind": "binary_trace",
    "syntax": [
      {"code": "while · 闭区间", "text": "两个端点相等时还有一个候选。每轮继续之前，候选数量必须比先前少，否则循环可能停在同一位置。"},
      {"code": "return · 提前结束", "text": "从循环内返回会终止整个函数。输出查找轨迹时，更新边界前后的数字对应不同的时刻。"}
    ],
    "hints": [
      "只剩一个位置时仍要比较；把<=写成<会漏掉它。",
      "记录的是这一轮开始时的边界。",
      "查找函数返回之后还要报告结果，空输入没有轨迹行。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把范围缩到答案处",
    "view": "window"
  },
  {
    "id": "binary_edges",
    "name": "边界复核站",
    "title": "独立处理空表与重复目标",
    "description": "写函数在有序的 items 中用闭区间二分查找 wanted。每轮打印左端、中点、右端下标，最后打印实际命中的下标或 -1。重复值不要求命中第一处。",
    "goal": "写函数在有序的 items 中用闭区间二分查找 wanted。每轮打印左端、中点、右端下标，最后打印实际命中的下标或 -1。重复值不要求命中第一处。",
    "clue": "先想空表初始区间，再想首尾命中和目标落在间隙。重复值只需找到一个相等位置，无需额外遍历全表。",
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
      {"code": "二分查找 · 重复值", "text": "相同的值可能占据一段连续位置。查到任一匹配位置与查到第一处匹配，需要不同的停止规则。"},
      {"code": "整数下标", "text": "列表的下标须为整数。普通除法会产生浮点数，整除可以保留整数类型。"}
    ],
    "hints": [
      "不要为重复值写固定位置，换组条件下相等位置会改变。",
      "用只剩一个候选的例子核对终止条件。",
      "确认返回的下标确实在某一轮被访问过。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把范围缩到答案处",
    "view": "window"
  },
  {
    "id": "binary_cost",
    "name": "两条搜索路线表",
    "title": "用实际次数比较搜索方法",
    "description": "用函数分别在 items 中顺序查找和二分查找 wanted。先逐轮打印二分的左端、中点、右端下标，再打印二分结果下标或 -1。最后两行分别打印顺序比较次数和二分轮数，命中即停止。",
    "goal": "用函数分别在 items 中顺序查找和二分查找 wanted。先逐轮打印二分的左端、中点、右端下标，再打印二分结果下标或 -1。最后两行分别打印顺序比较次数和二分轮数，命中即停止。",
    "clue": "一次二分轮次检查一个中点。记录真实轮数，再和顺序从头找的次数对照；二分并非每一组都更少，首项命中就是反例。",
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
      "node:FloorDiv",
      "node:AugAssign"
    ],
    "kind": "binary_cost",
    "syntax": [
      {"code": "比较次数", "text": "顺序查找一次检查一个位置，二分查找一次检查一个中点。两种方法的计数单位都是实际检查的候选数。"},
      {"code": "作用域与返回值", "text": "不同函数调用各自拥有局部变量。函数可以把位置和本次累计的次数一起返回给调用方。"}
    ],
    "hints": [
      "先看真实次数，不要把“二分总是更快”写成固定结论。",
      "让两种查找各自记账，只有实际访问候选时才计一次。",
      "目标就在第一项时，顺序查找甚至可能更早命中。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把范围缩到答案处",
    "view": "window"
  }
]
'''))
