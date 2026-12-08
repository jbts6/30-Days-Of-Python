/** 把范围缩到答案处：独立场地与连通路径。 */
export const binarySearchMap = {
  "place": "远眺测距站 · 夜空",
  "art": "/assets/binary-search-art.webp",
  "title": "让范围一步步缩到答案。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  "points": {
    "binary_trace": {
      "x": 240,
      "y": 465
    },
    "binary_edges": {
      "x": 620,
      "y": 385
    },
    "binary_cost": {
      "x": 1000,
      "y": 465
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
      "x": 620,
      "y": 385
    },
    {
      "x": 1000,
      "y": 465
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
    ]
  ],
  "names": {
    "binary_trace": "闭区间搜索台",
    "binary_edges": "边界复核站",
    "binary_cost": "两条搜索路线表"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"binary_trace\" cx=\"240\" cy=\"365\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"binary_edges\" cx=\"620\" cy=\"285\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"binary_cost\" cx=\"1000\" cy=\"365\" r=\"11\"/>"
};
