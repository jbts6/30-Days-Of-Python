"""量具与计数台：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("measurements", 15, 60, "Chinese/03_operators.md", json.loads(r'''
[
  {
    "id": "crate_divide",
    "name": "整箱计数台",
    "title": "能装满几箱？",
    "description": "一箱能装多少件已经知道了。先算能装满几箱，再看看还剩多少件得散着放。",
    "goal": "分两行打印total能装多少整箱，以及还剩多少件；箱容量size大于0。",
    "clue": "//给出向下取整的商，%给出余数。本关数量非负；total = 商 × size + 余数，余数小于size。",
    "seed": "",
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
      {"code": "// · 向下取整除法", "text": "整数相除时把商向负无穷方向取整，得到整数。正数情形下，它只计完整的份数。"},
      {"code": "% · 取余", "text": "余数表示按这个商分配后剩下的部分。除数为正时，余数从 0 开始且小于除数。"}
    ],
    "hints": [
      "整除的一组余数应为0，空库存的整箱数也为0。",
      "先把完整箱数与没装满的件数分开。",
      "如果剩下的件数还能装一整箱，说明商或余数有误。"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "量具与计数台",
    "view": "plain"
  },
  {
    "id": "power_check",
    "name": "能量校准盘",
    "title": "算倍率，看指针偏了多远",
    "description": "一只表要把同一个数连乘几次，另一只表只看指针离零有多远，偏左偏右都算距离。",
    "goal": "分两行打印base的exponent次方，以及offset到0的距离。",
    "clue": "**是乘方；abs(value)返回绝对值，距离不会为负。这里指数非负，不用^表示乘方。",
    "seed": "",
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
      {"code": "** · 乘方", "text": "左边是底数，右边是指数。乘方的优先级高于左边的一元负号，负底数可用括号标明范围。"},
      {"code": "abs(offset) · 内置函数", "text": "把偏移量传给 abs，就能算出它离零有多远。比如 abs(-4) 和 abs(4) 都是 4。"}
    ],
    "hints": [
      "指数为0时结果不是0；负偏移的距离也不该是负数。",
      "乘方和乘法的符号只有一个字符的差别。",
      "正负两个方向相同的偏移量，到原点的距离应相同。"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "量具与计数台",
    "view": "plain"
  },
  {
    "id": "charge_update",
    "name": "电量接线台",
    "title": "先充电，再调倍率",
    "description": "先把新充的电加进去，再按倍率调整电量。第二步要接着第一步的结果算，别又从原来的电量开始。",
    "goal": "先把gain加到charge，再把更新后的charge乘以multiplier，最后打印charge；使用+=和*=。",
    "clue": "x += amount相当于x = x + amount；x *= factor继续更新同一个变量。顺序不同，结果可能不同。",
    "seed": "",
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
      {"code": "+= 与 *=", "text": "增强赋值先读取左侧当前值，执行相应运算，再把结果写回。两种符号分别对应加法和乘法。"},
      {"code": "执行次序", "text": "语句从上到下依次执行。后一句读到的是上一次写回的值，交换两句可能改变结果。"}
    ],
    "hints": [
      "先补充再翻倍，不等于先翻倍再补充。",
      "分两次记录变量的变化。",
      "核对第二次计算使用的是哪一个时刻的值。"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "量具与计数台",
    "view": "plain"
  },
  {
    "id": "daily_total",
    "name": "巡检汇总台",
    "title": "今天收了多少货？",
    "description": "每趟车送来的件数都记在清单上。算出一天的总数，再比比送得最多和最少的两趟差了几件。",
    "goal": "分两行打印readings的总和、最大值与最小值之差。清单保证非空。",
    "clue": "sum、max 和 min 都是内置函数。把 readings 放进各自的括号里，就能分别得到总和、最大值和最小值。",
    "seed": "",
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
      {"code": "sum(readings) · 内置函数", "text": "把所有读数加起来。负数照样参与计算，比如 sum([3, -2]) 得到 1。"},
      {"code": "max(readings) 和 min(readings) · 内置函数", "text": "分别找出最大值和最小值。无需排序，只有一个读数时，两者相同。"}
    ],
    "hints": [
      "单个读数的跨度是0；有负数时总和也可能为0。",
      "把所有值都用到的统计量与只依赖两个极值的统计量分开。",
      "把读数顺序倒过来，两行都不应改变。"
    ],
    "reference_title": "第2、3天 · 变量、内置函数与运算",
    "label": "量具与计数台",
    "view": "plain"
  }
]
'''))
