/** 相邻货箱的换位：独立场地与连通路径。 */
export const bubbleStepMap = {
  "place": "换位河堤 · 日落",
  "art": "/assets/bubble-step-art.webp",
  "title": "看相邻货箱怎样换位。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  "points": {
    "adjacent_swap": {
      "x": 240,
      "y": 465
    },
    "bubble_pass": {
      "x": 620,
      "y": 385
    },
    "bubble_peak": {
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
    "adjacent_swap": "相邻双轨",
    "bubble_pass": "沿河推送带",
    "bubble_peak": "右端确认灯"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"adjacent_swap\" cx=\"240\" cy=\"365\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"bubble_pass\" cx=\"620\" cy=\"285\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"bubble_peak\" cx=\"1000\" cy=\"365\" r=\"11\"/>"
};
