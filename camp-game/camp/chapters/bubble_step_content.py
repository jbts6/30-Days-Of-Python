"""相邻货箱的换位：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("bubble_step", 20, 78, "docs/design/algorithm-field-guide.md", json.loads(r'''
[
  {
    "id": "adjacent_swap",
    "name": "相邻双轨",
    "title": "先交换一对相邻值",
    "description": "复制items；若至少两项且前两项逆序，交换这两项，其他位置不动；打印副本。",
    "goal": "复制items；若至少两项且前两项逆序，交换这两项，其他位置不动；打印副本。",
    "clue": "升序要求左值不大于右值。交换时先保留两边原值；只有一项或空清单时没有一对可比较。",
    "seed": "work = list(items)\nif work[0] > work[1]:\n    work[0] = work[1]\nprint(work)",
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
      "swap",
      "node:Compare"
    ],
    "kind": "adjacent_swap",
    "syntax": [
      {
        "code": "if left_value > right_value:\n    values[i], values[i + 1] = values[i + 1], values[i]",
        "text": "升序要求左值不大于右值。交换时先保留两边原值；只有一项或空清单时没有一对可比较。"
      }
    ],
    "hints": [
      "本关只比较第一对，后面的货箱还不该全部排好。",
      "语法形状：if left_value > right_value:\n    values[i], values[i + 1] = values[i + 1], values[i]",
      "另一个题材的例子：\nballs = [7, 3]\nif balls[0] > balls[1]:\n    balls[0], balls[1] = balls[1], balls[0]\nprint(balls)"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "相邻货箱的换位",
    "view": "sort"
  },
  {
    "id": "bubble_pass",
    "name": "沿河推送带",
    "title": "一次走过所有相邻对",
    "description": "复制items，从左向右逐对比较，逆序就交换；完整走一趟后打印列表。",
    "goal": "复制items，从左向右逐对比较，逆序就交换；完整走一趟后打印列表。",
    "clue": "一趟比较的左下标是0到长度减2；交换后继续向右。较大的值会一路移动，一趟不保证整个列表都有序。",
    "seed": "work = list(items)\nfor i in range(len(work) - 1):\n    if work[i] < work[i + 1]:\n        work[i], work[i + 1] = work[i + 1], work[i]\nprint(work)",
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
      "swap",
      "node:Compare"
    ],
    "kind": "bubble_pass",
    "syntax": [
      {
        "code": "for i in range(length - 1):\n    if values[i] > values[i + 1]:\n        ...",
        "text": "一趟比较的左下标是0到长度减2；交换后继续向右。较大的值会一路移动，一趟不保证整个列表都有序。"
      }
    ],
    "hints": [
      "观察逆序的三项：走一趟后，大值应停在最右侧。",
      "语法形状：for i in range(length - 1):\n    if values[i] > values[i + 1]:\n        ...",
      "另一个题材的例子：\nfor step in range(3 - 1):\n    print(step, step + 1)"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "相邻货箱的换位",
    "view": "sort"
  },
  {
    "id": "bubble_peak",
    "name": "右端确认灯",
    "title": "一趟能确定什么",
    "description": "先做一趟从左到右的相邻交换；第一行打印列表，第二行打印右端值；空列表第二行打印None。",
    "goal": "先做一趟从左到右的相邻交换；第一行打印列表，第二行打印右端值；空列表第二行打印None。",
    "clue": "一趟后最右端是这批最大值。这里通过比较得到它，不调用max；空列表没有右端条目，用None说明。",
    "seed": "print(items)\nprint(items[-1])",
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
      "swap"
    ],
    "kind": "bubble_peak",
    "syntax": [
      {
        "code": "values[-1] if values else None",
        "text": "一趟后最右端是这批最大值。这里通过比较得到它，不调用max；空列表没有右端条目，用None说明。"
      }
    ],
    "hints": [
      "确认了右端，不代表左边几项已经互相排好。",
      "语法形状：values[-1] if values else None",
      "另一个题材的例子：\nreadings = []\nprint(readings[-1] if readings else None)"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "相邻货箱的换位",
    "view": "sort"
  }
]
'''))
