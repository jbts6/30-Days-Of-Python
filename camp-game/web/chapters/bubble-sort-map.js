/** 一趟之后还有下一趟：独立场地与连通路径。 */
export const bubbleSortMap = {
  "place": "货箱堆场 · 灯火",
  "art": "/assets/bubble-sort-art.webp",
  "title": "一趟之后，再走下一趟。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  "points": {
    "bubble_rounds": {
      "x": 240,
      "y": 465
    },
    "bubble_stop": {
      "x": 620,
      "y": 385
    },
    "bubble_count": {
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
    "bubble_rounds": "多趟调度台",
    "bubble_stop": "无交换停机牌",
    "bubble_count": "比较次数记事板"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"bubble_rounds\" cx=\"240\" cy=\"365\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"bubble_stop\" cx=\"620\" cy=\"285\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"bubble_count\" cx=\"1000\" cy=\"365\" r=\"11\"/>"
};
