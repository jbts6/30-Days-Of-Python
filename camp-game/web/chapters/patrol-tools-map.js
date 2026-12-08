/** 巡检工具架：独立场地与连通路径。 */
export const patrolToolsMap = {
  "place": "工具架 · 山脚",
  "art": "/assets/patrol-tools-art.webp",
  "title": "备好工具，再处理多步任务。",
  "description": "用三组不同记录核对同一套规则；每组输入都提前公开。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
  "points": {
    "grid_patrol": {
      "x": 270,
      "y": 430
    },
    "swap_posts": {
      "x": 640,
      "y": 590
    },
    "rescue_return": {
      "x": 1010,
      "y": 400
    }
  },
  "nodes": [
    {
      "x": 130,
      "y": 810
    },
    {
      "x": 270,
      "y": 430
    },
    {
      "x": 640,
      "y": 590
    },
    {
      "x": 1010,
      "y": 400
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
    "grid_patrol": "方格巡检区",
    "swap_posts": "换位轨道",
    "rescue_return": "及时返回哨"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"grid_patrol\" cx=\"270\" cy=\"330\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"swap_posts\" cx=\"640\" cy=\"490\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"rescue_return\" cx=\"1010\" cy=\"300\" r=\"11\"/>"
};
