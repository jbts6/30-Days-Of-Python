"""把新记录插进队伍：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("insertion_sort", 23, 87, "docs/design/algorithm-field-guide.md", json.loads(r'''
[
  {
    "id": "prefix_insert",
    "name": "两张记录夹",
    "title": "先整理长度为二的前缀",
    "description": "复制items，用保存待插入值、移动与插回的方式整理前两项，其他位置保持不动；打印列表。",
    "goal": "复制items，用保存待插入值、移动与插回的方式整理前两项，其他位置保持不动；打印列表。",
    "clue": "先把第二项存到key。大于key的前项向右移动，空出来的位置最后填key；不是把key覆盖掉。",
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
            2,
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
      "node:Subscript"
    ],
    "kind": "prefix_insert",
    "syntax": [
      {"code": "暂存与覆盖", "text": "读取一个列表项到局部变量后，重新给原位置赋值不会覆盖该变量保存的值。"},
      {"code": "移动与插入", "text": "移动是把某项复制到另一个位置。空位指下一次可以覆盖的位置，未必真的存着空值。"}
    ],
    "hints": [
      "先拿住待插入值，移动其他记录时才不会丢失它。",
      "考虑移动时哪一个值可能会被覆盖。",
      "核对第二项以后的元素顺序和内容。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把新记录插进队伍",
    "view": "sort"
  },
  {
    "id": "shift_gap",
    "name": "末尾插入槽",
    "title": "把末项插入有序前缀",
    "description": "输入除最后一项外已升序。复制后只把末项插到前缀的正确位置，打印结果；空或单项保持。",
    "goal": "输入除最后一项外已升序。复制后只把末项插到前缀的正确位置，打印结果；空或单项保持。",
    "clue": "从有序前缀右端往左比较，较大条目逐一右移。j可以降到-1；先检查j>=0，再访问该位置。",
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
            1,
            2,
            2
          ]
        }
      },
      {
        "label": "负数读数",
        "inputs": {
          "items": [
            -3,
            -1,
            -4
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
            1,
            2,
            3,
            0
          ]
        }
      },
      {
        "label": "一般到货",
        "inputs": {
          "items": [
            1,
            3,
            5,
            2
          ]
        }
      }
    ],
    "requires": [
      "loop",
      "node:Subscript"
    ],
    "kind": "shift_gap",
    "syntax": [
      {"code": "while 与短路求值", "text": "while 在每轮开始时验证条件。用 and 连接条件时，只有左侧成立才计算右侧，可以保护有边界要求的访问。"},
      {"code": "负下标", "text": "向左越过开头时，-1 会重新指向末项。在插入过程中，边界必须由位置本身决定。"}
    ],
    "hints": [
      "新项比所有前项小时，要一路移动到位置0。",
      "从已有序区域的哪一端开始，能为新值连续腾出空间？",
      "新值比所有前项都大时，也要保留它。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把新记录插进队伍",
    "view": "sort"
  },
  {
    "id": "insertion_rounds",
    "name": "逐项入架台",
    "title": "每轮扩大一个有序前缀",
    "description": "完成插入排序；从第二项起，每插好一项打印列表，最后再打印最终列表。",
    "goal": "完成插入排序；从第二项起，每插好一项打印列表，最后再打印最终列表。",
    "clue": "已整理区域在左边。每一轮保存当前key，向右移动较大前项，再把key放进空位；下一轮只多纳入一项。",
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
            2,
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
      "node:Subscript"
    ],
    "kind": "insertion_rounds",
    "syntax": [
      {"code": "有序前缀", "text": "插入排序每轮把一个新元素纳入已排好的区域。前缀内部有序不代表它们已处于全局最终位置。"},
      {"code": "内外层变量", "text": "外层位置描述这一轮的范围，内层位置描述移动到哪里。内层结束后，仍可读取本轮暂存的值。"}
    ],
    "hints": [
      "每轮左边应有序，右边尚未纳入的记录不该预先排好。",
      "把新值加入前缀视作一整轮，移动一次只是其中的一步。",
      "观察每一行中已经有序的部分是否恰好多了一项。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把新记录插进队伍",
    "view": "sort"
  },
  {
    "id": "insertion_transfer",
    "name": "异地档案箱",
    "title": "换数据独立写出插入过程",
    "description": "新一批读数仍用插入排序。自行写代码，按每插一项、最终结果的顺序打印状态；不要导入排序工具。",
    "goal": "新一批读数仍用插入排序。自行写代码，按每插一项、最终结果的顺序打印状态；不要导入排序工具。",
    "clue": "把上两站的规则迁移到新数据。保留原输入副本；负数、重复值和已排序清单都遵守同一个有序前缀规则。",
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
            9
          ]
        }
      },
      {
        "label": "重复值",
        "inputs": {
          "items": [
            5,
            1,
            5,
            1
          ]
        }
      },
      {
        "label": "负数读数",
        "inputs": {
          "items": [
            0,
            -8,
            2,
            -2
          ]
        }
      },
      {
        "label": "已经有序",
        "inputs": {
          "items": [
            2,
            4,
            6,
            8
          ]
        }
      },
      {
        "label": "逆序到货",
        "inputs": {
          "items": [
            8,
            6,
            4,
            2
          ]
        }
      },
      {
        "label": "一般到货",
        "inputs": {
          "items": [
            7,
            2,
            6,
            1,
            4
          ]
        }
      }
    ],
    "requires": [
      "nested_loop",
      "node:Subscript"
    ],
    "kind": "insertion_transfer",
    "syntax": [
      {"code": "插入排序 · 相等元素", "text": "稳定排序保留相同值原有的相对次序。严格比较与非严格比较对重复值的处理不同。"},
      {"code": "list · 副本", "text": "建立外层副本后，可以改写位置并观察各轮状态，同时保留输入的原顺序。"}
    ],
    "hints": [
      "数据内容变了，判断规则不应跟着改成固定答案。",
      "跟踪当前空位，确认向左移动的过程中不会越过边界。",
      "检查重复值数量和输出行数，防止覆盖时丢项。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把新记录插进队伍",
    "view": "sort"
  }
]
'''))
