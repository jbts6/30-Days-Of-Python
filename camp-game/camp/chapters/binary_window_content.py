"""先看清一半在哪里：逐关教学稿。"""
import json
from .progression_content import build_lessons
LESSONS, RULES, KINDS = build_lessons("binary_window", 24, 91, "docs/design/algorithm-field-guide.md", json.loads(r'''
[
  {
    "id": "sorted_gate",
    "name": "有序检查门",
    "title": "二分之前先验证有序",
    "description": "逐对检查items是否为非递减顺序，打印True或False；空表、单项与相等相邻值都算有序。",
    "goal": "逐对检查items是否为非递减顺序，打印True或False；空表、单项与相等相邻值都算有序。",
    "clue": "二分查找依靠有序关系排除半边。逐对检查相邻值即可发现逆序；本关不排序输入，只报告是否具备前提。",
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
      "node:Compare"
    ],
    "kind": "sorted_gate",
    "syntax": [
      {"code": "非递减顺序", "text": "相邻两项可以相等。没有可比较的相邻项时，也就没有打破顺序的反例。"},
      {"code": "bool 与循环", "text": "循环前设置的真假值可以跨轮保留。某一对比较成立，只能说明这一对的关系。"}
    ],
    "hints": [
      "有重复值也可能有序；逆序的一对就足以破坏前提。",
      "什么样的相邻关系可以立刻推翻有序的判断？",
      "如果逆序只出现在最前面，后面有序也不能抹去这个事实。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "先看清一半在哪里",
    "view": "window"
  },
  {
    "id": "middle_window",
    "name": "中点标尺",
    "title": "用闭区间描述搜索窗口",
    "description": "非空items分一行打印left mid right，初始left为0、right为最后下标、mid用整数除法；空表打印空区间。",
    "goal": "非空items分一行打印left mid right，初始left为0、right为最后下标、mid用整数除法；空表打印空区间。",
    "clue": "闭区间包含左右两端。mid=(left+right)//2；它是下标，不是中间条目的值。空表初始right=-1，不能取中点条目。",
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
      "node:FloorDiv",
      "call:len"
    ],
    "kind": "middle_window",
    "syntax": [
      {"code": "闭区间 · 下标", "text": "闭区间包含左右两个端点。下标从零开始，长度表示数量。左端超过右端时区间为空。"},
      {"code": "// · 向下取整", "text": "整数整除得到整数。偶数个候选中有两个靠中间的位置，向下取整会选较小的下标。"}
    ],
    "hints": [
      "长度为3时最右下标是2；不要把长度当成位置。",
      "把候选下标写出来，在偶数个位置中挑靠左的中点。",
      "空输入时没有可访问的中间元素。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "先看清一半在哪里",
    "view": "window"
  },
  {
    "id": "halve_window",
    "name": "半边路障",
    "title": "一次比较后缩小闭区间",
    "description": "left=0、right=最后下标；非空时比较中点，小于wanted则left=mid+1，大于则right=mid-1，相等保持；打印更新后的left right。空表打印0 -1。",
    "goal": "left=0、right=最后下标；非空时比较中点，小于wanted则left=mid+1，大于则right=mid-1，相等保持；打印更新后的left right。空表打印0 -1。",
    "clue": "升序数据中，中点左边的值都不大于中点值，右边都不小于它。一次比较可以排除一整段候选。",
    "seed": "",
    "roles": {
      "items": "已按升序排列的整数列表，可能为空或重复",
      "wanted": "要查找的整数"
    },
    "scenarios": [
      {
        "label": "空清单",
        "inputs": {
          "items": [],
          "wanted": 4
        }
      },
      {
        "label": "单项命中",
        "inputs": {
          "items": [
            5
          ],
          "wanted": 5
        }
      },
      {
        "label": "重复目标",
        "inputs": {
          "items": [
            2,
            2,
            4
          ],
          "wanted": 2
        }
      },
      {
        "label": "负数目标",
        "inputs": {
          "items": [
            -4,
            -1,
            3
          ],
          "wanted": -1
        }
      },
      {
        "label": "首项目标",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 1
        }
      },
      {
        "label": "末项目标",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 5
        }
      },
      {
        "label": "目标不存在",
        "inputs": {
          "items": [
            1,
            3,
            5
          ],
          "wanted": 4
        }
      }
    ],
    "requires": [
      "node:FloorDiv",
      "node:Compare",
      "node:If"
    ],
    "kind": "halve_window",
    "syntax": [
      {"code": "二分查找 · 中点", "text": "升序数据中，中点左边的值都不大于中点值，右边都不小于它。一次比较可以排除一整段候选。"},
      {"code": "闭区间边界", "text": "左右端点都属于候选范围。排除某个端点意味着新的边界必须越过它，空区间无法再取中点。"}
    ],
    "hints": [
      "漏掉+1或-1可能让同一个中点反复出现，后面就无法终止。",
      "在纸上划掉已经检查过且不匹配的那一段。",
      "若中点恰好命中，检查两端是否和之前一致。"
    ],
    "reference_title": "算法手记 · 比较、轨迹与边界",
    "label": "先看清一半在哪里",
    "view": "window"
  }
]
'''))
