/** 把新记录插进队伍：独立场地与连通路径。 */
export const insertionSortMap = {
  "place": "插入档案架 · 午后",
  "art": "/assets/insertion-sort-art.webp",
  "title": "拿住新记录，留出空位。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  "points": {
    "prefix_insert": {
      "x": 240,
      "y": 465
    },
    "shift_gap": {
      "x": 493.33333333333337,
      "y": 385
    },
    "insertion_rounds": {
      "x": 746.6666666666667,
      "y": 465
    },
    "insertion_transfer": {
      "x": 1000,
      "y": 385
    }
  },
  "nodes": [
    {
      "x": 130,
      "y": 810
    },
    {
      "x": 240,
      "y": 465
    },
    {
      "x": 493.33333333333337,
      "y": 385
    },
    {
      "x": 746.6666666666667,
      "y": 465
    },
    {
      "x": 1000,
      "y": 385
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
    "prefix_insert": "两张记录夹",
    "shift_gap": "末尾插入槽",
    "insertion_rounds": "逐项入架台",
    "insertion_transfer": "异地档案箱"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"prefix_insert\" cx=\"240\" cy=\"365\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"shift_gap\" cx=\"493.33333333333337\" cy=\"285\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"insertion_rounds\" cx=\"746.6666666666667\" cy=\"365\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"insertion_transfer\" cx=\"1000\" cy=\"285\" r=\"11\"/>"
};
