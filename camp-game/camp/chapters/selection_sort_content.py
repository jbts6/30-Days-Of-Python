"""先找到，再换过去：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("selection_sort", 22, 84, "docs/design/algorithm-field-guide.md", json.loads(r'''
[
  {
    "id": "minimum_position",
    "name": "最低值指针",
    "title": "记录最小值的位置",
    "description": "逐项比较，打印最小值第一次出现的下标；空清单打印-1。不要调用min或index。",
    "goal": "逐项比较，打印最小值第一次出现的下标；空清单打印-1。不要调用min或index。",
    "clue": "扫描时保留目前最小值的位置，比较的是值，保存的是下标。遇到相等值不更新，可保留第一次出现的位置。",
    "seed": "",
    "roles": {
      "items": "现场提供的整数列表；先复制再修改"
    },
    "scenarios": [
      {
        "label": "空清单",
        "inputs": {
          "items": []
        }
      },
      {
        "label": "单个条目",
        "inputs": {
          "items": [
            4
          ]
        }
      },
      {
        "label": "重复值",
        "inputs": {
          "items": [
            2,
            1,
            1
          ]
        }
      },
      {
        "label": "负数读数",
        "inputs": {
          "items": [
            -3,
            1,
            -1
          ]
        }
      },
      {
        "label": "已经有序",
        "inputs": {
          "items": [
            1,
            2,
            3
          ]
        }
      },
      {
        "label": "逆序到货",
        "inputs": {
          "items": [
            3,
            2,
            1
          ]
        }
      },
      {
        "label": "一般到货",
        "inputs": {
          "items": [
            4,
            1,
            3,
            2
          ]
        }
      }
    ],
    "requires": [
      "loop",
      "node:Compare"
    ],
    "kind": "minimum_position",
    "syntax": [
      {"code": "下标与值", "text": "记录下标能同时知道位置并读回对应的值。-1 有时被约定为未找到，但它在非空列表里也是有效的末尾索引。"},
      {"code": "< 与 <=", "text": "严格比较会在相等时保留原候选，非严格比较允许同样大小的新候选替代它。"}
    ],
    "hints": [
      "最小值可能不在第一项；重复最小值按第一次的位置记录。",
      "候选下标和候选值各有什么用途？",
      "相同最小值出现两次时，决定是否更新的比较要格外小心。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "先找到，再换过去",
    "view": "sort"
  },
  {
    "id": "selection_place",
    "name": "首位装箱台",
    "title": "扫描结束后只换一次",
    "description": "复制items，扫描最小值的位置，最后把它与位置0交换；打印列表。空列表不交换。",
    "goal": "复制items，扫描最小值的位置，最后把它与位置0交换；打印列表。空列表不交换。",
    "clue": "选择排序先看完未整理区域，再做交换。它不是一遇到小值就连着交换；本关只安放第一个位置。",
    "seed": "",
    "roles": {
      "items": "现场提供的整数列表；先复制再修改"
    },
    "scenarios": [
      {
        "label": "空清单",
        "inputs": {
          "items": []
        }
      },
      {
        "label": "单个条目",
        "inputs": {
          "items": [
            4
          ]
        }
      },
      {
        "label": "重复值",
        "inputs": {
          "items": [
            2,
            1,
            1
          ]
        }
      },
      {
        "label": "负数读数",
        "inputs": {
          "items": [
            -3,
            1,
            -1
          ]
        }
      },
      {
        "label": "已经有序",
        "inputs": {
          "items": [
            1,
            2,
            3
          ]
        }
      },
      {
        "label": "逆序到货",
        "inputs": {
          "items": [
            3,
            2,
            1
          ]
        }
      },
      {
        "label": "一般到货",
        "inputs": {
          "items": [
            4,
            1,
            3,
            2
          ]
        }
      }
    ],
    "requires": [
      "loop",
      "swap"
    ],
    "kind": "selection_place",
    "syntax": [
      {"code": "选择与交换", "text": "扫描时可以只记录候选的位置。真正交换会改变两个位置的值，交换时机决定其他记录的相对次序。"},
      {"code": "解包与边界", "text": "解包赋值可把值写入多个索引。空列表没有位置，两个索引相同时交换后内容不变。"}
    ],
    "hints": [
      "交换后其余区域仍可能无序；不要悄悄调用完整排序。",
      "扫描期间只需记住候选所在的位置。",
      "逐项交换和扫描结束后交换，对未选中的元素会有不同影响。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "先找到，再换过去",
    "view": "sort"
  },
  {
    "id": "selection_rounds",
    "name": "逐位整理场",
    "title": "扩大已整理的前缀",
    "description": "完成选择排序；每放好一个位置打印一次列表，最后再打印最终列表。只需放好前n-1个位置。",
    "goal": "完成选择排序；每放好一个位置打印一次列表，最后再打印最终列表。只需放好前n-1个位置。",
    "clue": "外层start标明已整理前缀的末端；每趟只在start到末尾找最小值，然后放到start。相等时保留先遇到的位置。",
    "seed": "",
    "roles": {
      "items": "现场提供的整数列表；先复制再修改"
    },
    "scenarios": [
      {
        "label": "空清单",
        "inputs": {
          "items": []
        }
      },
      {
        "label": "单个条目",
        "inputs": {
          "items": [
            4
          ]
        }
      },
      {
        "label": "重复值",
        "inputs": {
          "items": [
            2,
            1,
            1
          ]
        }
      },
      {
        "label": "负数读数",
        "inputs": {
          "items": [
            -3,
            1,
            -1
          ]
        }
      },
      {
        "label": "已经有序",
        "inputs": {
          "items": [
            1,
            2,
            3
          ]
        }
      },
      {
        "label": "逆序到货",
        "inputs": {
          "items": [
            3,
            2,
            1
          ]
        }
      },
      {
        "label": "一般到货",
        "inputs": {
          "items": [
            4,
            1,
            3,
            2
          ]
        }
      }
    ],
    "requires": [
      "nested_loop",
      "swap"
    ],
    "kind": "selection_rounds",
    "syntax": [
      {"code": "选择排序 · 未排区间", "text": "每一趟把序列分为已排前缀和未排后缀。候选位置只在当前后缀内有意义。"},
      {"code": "嵌套循环", "text": "内层遍历的起点可以由外层位置决定。放在内层之后的动作，每趟最多执行一次。"}
    ],
    "hints": [
      "选择排序和冒泡的最终结果相同，逐趟状态却不同。",
      "下一趟的扫描还应该包括前面已经放好的位置吗？",
      "最后只剩一项时，检查有没有额外多印一趟。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "先找到，再换过去",
    "view": "sort"
  }
]
'''))
