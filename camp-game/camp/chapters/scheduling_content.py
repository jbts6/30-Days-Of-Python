"""巡检调度台：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("scheduling", 17, 68, "Chinese/10_loops.md", json.loads(r'''
[
  {
    "id": "index_route",
    "name": "位置刻度尺",
    "title": "按下标走遍清单",
    "description": "用 range 和 len 遍历 items 的位置，每行打印下标与对应条目，以空格分隔。空清单没有输出。",
    "goal": "用 range 和 len 遍历 items 的位置，每行打印下标与对应条目，以空格分隔。空清单没有输出。",
    "clue": "len(items)给出长度，range(length)从0到length之前。items[i]读取该位置；最后一个合法下标是长度减1。",
    "seed": "",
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
      {"code": "range 与 len", "text": "len 返回元素个数。range 只给终点时从 0 开始，终点不算在内。空范围不会执行循环体。"},
      {"code": "[索引]", "text": "索引是一个位置，方括号读取的是该位置的内容。同一个值可以在不同位置重复出现。"}
    ],
    "hints": [
      "从1开始会漏掉第一项，也可能访问到不存在的位置。",
      "序列长度和最后一个可访问的位置相差多少？",
      "检查每行是否既有位置又有对应的内容。"
    ],
    "reference_title": "第10、11、17天 · 循环、返回与解包",
    "label": "巡检调度台",
    "view": "plain"
  },
  {
    "id": "paired_route",
    "name": "并排行程表",
    "title": "配对并给记录编号",
    "description": "用 zip 和 enumerate 把 names 与 counts 按位置配对，从 1 开始编号。每行打印编号、名字和数量。长度不同时以较短清单为准。",
    "goal": "用 zip 和 enumerate 把 names 与 counts 按位置配对，从 1 开始编号。每行打印编号、名字和数量。长度不同时以较短清单为准。",
    "clue": "zip把多张清单按位置配对，到最短清单结束。enumerate(pairs, 1)同时给出从1开始的编号；可用嵌套解包接住一对值。",
    "seed": "",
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
      {"code": "zip · 配对", "text": "每轮从各个输入中各取一项，形成一个元组。默认在最短的输入结束时停止。"},
      {"code": "enumerate · 编号", "text": "每轮给出一对值，分别是编号和原元素。start 参数控制第一个编号。原元素本身也可以是能继续解包的元组。"}
    ],
    "hints": [
      "第三组没有记录，第二组多出来的名字也不该被猜一个数量。",
      "配对得到的每个元素内部仍有两个值。",
      "检查第一条记录的编号，以及较长一边多出的元素去了哪里。"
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
    "seed": "",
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
      {"code": "pass · 占位", "text": "语法要求有语句但暂时无需动作时，可以用 pass 占位。执行后会继续到下一句。"},
      {"code": "continue · 跳过本轮", "text": "结束本轮尚未执行的部分，接着尝试下一轮。它只影响最近一层循环。"}
    ],
    "hints": [
      "非正数后面可能还有正常站点，不能把整段巡检结束。",
      "占位和结束本轮是两个独立动作。",
      "让零后面紧跟正数，检查后面的正数仍然会出现。"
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
    "seed": "",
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
      {"code": "break · 提前结束", "text": "退出最近一层循环，后面的元素不再访问。已执行的输出和赋值仍然有效。"},
      {"code": "循环的 else", "text": "与循环头对齐。正常遍历结束时会执行，包括空输入。通过 break 离开时会跳过这一段。"}
    ],
    "hints": [
      "有重复目标时只打印第一次；空清单也要说明没有找到。",
      "找出提前退出和自然结束各自意味着什么。",
      "用空清单检查，完全没有进入循环时也要能报告未找到。"
    ],
    "reference_title": "第10、11、17天 · 循环、返回与解包",
    "label": "巡检调度台",
    "view": "plain"
  }
]
'''))
