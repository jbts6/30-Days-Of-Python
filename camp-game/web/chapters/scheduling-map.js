/** 巡检调度台：独立场地与连通路径。 */
export const schedulingMap = {
  "place": "调度台 · 路口",
  "art": "/assets/scheduling-art.webp",
  "title": "沿着路标安排巡检。",
  "description": "用三组不同记录核对同一套规则；每组输入都提前公开。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
  "points": {
    "index_route": {
      "x": 220,
      "y": 390
    },
    "paired_route": {
      "x": 500,
      "y": 590
    },
    "skip_stops": {
      "x": 790,
      "y": 370
    },
    "first_marker": {
      "x": 1060,
      "y": 570
    }
  },
  "nodes": [
    {
      "x": 130,
      "y": 810
    },
    {
      "x": 220,
      "y": 390
    },
    {
      "x": 500,
      "y": 590
    },
    {
      "x": 790,
      "y": 370
    },
    {
      "x": 1060,
      "y": 570
    }
  ],
  "edges": [
    [
      0,
      1
    ],
    [
      1,
      2
    ],
    [
      2,
      3
    ],
    [
      3,
      4
    ]
  ],
  "names": {
    "index_route": "位置刻度尺",
    "paired_route": "并排行程表",
    "skip_stops": "暂停检修牌",
    "first_marker": "找到即停旗"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"index_route\" cx=\"220\" cy=\"290\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"paired_route\" cx=\"500\" cy=\"490\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"skip_stops\" cx=\"790\" cy=\"270\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"first_marker\" cx=\"1060\" cy=\"470\" r=\"11\"/>"
};
