/** 岔路上的判断：独立场地与连通路径。 */
export const decisionsMap = {
  "place": "三岔哨所 · 云影",
  "art": "/assets/decisions-art.webp",
  "title": "岔路之前，先看条件。",
  "description": "用三组不同记录核对同一套规则；学会后再前往算法路线。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  "points": {
    "weather_branch": {
      "x": 240,
      "y": 465
    },
    "gate_logic": {
      "x": 493.33333333333337,
      "y": 385
    },
    "warning_logic": {
      "x": 746.6666666666667,
      "y": 465
    },
    "route_choice": {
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
    "weather_branch": "三色温标",
    "gate_logic": "出发门闩",
    "warning_logic": "双路警铃",
    "route_choice": "雨棚路牌"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"weather_branch\" cx=\"240\" cy=\"365\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"gate_logic\" cx=\"493.33333333333337\" cy=\"285\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"warning_logic\" cx=\"746.6666666666667\" cy=\"365\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"route_choice\" cx=\"1000\" cy=\"285\" r=\"11\"/>"
};
