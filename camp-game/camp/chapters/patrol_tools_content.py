"""巡检工具架：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("patrol_tools", 18, 72, "Chinese/10_loops.md", json.loads(r'''
[
  {
    "id": "grid_patrol",
    "name": "方格巡检区",
    "title": "内层循环为每一行重新开始",
    "description": "按行优先打印rows×columns的坐标，格式为行号:列号，从0开始；任一维为0则没有输出。",
    "goal": "按行优先打印rows×columns的坐标，格式为行号:列号，从0开始；任一维为0则没有输出。",
    "clue": "外层循环每走到一行，内层循环都完整走过列。内层用自己的变量，不要覆盖行号。",
    "seed": "for row in range(rows):\n    print(row, columns)",
    "roles": {
      "rows": "非负行数",
      "columns": "非负列数"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "rows": 2,
          "columns": 3
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "rows": 1,
          "columns": 2
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "rows": 0,
          "columns": 3
        }
      }
    ],
    "requires": [
      "nested_loop"
    ],
    "kind": "grid_patrol",
    "syntax": [
      {
        "code": "for row in range(height):\n    for column in range(width):\n        ...",
        "text": "外层循环每走到一行，内层循环都完整走过列。内层用自己的变量，不要覆盖行号。"
      }
    ],
    "hints": [
      "两行三列应产生六个位置，而不是两个。",
      "语法形状：for row in range(height):\n    for column in range(width):\n        ...",
      "另一个题材的例子：\nfor floor in range(2):\n    for room in range(2):\n        print(f\"{floor}-{room}\")"
    ],
    "reference_title": "第10、11、17天 · 循环、返回与解包",
    "label": "巡检工具架",
    "view": "plain"
  },
  {
    "id": "swap_posts",
    "name": "换位轨道",
    "title": "交换列表中的两个位置",
    "description": "先用list(items)建副本，交换副本的a、b位置；分两行打印副本和原items。",
    "goal": "先用list(items)建副本，交换副本的a、b位置；分两行打印副本和原items。",
    "clue": "左侧可以是两个列表位置；右侧先取出原来的两个值，再一起赋给左侧。先复制，才能保留原清单。",
    "seed": "work = list(items)\nwork[a] = work[b]\nprint(work)\nprint(items)",
    "roles": {
      "items": "至少两个条目的列表",
      "a": "第一个有效下标",
      "b": "第二个有效下标"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "items": [
            3,
            1,
            2
          ],
          "a": 0,
          "b": 2
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "items": [
            4,
            4
          ],
          "a": 0,
          "b": 1
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "items": [
            1,
            2
          ],
          "a": 1,
          "b": 1
        }
      }
    ],
    "requires": [
      "call:list",
      "swap"
    ],
    "kind": "swap_posts",
    "syntax": [
      {
        "code": "copy = list(values)\ncopy[left], copy[right] = copy[right], copy[left]",
        "text": "左侧可以是两个列表位置；右侧先取出原来的两个值，再一起赋给左侧。先复制，才能保留原清单。"
      }
    ],
    "hints": [
      "分两次直接覆盖会丢掉其中一个旧值；同一位置交换应保持不变。",
      "语法形状：copy = list(values)\ncopy[left], copy[right] = copy[right], copy[left]",
      "另一个题材的例子：\nseats = [10, 20]\nseats[0], seats[1] = seats[1], seats[0]\nprint(seats)"
    ],
    "reference_title": "第10、11、17天 · 循环、返回与解包",
    "label": "巡检工具架",
    "view": "plain"
  },
  {
    "id": "rescue_return",
    "name": "及时返回哨",
    "title": "return可以从循环里离开函数",
    "description": "定义first_ready(values, limit)，返回首个至少为limit的值，找不到返回-1；调用它处理items与threshold并打印。",
    "goal": "定义first_ready(values, limit)，返回首个至少为limit的值，找不到返回-1；调用它处理items与threshold并打印。",
    "clue": "return结束整个函数，不只结束这一轮循环。没有命中时的return应放在循环外，否则还没检查后续条目就退出了。",
    "seed": "def first_ready(values, limit):\n    for value in values:\n        return -1\n    return -1\nprint(first_ready(items, threshold))",
    "roles": {
      "items": "按顺序检查的读数",
      "threshold": "最低可用读数"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "items": [
            1,
            7,
            8
          ],
          "threshold": 5
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "items": [
            2,
            3
          ],
          "threshold": 4
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "items": [],
          "threshold": 0
        }
      }
    ],
    "requires": [
      "return_loop",
      "node:FunctionDef"
    ],
    "kind": "rescue_return",
    "syntax": [
      {
        "code": "def find(values):\n    for value in values:\n        if condition:\n            return value\n    return fallback",
        "text": "return结束整个函数，不只结束这一轮循环。没有命中时的return应放在循环外，否则还没检查后续条目就退出了。"
      }
    ],
    "hints": [
      "第一项不合格，不代表后面的项也不合格。",
      "语法形状：def find(values):\n    for value in values:\n        if condition:\n            return value\n    return fallback",
      "另一个题材的例子：\ndef first_even(values):\n    for value in values:\n        if value % 2 == 0:\n            return value\n    return -1\nprint(first_even([3, 6, 8]))"
    ],
    "reference_title": "第10、11、17天 · 循环、返回与解包",
    "label": "巡检工具架",
    "view": "plain"
  }
]
'''))
