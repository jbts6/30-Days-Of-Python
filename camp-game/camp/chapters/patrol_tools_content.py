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
    "seed": "",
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
      {"code": "嵌套循环", "text": "外层每走一步，内层都会从头遍历。两层用不同的变量名，缩进最深处可以同时读取两个值。"},
      {"code": "range · 空范围", "text": "从 0 到不含上界的一段整数，上界为 0 时没有元素。任一层没有元素，最内层动作就不会执行。"}
    ],
    "hints": [
      "两行三列应产生六个位置，而不是两个。",
      "先写出一整行的列号，再看下一行的第一个列号。",
      "行数和列数不相等时，哪一个编号变化得更快？"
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
    "seed": "",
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
      {"code": "list · 浅复制", "text": "由已有列表创建新列表会复制外层容器。替换新列表的一个位置不会写到原列表。"},
      {"code": "解包赋值", "text": "右侧所有值会在写入之前算好。赋值目标除了变量名，还可以是列表中已有的位置。"}
    ],
    "hints": [
      "分两次直接覆盖会丢掉其中一个旧值；同一位置交换应保持不变。",
      "操作对象应有独立的外层容器。",
      "两个位置恰好相同时，副本和原件都应保持原有内容。"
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
    "seed": "",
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
      {"code": "def 与 return", "text": "形参是函数内部的名字，实参由调用者提供。return 会立刻退出整个函数，包括正在执行的循环。"},
      {"code": "缩进与返回时机", "text": "循环体里的返回有机会提前结束查找。与循环同级的返回只会在执行到循环之后才发生。"}
    ],
    "hints": [
      "第一项不合格，不代表后面的项也不合格。",
      "区分确认命中和确认整组失败的时机。",
      "用前几项都不合格、最后一项合格的数据核对返回位置。"
    ],
    "reference_title": "第10、11、17天 · 循环、返回与解包",
    "label": "巡检工具架",
    "view": "plain"
  }
]
'''))
