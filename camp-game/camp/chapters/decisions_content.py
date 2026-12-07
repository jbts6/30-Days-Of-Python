"""岔路上的判断：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("decisions", 16, 64, "Chinese/09_conditionals.md", json.loads(r'''
[
  {
    "id": "weather_branch",
    "name": "三色温标",
    "title": "互斥的多条分支",
    "description": "temperature低于0打印结冰，低于20但不低于0打印凉爽，其他打印温暖。只输出一行。",
    "goal": "temperature低于0打印结冰，低于20但不低于0打印凉爽，其他打印温暖。只输出一行。",
    "clue": "elif是前一个if未成立时才检查的分支。一条if/elif/else链只执行其中一块；注意0和20的边界。",
    "seed": "if temperature < 20:\n    print(\"凉爽\")\nelse:\n    print(\"温暖\")",
    "roles": {
      "temperature": "整数温度"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "temperature": -2
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "temperature": 0
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "temperature": 20
        }
      }
    ],
    "requires": [
      "node:If"
    ],
    "kind": "weather_branch",
    "syntax": [
      {
        "code": "if 条件:\n    ...\nelif 另一条件:\n    ...\nelse:\n    ...",
        "text": "elif是前一个if未成立时才检查的分支。一条if/elif/else链只执行其中一块；注意0和20的边界。"
      }
    ],
    "hints": [
      "两个独立if可能对同一个温度打印两次。",
      "语法形状：if 条件:\n    ...\nelif 另一条件:\n    ...\nelse:\n    ...",
      "另一个题材的例子：\nscore = 75\nif score < 60:\n    print(\"补练\")\nelif score < 90:\n    print(\"通过\")\nelse:\n    print(\"熟练\")"
    ],
    "reference_title": "第3、9天 · 逻辑与条件",
    "label": "岔路上的判断",
    "view": "plain"
  },
  {
    "id": "gate_logic",
    "name": "出发门闩",
    "title": "两个条件都满足才出发",
    "description": "ready为真且raining为假时打印出发，否则打印等待。用and和not表达。",
    "goal": "ready为真且raining为假时打印出发，否则打印等待。用and和not表达。",
    "clue": "and要求两边都成立；not反转真假。准备好和没有下雨必须同时满足。",
    "seed": "if ready:\n    print(\"出发\")\nelse:\n    print(\"等待\")",
    "roles": {
      "ready": "是否准备完毕",
      "raining": "是否正在下雨"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "ready": true,
          "raining": false
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "ready": true,
          "raining": true
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "ready": false,
          "raining": false
        }
      }
    ],
    "requires": [
      "node:And",
      "node:Not"
    ],
    "kind": "gate_logic",
    "syntax": [
      {
        "code": "condition_a and not condition_b",
        "text": "and要求两边都成立；not反转真假。准备好和没有下雨必须同时满足。"
      }
    ],
    "hints": [
      "第二组已经准备好，但仍然下雨。",
      "语法形状：condition_a and not condition_b",
      "另一个题材的例子：\ncharged = True\nbroken = False\nprint(charged and not broken)"
    ],
    "reference_title": "第3、9天 · 逻辑与条件",
    "label": "岔路上的判断",
    "view": "plain"
  },
  {
    "id": "warning_logic",
    "name": "双路警铃",
    "title": "任意一个条件就要行动",
    "description": "smoke或alarm任意一个为真打印巡检，两个都为假才打印安静。",
    "goal": "smoke或alarm任意一个为真打印巡检，两个都为假才打印安静。",
    "clue": "or只需一边成立。它不同于and；把三个条件组逐一代入会看出差别。",
    "seed": "if smoke and alarm:\n    print(\"巡检\")\nelse:\n    print(\"安静\")",
    "roles": {
      "smoke": "是否发现烟雾",
      "alarm": "传感器是否报警"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "smoke": true,
          "alarm": false
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "smoke": false,
          "alarm": true
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "smoke": false,
          "alarm": false
        }
      }
    ],
    "requires": [
      "node:Or"
    ],
    "kind": "warning_logic",
    "syntax": [
      {
        "code": "condition_a or condition_b",
        "text": "or只需一边成立。它不同于and；把三个条件组逐一代入会看出差别。"
      }
    ],
    "hints": [
      "两种警报只响一种，也不能漏掉。",
      "语法形状：condition_a or condition_b",
      "另一个题材的例子：\ndoor_open = False\nwindow_open = True\nprint(door_open or window_open)"
    ],
    "reference_title": "第3、9天 · 逻辑与条件",
    "label": "岔路上的判断",
    "view": "plain"
  },
  {
    "id": "route_choice",
    "name": "雨棚路牌",
    "title": "嵌套决策与条件表达式",
    "description": "下雨时，有棚covered打印室内，无棚打印等待；不下雨打印山路。第二行fuel至少5打印够用，否则补给。",
    "goal": "下雨时，有棚covered打印室内，无棚打印等待；不下雨打印山路。第二行fuel至少5打印够用，否则补给。",
    "clue": "缩进的if可以放在另一个if里面，表示先作一层决定。a if condition else b是有返回值的条件表达式，用于简短的二选一。",
    "seed": "print(\"山路\")\nprint(fuel)",
    "roles": {
      "raining": "是否下雨",
      "covered": "是否有可用雨棚",
      "fuel": "剩余燃料"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "raining": true,
          "covered": true,
          "fuel": 5
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "raining": true,
          "covered": false,
          "fuel": 2
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "raining": false,
          "covered": false,
          "fuel": 8
        }
      }
    ],
    "requires": [
      "nested_if",
      "node:IfExp"
    ],
    "kind": "route_choice",
    "syntax": [
      {
        "code": "if 外层条件:\n    if 内层条件:\n        ...\nvalue_a if condition else value_b",
        "text": "缩进的if可以放在另一个if里面，表示先作一层决定。a if condition else b是有返回值的条件表达式，用于简短的二选一。"
      }
    ],
    "hints": [
      "雨棚只在下雨后才影响路线，燃料说明仍要单独输出。",
      "语法形状：if 外层条件:\n    if 内层条件:\n        ...\nvalue_a if condition else value_b",
      "另一个题材的例子：\nscore = 3\nprint(\"长线\" if score > 4 else \"短线\")"
    ],
    "reference_title": "第3、9天 · 逻辑与条件",
    "label": "岔路上的判断",
    "view": "plain"
  }
]
'''))
