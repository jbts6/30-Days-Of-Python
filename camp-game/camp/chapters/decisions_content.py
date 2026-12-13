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
    "seed": "",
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
      {"code": "if、elif、else", "text": "同一组分支按从上到下的顺序匹配，只有第一个成立的分支会执行。多个独立的 if 则会各自判断。"},
      {"code": "区间端点", "text": "严格小于不含边界，小于等于包含边界。前一个条件已经排除的范围，后续分支不会再遇到。"}
    ],
    "hints": [
      "两个独立if可能对同一个温度打印两次。",
      "让温度逐个经过分界值。",
      "用 0 和 20 验证两个边界各自只命中一个分支。"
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
    "seed": "",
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
      {"code": "and · 逻辑与", "text": "只有两侧条件都成立时，整体才为真。左侧已经为假时会跳过右侧的求值。"},
      {"code": "not · 取反", "text": "把后面的真值反转为布尔值。它的优先级高于 and，可以用括号明确取反范围。"}
    ],
    "hints": [
      "第二组已经准备好，但仍然下雨。",
      "找出两个条件中表述为否定的那一个。",
      "分别想象只有一项满足和两项都满足的情形。"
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
    "seed": "",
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
      {"code": "or · 逻辑或", "text": "只要至少有一项为真，整体就为真。左侧已为真时会跳过右侧。"},
      {"code": "布尔条件", "text": "逻辑运算可以直接放进分支条件。多个条件同时成立时，同一分支仍只执行一次。"}
    ],
    "hints": [
      "两种警报只响一种，也不能漏掉。",
      "把四种真假组合列出来。",
      "两种警报都响时，也应只有一行响应。"
    ],
    "reference_title": "第3、9天 · 逻辑与条件",
    "label": "岔路上的判断",
    "view": "plain"
  },
  {
    "id": "route_choice",
    "name": "雨棚路牌",
    "title": "嵌套决策与条件表达式",
    "description": "用嵌套条件选择路线。下雨且有棚 covered 时打印室内，下雨没棚打印等待，不下雨打印山路。第二行用条件表达式判断 fuel，至少 5 打印够用，否则打印补给。",
    "goal": "用嵌套条件选择路线。下雨且有棚 covered 时打印室内，下雨没棚打印等待，不下雨打印山路。第二行用条件表达式判断 fuel，至少 5 打印够用，否则打印补给。",
    "clue": "缩进的if可以放在另一个if里面，表示先作一层决定。a if condition else b是有返回值的条件表达式，用于简短的二选一。",
    "seed": "",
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
      {"code": "嵌套 if", "text": "内层判断属于外层的某个分支。else 与对应的 if 左对齐，缩进决定哪种情况下才检查内层条件。"},
      {"code": "条件表达式", "text": "形式为 真值表达式 if 条件 else 假值表达式。它产生一个值，只计算被选中的一边。"}
    ],
    "hints": [
      "雨棚只在下雨后才影响路线，燃料说明仍要单独输出。",
      "用嵌套分支表达路线判断，另一个独立选择用条件表达式。",
      "不下雨时改变是否有棚，路线应该一致。燃料恰好为 5 时再核对第二行。"
    ],
    "reference_title": "第3、9天 · 逻辑与条件",
    "label": "岔路上的判断",
    "view": "plain"
  }
]
'''))
