/** 先看清一半在哪里：独立场地与连通路径。 */
export const binaryWindowMap = {
  "place": "区间信标台 · 晴日",
  "art": "/assets/binary-window-art.webp",
  "title": "看清区间，才能舍去一半。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  "points": {
    "sorted_gate": {
      "x": 240,
      "y": 465
    },
    "middle_window": {
      "x": 620,
      "y": 385
    },
    "halve_window": {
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
    "sorted_gate": "有序检查门",
    "middle_window": "中点标尺",
    "halve_window": "半边路障"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"sorted_gate\" cx=\"240\" cy=\"365\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"middle_window\" cx=\"620\" cy=\"285\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"halve_window\" cx=\"1000\" cy=\"365\" r=\"11\"/>"
};
