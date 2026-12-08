/** 先找到，再换过去：独立场地与连通路径。 */
export const selectionSortMap = {
  "place": "选择瞭望台 · 晨雾",
  "art": "/assets/selection-sort-art.webp",
  "title": "先找到，再放到前面。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  "points": {
    "minimum_position": {
      "x": 240,
      "y": 465
    },
    "selection_place": {
      "x": 620,
      "y": 385
    },
    "selection_rounds": {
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
    "minimum_position": "最低值指针",
    "selection_place": "首位装箱台",
    "selection_rounds": "逐位整理场"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"minimum_position\" cx=\"240\" cy=\"365\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"selection_place\" cx=\"620\" cy=\"285\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"selection_rounds\" cx=\"1000\" cy=\"365\" r=\"11\"/>"
};
