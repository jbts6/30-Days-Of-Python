"""量具与计数台：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("measurements", 15, 60, "Chinese/03_operators.md", json.loads(r'''
[
  {
    "id": "crate_divide",
    "name": "整箱计数台",
    "title": "整数除法和余数",
    "description": "分两行打印total能装多少整箱，以及还剩多少件；箱容量size大于0。",
    "goal": "分两行打印total能装多少整箱，以及还剩多少件；箱容量size大于0。",
    "clue": "//给出向下取整的商，%给出余数。本关数量非负；total = 商 × size + 余数，余数小于size。",
    "seed": "print(total / size)\nprint(size)",
    "roles": {
      "total": "非负物资数",
      "size": "每箱正整数容量"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "total": 14,
          "size": 4
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "total": 12,
          "size": 3
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "total": 0,
          "size": 5
        }
      }
    ],
    "requires": [
      "node:FloorDiv",
      "node:Mod"
    ],
    "kind": "crate_divide",
    "syntax": [
      {
        "code": "amount // size / amount % size",
        "text": "//给出向下取整的商，%给出余数。本关数量非负；total = 商 × size + 余数，余数小于size。"
      }
    ],
    "hints": [
      "整除的一组余数应为0，空库存的整箱数也为0。",
      "语法形状：amount // size / amount % size",
      "另一个题材的例子：\nprint(17 // 5)\nprint(17 % 5)"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "量具与计数台",
    "view": "plain"
  },
  {
    "id": "power_check",
    "name": "能量校准盘",
    "title": "乘方与绝对值",
    "description": "分两行打印base的exponent次方，以及offset到0的距离。",
    "goal": "分两行打印base的exponent次方，以及offset到0的距离。",
    "clue": "**是乘方；abs(value)返回绝对值，距离不会为负。这里指数非负，不用^表示乘方。",
    "seed": "print(base * exponent)\nprint(offset)",
    "roles": {
      "base": "整数底数",
      "exponent": "非负整数指数",
      "offset": "相对0的偏移"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "base": 2,
          "exponent": 3,
          "offset": -4
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "base": -2,
          "exponent": 2,
          "offset": 5
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "base": 3,
          "exponent": 0,
          "offset": 0
        }
      }
    ],
    "requires": [
      "node:Pow",
      "call:abs"
    ],
    "kind": "power_check",
    "syntax": [
      {
        "code": "base ** power / abs(delta)",
        "text": "**是乘方；abs(value)返回绝对值，距离不会为负。这里指数非负，不用^表示乘方。"
      }
    ],
    "hints": [
      "指数为0时结果不是0；负偏移的距离也不该是负数。",
      "语法形状：base ** power / abs(delta)",
      "另一个题材的例子：\nprint(5 ** 2)\nprint(abs(-7))"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "量具与计数台",
    "view": "plain"
  },
  {
    "id": "charge_update",
    "name": "电量接线台",
    "title": "用复合赋值更新同一个值",
    "description": "先把gain加到charge，再把更新后的charge乘以multiplier，最后打印charge；使用+=和*=。",
    "goal": "先把gain加到charge，再把更新后的charge乘以multiplier，最后打印charge；使用+=和*=。",
    "clue": "x += amount相当于x = x + amount；x *= factor继续更新同一个变量。顺序不同，结果可能不同。",
    "seed": "charge += gain\nprint(charge)",
    "roles": {
      "charge": "初始电量",
      "gain": "补充量",
      "multiplier": "更新后再乘的倍数"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "charge": 3,
          "gain": 2,
          "multiplier": 4
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "charge": 0,
          "gain": 5,
          "multiplier": 2
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "charge": 7,
          "gain": 0,
          "multiplier": 1
        }
      }
    ],
    "requires": [
      "node:AugAssign",
      "node:Add",
      "node:Mult"
    ],
    "kind": "charge_update",
    "syntax": [
      {
        "code": "value += amount\nvalue *= factor",
        "text": "x += amount相当于x = x + amount；x *= factor继续更新同一个变量。顺序不同，结果可能不同。"
      }
    ],
    "hints": [
      "先补充再翻倍，不等于先翻倍再补充。",
      "语法形状：value += amount\nvalue *= factor",
      "另一个题材的例子：\nscore = 4\nscore += 3\nscore *= 2\nprint(score)"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "量具与计数台",
    "view": "plain"
  },
  {
    "id": "daily_total",
    "name": "巡检汇总台",
    "title": "总和与读数跨度",
    "description": "分两行打印readings的总和、最大值与最小值之差。清单保证非空。",
    "goal": "分两行打印readings的总和、最大值与最小值之差。清单保证非空。",
    "clue": "sum(values)累计所有数值；max和min读取两端。总和描述整体，最大值减最小值描述跨度。",
    "seed": "print(len(readings))\nprint(max(readings))",
    "roles": {
      "readings": "至少一项的整数读数"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "readings": [
            2,
            4,
            6
          ]
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "readings": [
            -3,
            1,
            2
          ]
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "readings": [
            5
          ]
        }
      }
    ],
    "requires": [
      "call:sum",
      "call:max",
      "call:min"
    ],
    "kind": "daily_total",
    "syntax": [
      {
        "code": "sum(values) / max(values) - min(values)",
        "text": "sum(values)累计所有数值；max和min读取两端。总和描述整体，最大值减最小值描述跨度。"
      }
    ],
    "hints": [
      "单个读数的跨度是0；有负数时总和也可能为0。",
      "语法形状：sum(values) / max(values) - min(values)",
      "另一个题材的例子：\nrain = [1, 3, 2]\nprint(sum(rain))\nprint(max(rain) - min(rain))"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "量具与计数台",
    "view": "plain"
  }
]
'''))
