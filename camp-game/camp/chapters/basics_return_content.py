"""回到基础工位：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("basics_return", 14, 56, "Chinese/02_variables_builtin_functions.md", json.loads(r'''
[
  {
    "id": "type_desk",
    "name": "类型铭牌",
    "title": "看起来一样，类型也一样吗？",
    "description": "纸上的 12 和带引号的“12”，Python 会把它们当成同一种东西吗？查一查收到的值分别是什么类型。",
    "goal": "两个变量已提供，无需赋值。\n用 type 分两行打印 value 和 items 的类型。\n用 # 写一行注释，说明你查了什么。",
    "clue": "type(value)返回类型，打印后会看到class标记。#后是给人看的注释，不参与计算；文字数字和数字不是同一种类型。",
    "seed": "",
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
      {"code": "type(value)", "text": "type 是 Python 内置的，直接把要检查的对象放进括号。数字 12 和文字 '12' 打印出来很像，但用 type 看，一个是 int，另一个是 str。"},
      {"code": "# · 行注释", "text": "字符串外的井号表示注释开始，到行尾为止。解释器会跳过其中的文字。"}
    ],
    "hints": [
      "第一组的12带引号，第二组没有；打印它们的值容易看错。",
      "值显示出来相同，所属类型也一定一样吗？",
      "除了两行类型信息，还需要一行只给读代码的人看的说明。"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "回到基础工位",
    "view": "plain"
  },
  {
    "id": "cast_labels",
    "name": "读数转接器",
    "title": "把标签上的数字读出来",
    "description": "标签上写的件数和重量都是文字。件数按整数记，重量可能带小数，把它们换成能计算的数。",
    "goal": "分两行打印count_text转成整数、weight_text转成小数后的值。",
    "clue": "int(text)把整数文字转成整数；float(text)保留小数。只有格式有效的数字文字才能转换，本关输入均有效。",
    "seed": "",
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
      {"code": "int('12') 和 float('2.5') · 内置类型转换", "text": "把数字文字放进括号里。前者得到整数 12，后者得到小数 2.5。不能把带小数点的文字直接交给 int。"},
      {"code": "ValueError", "text": "能否转换取决于字符串的内容。空串和包含单位的数字文字通常需要先处理。"}
    ],
    "hints": [
      "原样打印会让第一行的错误暂时藏起来；第二行的0.0能帮助核对类型。",
      "观察小数点，哪一个输入需要保留它？",
      "用带前导零的整数文字检查，完成转换后格式会随数值类型变化。"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "回到基础工位",
    "view": "plain"
  },
  {
    "id": "truth_labels",
    "name": "标记转接器",
    "title": "空着，还是装了个零？",
    "description": "试着把数量写成文字，再判断清单里有没有东西。空清单和只装了一个 0 的清单，结果一样吗？",
    "goal": "第一行打印count的文字表示，第二行打印items的真假值。",
    "clue": "str(value)得到文字表示；bool(value)得到真假。空列表为False，非空列表为True，不看里面的数字是不是0。",
    "seed": "",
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
      {"code": "str(count) · 内置类型转换", "text": "把数字变成文字。数字 3 可以和 1 相加，文字 '3' 可以和 '1' 拼成 '31'。"},
      {"code": "bool(items) · 内置类型转换", "text": "传入列表时看的是它空不空。空列表得到 False；列表里哪怕只有一个 0，得到的也是 True。"}
    ],
    "hints": [
      "装着0的盒子仍然不是空盒子。",
      "区分容器本身和容器里的元素。",
      "把空列表和装着空字符串的列表分别代入，看真值是否相同。"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "回到基础工位",
    "view": "plain"
  },
  {
    "id": "share_measure",
    "name": "分配量尺",
    "title": "每人能分到多少？",
    "description": "把总量平分给每个人，结果四舍五入到小数点后两位。要是刚好能分完，末尾不用特意补零。",
    "goal": "把total平均分给people，只打印保留两位小数后的数值，不补末尾的0。",
    "clue": "/做普通除法，可能得到小数；round(value, 2)返回保留两位小数的数值，不负责补齐显示宽度。人数始终大于0。",
    "seed": "",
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
      {"code": "/ · 普通除法", "text": "两个整数做普通除法会得到浮点数。除数为零会触发 ZeroDivisionError。"},
      {"code": "round(3.456, 2) · 内置函数", "text": "先放要处理的数，再写保留几位小数。这里得到 3.46，结果是数值，末尾不补零。恰好在中间时取邻近的偶数位。"}
    ],
    "hints": [
      "10分给3人不该只剩3；7分给2人也不是3。",
      "先保留分配过程中产生的小数。",
      "最后一步要得到数值，固定显示两位的文本会多出哪些字符？"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "回到基础工位",
    "view": "plain"
  }
]
'''))
