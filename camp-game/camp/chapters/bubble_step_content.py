"""相邻货箱的换位：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("bubble_step", 20, 78, "docs/design/algorithm-field-guide.md", json.loads(r'''
[
  {
    "id": "adjacent_swap",
    "name": "相邻双轨",
    "title": "前两箱要不要换位置？",
    "description": "只看最前面的两只箱子。大号在前就互换位置，顺序没错就别动。后面的箱子先放着。",
    "goal": "复制items；若至少两项且前两项逆序，交换这两项，其他位置不动；打印副本。",
    "clue": "升序要求左值不大于右值。交换时先保留两边原值；只有一项或空清单时没有一对可比较。",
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
      "swap",
      "node:Compare"
    ],
    "kind": "adjacent_swap",
    "syntax": [
      {"code": "相邻索引", "text": "列表下标从零开始，相邻位置相差 1。读取一对位置之前，两者都必须在有效范围内。"},
      {"code": "比较与交换", "text": "严格大于能区分逆序和相等。解包赋值会先取完右侧的值，适合同时改写两个位置。"}
    ],
    "hints": [
      "本关只比较第一对，后面的货箱还不该全部排好。",
      "确认两项都存在，才有一对可比较的位置。",
      "把第一对设成相等，核对其他位置没有动过。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "相邻货箱的换位",
    "view": "sort"
  },
  {
    "id": "bubble_pass",
    "name": "沿河推送带",
    "title": "从堤头走到堤尾",
    "description": "每次只比挨着的两箱，大号在前就交换。往前走一格再比，看看走完一趟会变成什么样。",
    "goal": "复制items，从左向右逐对比较，逆序就交换；完整走一趟后打印列表。",
    "clue": "一趟比较的左下标是0到长度减2；交换后继续向右。较大的值会一路移动，一趟不保证整个列表都有序。",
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
      "swap",
      "node:Compare"
    ],
    "kind": "bubble_pass",
    "syntax": [
      {"code": "一趟冒泡", "text": "一趟指按相同方向依次比较相邻位置。相邻两次比较共享一个位置，后一次看到的是更新后的值。"},
      {"code": "range · 边界", "text": "长度为 n 的非空序列有 n−1 对相邻项。把最后一个位置作为一对的起点会越界。"}
    ],
    "hints": [
      "观察逆序的三项：走一趟后，大值应停在最右侧。",
      "跟踪一个较大的值是否有机会连续参加比较。",
      "若三项逆序，走完一趟时前两项未必已经有序。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "相邻货箱的换位",
    "view": "sort"
  },
  {
    "id": "bubble_peak",
    "name": "右端确认灯",
    "title": "走完一趟，谁排在最后？",
    "description": "从左到右挨个比较、交换。走完一趟，整排箱子未必都排好了，最后一只的号码却有个特点。",
    "goal": "先做一趟从左到右的相邻交换；第一行打印列表，第二行打印右端值；空列表第二行打印None。",
    "clue": "一趟后最右端是这批最大值。这里通过比较得到它，不调用max；空列表没有右端条目，用None说明。",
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
      "swap"
    ],
    "kind": "bubble_peak",
    "syntax": [
      {"code": "负索引", "text": "负索引从右侧起算，-1 表示最后一个元素。空序列没有合法的负索引。"},
      {"code": "None · 空值", "text": "None 是单独的对象，可以表达缺少某个值。它与数值零的含义不同。"}
    ],
    "hints": [
      "确认了右端，不代表左边几项已经互相排好。",
      "右端的读数来自本趟结束后的列表。",
      "空输入没有末项，第二行仍需表达缺少值。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "相邻货箱的换位",
    "view": "sort"
  }
]
'''))
