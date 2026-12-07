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
    "seed": "work = list(items)\nif len(work) > 1:\n    work[1] = work[0]\nprint(work)",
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
      {
        "code": "key = values[i]\nvalues[j + 1] = values[j]\nvalues[j + 1] = key",
        "text": "先把第二项存到key。大于key的前项向右移动，空出来的位置最后填key；不是把key覆盖掉。"
      }
    ],
    "hints": [
      "先拿住待插入值，移动其他记录时才不会丢失它。",
      "语法形状：key = values[i]\nvalues[j + 1] = values[j]\nvalues[j + 1] = key",
      "另一个题材的例子：\ncards = [7, 2]\nheld = cards[1]\ncards[1] = cards[0]\ncards[0] = held\nprint(cards)"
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
    "seed": "work = list(items)\nprint(work)",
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
      {
        "code": "while j >= 0 and values[j] > key:\n    values[j + 1] = values[j]\n    j -= 1",
        "text": "从有序前缀右端往左比较，较大条目逐一右移。j可以降到-1；先检查j>=0，再访问该位置。"
      }
    ],
    "hints": [
      "新项比所有前项小时，要一路移动到位置0。",
      "语法形状：while j >= 0 and values[j] > key:\n    values[j + 1] = values[j]\n    j -= 1",
      "另一个题材的例子：\nprint(\"前缀先有序，才能在遇到不大于key的值时停止\")"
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
    "seed": "work = list(items)\nprint(work)",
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
      {
        "code": "for i in range(1, length):\n    key = values[i]\n    # 移动前项，填回key",
        "text": "已整理区域在左边。每一轮保存当前key，向右移动较大前项，再把key放进空位；下一轮只多纳入一项。"
      }
    ],
    "hints": [
      "每轮左边应有序，右边尚未纳入的记录不该预先排好。",
      "语法形状：for i in range(1, length):\n    key = values[i]\n    # 移动前项，填回key",
      "另一个题材的例子：\nfor length in range(2, 5):\n    print(\"本轮整理前\", length, \"项\")"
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
    "seed": "# 独立写出插入排序和逐趟输出\npass",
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
      {
        "code": "key / 向右移动 / 插回空位",
        "text": "把上两站的规则迁移到新数据。保留原输入副本；负数、重复值和已排序清单都遵守同一个有序前缀规则。"
      }
    ],
    "hints": [
      "数据内容变了，判断规则不应跟着改成固定答案。",
      "语法形状：key / 向右移动 / 插回空位",
      "另一个题材的例子：\nqueue = [6, 1]\nheld = queue[1]\nqueue[1] = queue[0]\nqueue[0] = held\nprint(queue)"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "把新记录插进队伍",
    "view": "sort"
  }
]
'''))
