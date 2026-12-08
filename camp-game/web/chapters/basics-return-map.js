/** 回到基础工位：独立场地与连通路径。 */
export const basicsReturnMap = {
  "place": "基础工位 · 晨光",
  "art": "/assets/basics-return-art.webp",
  "title": "认清类型，再读取记录。",
  "description": "用三组不同记录核对同一套规则；每组输入都提前公开。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
  "points": {
    "type_desk": {
      "x": 220,
      "y": 390
    },
    "cast_labels": {
      "x": 500,
      "y": 590
    },
    "truth_labels": {
      "x": 790,
      "y": 370
    },
    "share_measure": {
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
    "type_desk": "类型铭牌",
    "cast_labels": "读数转接器",
    "truth_labels": "标记转接器",
    "share_measure": "分配量尺"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"type_desk\" cx=\"220\" cy=\"290\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"cast_labels\" cx=\"500\" cy=\"490\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"truth_labels\" cx=\"790\" cy=\"270\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"share_measure\" cx=\"1060\" cy=\"470\" r=\"11\"/>"
};
