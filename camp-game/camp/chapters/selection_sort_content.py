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
    "seed": "best = 0\nfor i in range(len(items)):\n    if items[i] > items[best]:\n        best = i\nprint(best)",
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
      {
        "code": "if best == -1 or values[i] < values[best]:\n    best = i",
        "text": "扫描时保留目前最小值的位置，比较的是值，保存的是下标。遇到相等值不更新，可保留第一次出现的位置。"
      }
    ],
    "hints": [
      "最小值可能不在第一项；重复最小值按第一次的位置记录。",
      "语法形状：if best == -1 or values[i] < values[best]:\n    best = i",
      "另一个题材的例子：\nlowest = 0\nvalues = [8, 3]\nif values[1] < values[lowest]:\n    lowest = 1\nprint(lowest)"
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
      {
        "code": "# 扫描完成后\nvalues[start], values[best] = values[best], values[start]",
        "text": "选择排序先看完未整理区域，再做交换。它不是一遇到小值就连着交换；本关只安放第一个位置。"
      }
    ],
    "hints": [
      "交换后其余区域仍可能无序；不要悄悄调用完整排序。",
      "语法形状：# 扫描完成后\nvalues[start], values[best] = values[best], values[start]",
      "另一个题材的例子：\nboxes = [9, 2, 6]\nsmallest = 1\nboxes[0], boxes[smallest] = boxes[smallest], boxes[0]\nprint(boxes)"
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
      {
        "code": "for start in range(length - 1):\n    best = start\n    # 扫描剩余区域，再换位",
        "text": "外层start标明已整理前缀的末端；每趟只在start到末尾找最小值，然后放到start。相等时保留先遇到的位置。"
      }
    ],
    "hints": [
      "选择排序和冒泡的最终结果相同，逐趟状态却不同。",
      "语法形状：for start in range(length - 1):\n    best = start\n    # 扫描剩余区域，再换位",
      "另一个题材的例子：\nfor fixed in range(3):\n    print(\"已确定前缀长度\", fixed + 1)"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "先找到，再换过去",
    "view": "sort"
  }
]
'''))
