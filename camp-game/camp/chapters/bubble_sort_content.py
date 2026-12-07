"""一趟之后还有下一趟：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("bubble_sort", 21, 81, "docs/design/algorithm-field-guide.md", json.loads(r'''
[
  {
    "id": "bubble_rounds",
    "name": "多趟调度台",
    "title": "用多趟完成冒泡",
    "description": "复制items，用从左到右的冒泡完成升序；每趟后打印列表，最后再打印最终列表。空或单项也打印最终列表。",
    "goal": "复制items，用从左到右的冒泡完成升序；每趟后打印列表，最后再打印最终列表。空或单项也打印最终列表。",
    "clue": "一趟确定一个右端位置。外层安排多趟，内层比较相邻项；下一趟可以缩短右边界。允许提前结束，末尾相同状态会归并比较。",
    "seed": "work = list(items)\nfor i in range(len(work) - 1):\n    if work[i] > work[i + 1]:\n        work[i], work[i + 1] = work[i + 1], work[i]\nprint(work)",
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
      "swap"
    ],
    "kind": "bubble_rounds",
    "syntax": [
      {
        "code": "for end in range(length - 1, 0, -1):\n    for i in range(end):\n        ...",
        "text": "一趟确定一个右端位置。外层安排多趟，内层比较相邻项；下一趟可以缩短右边界。允许提前结束，末尾相同状态会归并比较。"
      }
    ],
    "hints": [
      "逆序数据需要不止一趟；只打印最终有序结果不能证明过程。",
      "语法形状：for end in range(length - 1, 0, -1):\n    for i in range(end):\n        ...",
      "另一个题材的例子：\nfor remaining in range(3, 0, -1):\n    print(\"待检查\", remaining)"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "一趟之后还有下一趟",
    "view": "sort"
  },
  {
    "id": "bubble_stop",
    "name": "无交换停机牌",
    "title": "没有交换就可以收工",
    "description": "完成同样的冒泡轨迹；每趟前清空changed标记，发生交换设为True，一整趟没有交换时break。最后打印结果。",
    "goal": "完成同样的冒泡轨迹；每趟前清空changed标记，发生交换设为True，一整趟没有交换时break。最后打印结果。",
    "clue": "如果一整趟相邻项都无需交换，列表已经有序。标记必须每趟重新清空；不能只比较一对就提前停。",
    "seed": "work = list(items)\nchanged = False\nfor end in range(len(work) - 1, 0, -1):\n    if not changed:\n        break\nprint(work)",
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
      "swap",
      "node:Break"
    ],
    "kind": "bubble_stop",
    "syntax": [
      {
        "code": "changed = False\n# 一整趟检查\nif not changed:\n    break",
        "text": "如果一整趟相邻项都无需交换，列表已经有序。标记必须每趟重新清空；不能只比较一对就提前停。"
      }
    ],
    "hints": [
      "已经有序时一次确认即可；逆序时第一趟有交换，不能停。",
      "语法形状：changed = False\n# 一整趟检查\nif not changed:\n    break",
      "另一个题材的例子：\nfor row in [[0, 0], [1, 0]]:\n    active = False\n    for lamp in row:\n        if lamp:\n            active = True\n    if not active:\n        break"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "一趟之后还有下一趟",
    "view": "sort"
  },
  {
    "id": "bubble_count",
    "name": "比较次数记事板",
    "title": "缩短边界后比较了多少次",
    "description": "仍逐趟打印列表并最后打印最终列表；另起最后一行打印比较次数。本关固定做长度减1趟，每趟右边界缩短1，不提前停止。",
    "goal": "仍逐趟打印列表并最后打印最终列表；另起最后一行打印比较次数。本关固定做长度减1趟，每趟右边界缩短1，不提前停止。",
    "clue": "计数应在每次相邻比较时加1，不能只在交换时加。长度n需比较(n-1)+(n-2)+...+1次；这是本关固定调度的次数，不是所有冒泡变体的次数。",
    "seed": "print(items)\nprint(0)",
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
      "swap",
      "node:AugAssign"
    ],
    "kind": "bubble_count",
    "syntax": [
      {
        "code": "for i in range(end):\n    comparisons += 1\n    if ...:\n        ...",
        "text": "计数应在每次相邻比较时加1，不能只在交换时加。长度n需比较(n-1)+(n-2)+...+1次；这是本关固定调度的次数，不是所有冒泡变体的次数。"
      }
    ],
    "hints": [
      "已经有序也要比较，只是不用交换；不要把两种次数混为一谈。",
      "语法形状：for i in range(end):\n    comparisons += 1\n    if ...:\n        ...",
      "另一个题材的例子：\nattempts = 0\nfor group in [2, 1]:\n    for task in range(group):\n        attempts += 1\nprint(attempts)"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "一趟之后还有下一趟",
    "view": "sort"
  }
]
'''))
