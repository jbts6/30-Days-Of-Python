"""巡检调度台：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("scheduling", 17, 68, "Chinese/10_loops.md", json.loads(r'''
[
  {
    "id": "index_route",
    "name": "位置刻度尺",
    "title": "按下标走遍清单",
    "description": "用range(len(items))依次打印下标与对应条目，以空格分隔；空清单没有输出。",
    "goal": "用range(len(items))依次打印下标与对应条目，以空格分隔；空清单没有输出。",
    "clue": "len(items)给出长度，range(length)从0到length之前。items[i]读取该位置；最后一个合法下标是长度减1。",
    "seed": "for item in items:\n    print(item)",
    "roles": {
      "items": "按顺序排列的站点"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "items": [
            "门",
            "桥",
            "塔"
          ]
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "items": [
            "树"
          ]
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "items": []
        }
      }
    ],
    "requires": [
      "call:range",
      "call:len",
      "node:Subscript"
    ],
    "kind": "index_route",
    "syntax": [
      {
        "code": "for i in range(len(values)):\n    print(i, values[i])",
        "text": "len(items)给出长度，range(length)从0到length之前。items[i]读取该位置；最后一个合法下标是长度减1。"
      }
    ],
    "hints": [
      "从1开始会漏掉第一项，也可能访问到不存在的位置。",
      "语法形状：for i in range(len(values)):\n    print(i, values[i])",
      "另一个题材的例子：\nletters = [\"甲\", \"乙\"]\nfor n in range(len(letters)):\n    print(n, letters[n])"
    ],
    "reference_title": "第10、11、17天 · 循环、返回与解包",
    "label": "巡检调度台",
    "view": "plain"
  },
  {
    "id": "paired_route",
    "name": "并排行程表",
    "title": "配对并给记录编号",
    "description": "把names与counts按位置配对，再从1开始编号；每行打印编号、名字和数量。长度不同时以较短清单为准。",
    "goal": "把names与counts按位置配对，再从1开始编号；每行打印编号、名字和数量。长度不同时以较短清单为准。",
    "clue": "zip把多张清单按位置配对，到最短清单结束。enumerate(pairs, 1)同时给出从1开始的编号；可用嵌套解包接住一对值。",
    "seed": "for name in names:\n    print(name)",
    "roles": {
      "names": "站点名字",
      "counts": "对应物资数"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "names": [
            "桥",
            "塔"
          ],
          "counts": [
            2,
            5
          ]
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "names": [
            "门",
            "树"
          ],
          "counts": [
            3
          ]
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "names": [],
          "counts": []
        }
      }
    ],
    "requires": [
      "call:zip",
      "call:enumerate"
    ],
    "kind": "paired_route",
    "syntax": [
      {
        "code": "for number, (key, value) in enumerate(zip(keys, values), 1):\n    ...",
        "text": "zip把多张清单按位置配对，到最短清单结束。enumerate(pairs, 1)同时给出从1开始的编号；可用嵌套解包接住一对值。"
      }
    ],
    "hints": [
      "第三组没有记录，第二组多出来的名字也不该被猜一个数量。",
      "语法形状：for number, (key, value) in enumerate(zip(keys, values), 1):\n    ...",
      "另一个题材的例子：\nfor n, (city, rain) in enumerate(zip([\"北\", \"南\"], [1, 4]), 1):\n    print(n, city, rain)"
    ],
    "reference_title": "第10、11、17天 · 循环、返回与解包",
    "label": "巡检调度台",
    "view": "plain"
  },
  {
    "id": "skip_stops",
    "name": "暂停检修牌",
    "title": "跳过本轮与暂留空位",
    "description": "stops中只打印正数；遇到0先用pass保留检修占位，再用continue跳过非正数。",
    "goal": "stops中只打印正数；遇到0先用pass保留检修占位，再用continue跳过非正数。",
    "clue": "pass什么也不做，只让暂未填写的代码块保持合法。continue立刻跳到下一轮；它和结束整个循环的break不同。",
    "seed": "for stop in stops:\n    print(stop)",
    "roles": {
      "stops": "整数站点状态，正数表示可巡检"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "stops": [
            1,
            -1,
            2,
            0
          ]
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "stops": [
            0,
            -2
          ]
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "stops": [
            3
          ]
        }
      }
    ],
    "requires": [
      "node:Continue",
      "node:Pass"
    ],
    "kind": "skip_stops",
    "syntax": [
      {
        "code": "if placeholder:\n    pass\nif should_skip:\n    continue",
        "text": "pass什么也不做，只让暂未填写的代码块保持合法。continue立刻跳到下一轮；它和结束整个循环的break不同。"
      }
    ],
    "hints": [
      "非正数后面可能还有正常站点，不能把整段巡检结束。",
      "语法形状：if placeholder:\n    pass\nif should_skip:\n    continue",
      "另一个题材的例子：\nfor value in [4, -1, 6]:\n    if value < 0:\n        continue\n    print(value)"
    ],
    "reference_title": "第10、11、17天 · 循环、返回与解包",
    "label": "巡检调度台",
    "view": "plain"
  },
  {
    "id": "first_marker",
    "name": "找到即停旗",
    "title": "break与循环的else",
    "description": "打印items里wanted第一次出现的下标，找到后break；如果整轮未找到，用循环else打印-1。",
    "goal": "打印items里wanted第一次出现的下标，找到后break；如果整轮未找到，用循环else打印-1。",
    "clue": "break结束最近一层循环；for的else仅在没有被break打断时执行，包括空列表。循环else与if的else不要混淆。",
    "seed": "for i in range(len(items)):\n    if items[i] == wanted:\n        print(i)",
    "roles": {
      "items": "可能重复的清单",
      "wanted": "目标值"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "items": [
            3,
            2,
            2
          ],
          "wanted": 2
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "items": [
            1,
            3
          ],
          "wanted": 8
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "items": [],
          "wanted": 1
        }
      }
    ],
    "requires": [
      "node:Break",
      "loop_else"
    ],
    "kind": "first_marker",
    "syntax": [
      {
        "code": "for item in values:\n    if condition:\n        break\nelse:\n    ...",
        "text": "break结束最近一层循环；for的else仅在没有被break打断时执行，包括空列表。循环else与if的else不要混淆。"
      }
    ],
    "hints": [
      "有重复目标时只打印第一次；空清单也要说明没有找到。",
      "语法形状：for item in values:\n    if condition:\n        break\nelse:\n    ...",
      "另一个题材的例子：\nfor number in [3, 7]:\n    if number == 7:\n        print(\"到了\")\n        break\nelse:\n    print(\"未到\")"
    ],
    "reference_title": "第10、11、17天 · 循环、返回与解包",
    "label": "巡检调度台",
    "view": "plain"
  }
]
'''))
