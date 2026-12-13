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
      "swap"
    ],
    "kind": "bubble_rounds",
    "syntax": [
      {"code": "嵌套循环与边界", "text": "外层区分各趟，内层记录当前比较的位置。一趟结束后，已经归位的右侧区间不必再比较。"},
      {"code": "缩进与快照", "text": "内层循环里的语句每次比较都执行，外层循环里的语句每趟执行。两层之外的语句在整个过程结束后执行。"}
    ],
    "hints": [
      "逆序数据需要不止一趟；只打印最终有序结果不能证明过程。",
      "每一趟结束时，找出下一趟可以不再访问的区域。",
      "分清每趟的快照和最终结果，最后两行有可能相同。"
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
      "swap",
      "node:Break"
    ],
    "kind": "bubble_stop",
    "syntax": [
      {"code": "bool · 状态标记", "text": "布尔变量可以记录某件事在一段时间内是否发生过。初始化放在哪一层，决定了它跨多少轮保留。"},
      {"code": "break · 作用范围", "text": "只退出当前所在的循环。判断整趟结果时，要区分局部一对有序和整段已有序。"}
    ],
    "hints": [
      "已经有序时一次确认即可；逆序时第一趟有交换，不能停。",
      "标记要描述完整一趟里发生的事。",
      "首对已有序而后面仍逆序时，检查是否过早停下。"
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
      "swap",
      "node:AugAssign"
    ],
    "kind": "bubble_count",
    "syntax": [
      {"code": "+= · 事件计数", "text": "一次比较不一定产生一次交换。条件成立才执行的语句只能统计符合该条件的事件。"},
      {"code": "循环范围", "text": "内层范围的长度决定这一趟比较多少次。外层循环开始之前的变量可跨趟累计。"}
    ],
    "hints": [
      "已经有序也要比较，只是不用交换；不要把两种次数混为一谈。",
      "在哪个位置可以观察到所有比较，包括没有交换的比较？",
      "在长度相同但次序不同的两组上核对总数。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "一趟之后还有下一趟",
    "view": "sort"
  }
]
'''))
