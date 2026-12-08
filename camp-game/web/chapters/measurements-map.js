/** 量具与计数台：独立场地与连通路径。 */
export const measurementsMap = {
  "place": "量具台 · 箱场",
  "art": "/assets/measurements-art.webp",
  "title": "算清数量，留好余量。",
  "description": "用三组不同记录核对同一套规则；每组输入都提前公开。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
  "points": {
    "crate_divide": {
      "x": 220,
      "y": 390
    },
    "power_check": {
      "x": 500,
      "y": 590
    },
    "charge_update": {
      "x": 790,
      "y": 370
    },
    "daily_total": {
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
    "crate_divide": "整箱计数台",
    "power_check": "能量校准盘",
    "charge_update": "电量接线台",
    "daily_total": "巡检汇总台"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"crate_divide\" cx=\"220\" cy=\"290\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"power_check\" cx=\"500\" cy=\"490\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"charge_update\" cx=\"790\" cy=\"270\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"daily_total\" cx=\"1060\" cy=\"470\" r=\"11\"/>"
};
