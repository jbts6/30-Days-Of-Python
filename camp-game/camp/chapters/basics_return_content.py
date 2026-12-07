"""回到基础工位：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("basics_return", 14, 56, "Chinese/02_variables_builtin_functions.md", json.loads(r'''
[
  {
    "id": "type_desk",
    "name": "类型铭牌",
    "title": "先辨认值的类型",
    "description": "分两行打印value和items的类型；在代码中保留一行说明性注释。",
    "goal": "分两行打印value和items的类型；在代码中保留一行说明性注释。",
    "clue": "type(value)返回类型，打印后会看到class标记。#后是给人看的注释，不参与计算；文字数字和数字不是同一种类型。",
    "seed": "print(value)\nprint(items)",
    "roles": {
      "value": "待辨认的值",
      "items": "一个清单"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "value": "12",
          "items": [
            "灯"
          ]
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "value": 12,
          "items": []
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "value": true,
          "items": [
            1,
            2
          ]
        }
      }
    ],
    "requires": [
      "call:type",
      "comment"
    ],
    "kind": "type_desk",
    "syntax": [
      {
        "code": "# 说明\ntype(value)",
        "text": "type(value)返回类型，打印后会看到class标记。#后是给人看的注释，不参与计算；文字数字和数字不是同一种类型。"
      }
    ],
    "hints": [
      "第一组的12带引号，第二组没有；打印它们的值容易看错。",
      "语法形状：# 说明\ntype(value)",
      "另一个题材的例子：\nname = \"松林\"\nprint(type(name))"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "回到基础工位",
    "view": "plain"
  },
  {
    "id": "cast_labels",
    "name": "读数转接器",
    "title": "把文字读数转成数字",
    "description": "分两行打印count_text转成整数、weight_text转成小数后的值。",
    "goal": "分两行打印count_text转成整数、weight_text转成小数后的值。",
    "clue": "int(text)把整数文字转成整数；float(text)保留小数。只有格式有效的数字文字才能转换，本关输入均有效。",
    "seed": "print(count_text)\nprint(weight_text)",
    "roles": {
      "count_text": "整数形式的文字",
      "weight_text": "小数形式的文字"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "count_text": "12",
          "weight_text": "2.5"
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "count_text": "-3",
          "weight_text": "0.75"
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "count_text": "0",
          "weight_text": "0.0"
        }
      }
    ],
    "requires": [
      "call:int",
      "call:float"
    ],
    "kind": "cast_labels",
    "syntax": [
      {
        "code": "int(text) / float(text)",
        "text": "int(text)把整数文字转成整数；float(text)保留小数。只有格式有效的数字文字才能转换，本关输入均有效。"
      }
    ],
    "hints": [
      "原样打印会让第一行的错误暂时藏起来；第二行的0.0能帮助核对类型。",
      "语法形状：int(text) / float(text)",
      "另一个题材的例子：\nage = \"7\"\nheight = \"1.25\"\nprint(int(age) + 1)\nprint(float(height) * 2)"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "回到基础工位",
    "view": "plain"
  },
  {
    "id": "truth_labels",
    "name": "标记转接器",
    "title": "文字表示和真假值不同",
    "description": "第一行打印count的文字表示，第二行打印items的真假值。",
    "goal": "第一行打印count的文字表示，第二行打印items的真假值。",
    "clue": "str(value)得到文字表示；bool(value)得到真假。空列表为False，非空列表为True，不看里面的数字是不是0。",
    "seed": "print(count)\nprint(items)",
    "roles": {
      "count": "需要转成文字的数量",
      "items": "可能为空的列表"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "count": 3,
          "items": [
            0
          ]
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "count": -2,
          "items": [
            "灯"
          ]
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "count": 0,
          "items": []
        }
      }
    ],
    "requires": [
      "call:str",
      "call:bool"
    ],
    "kind": "truth_labels",
    "syntax": [
      {
        "code": "str(value) / bool(values)",
        "text": "str(value)得到文字表示；bool(value)得到真假。空列表为False，非空列表为True，不看里面的数字是不是0。"
      }
    ],
    "hints": [
      "装着0的盒子仍然不是空盒子。",
      "语法形状：str(value) / bool(values)",
      "另一个题材的例子：\nprint(str(25))\nprint(bool([False]))\nprint(bool([]))"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "回到基础工位",
    "view": "plain"
  },
  {
    "id": "share_measure",
    "name": "分配量尺",
    "title": "除法和保留小数位",
    "description": "把total平均分给people，只打印保留两位小数后的数值，不补末尾的0。",
    "goal": "把total平均分给people，只打印保留两位小数后的数值，不补末尾的0。",
    "clue": "/做普通除法，可能得到小数；round(value, 2)返回保留两位小数的数值，不负责补齐显示宽度。人数始终大于0。",
    "seed": "print(total // people)",
    "roles": {
      "total": "待分配总量",
      "people": "大于0的人数"
    },
    "scenarios": [
      {
        "label": "日常记录",
        "inputs": {
          "total": 10,
          "people": 3
        }
      },
      {
        "label": "另一份记录",
        "inputs": {
          "total": 7,
          "people": 2
        }
      },
      {
        "label": "边界记录",
        "inputs": {
          "total": 0,
          "people": 4
        }
      }
    ],
    "requires": [
      "node:Div",
      "call:round"
    ],
    "kind": "share_measure",
    "syntax": [
      {
        "code": "round(amount / count, 2)",
        "text": "/做普通除法，可能得到小数；round(value, 2)返回保留两位小数的数值，不负责补齐显示宽度。人数始终大于0。"
      }
    ],
    "hints": [
      "10分给3人不该只剩3；7分给2人也不是3。",
      "语法形状：round(amount / count, 2)",
      "另一个题材的例子：\nprint(round(5 / 4, 2))"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "回到基础工位",
    "view": "plain"
  }
]
'''))
