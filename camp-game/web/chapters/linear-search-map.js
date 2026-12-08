/** 一盏一盏找过去：独立场地与连通路径。 */
export const linearSearchMap = {
  "place": "沿线信标 · 傍晚",
  "art": "/assets/linear-search-art.webp",
  "title": "沿着信标，一盏盏查找。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  "points": {
    "compare_first": {
      "x": 240,
      "y": 465
    },
    "linear_position": {
      "x": 620,
      "y": 385
    },
    "linear_cost": {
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
    "compare_first": "第一盏信标",
    "linear_position": "逐项探测尺",
    "linear_cost": "实际步数表"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"compare_first\" cx=\"240\" cy=\"365\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"linear_position\" cx=\"620\" cy=\"285\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"linear_cost\" cx=\"1000\" cy=\"365\" r=\"11\"/>"
};
