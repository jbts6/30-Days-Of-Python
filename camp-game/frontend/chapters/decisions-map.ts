import type { ChapterMap } from '../shared/world.js';
/** 岔路上的判断：独立场地与连通路径。 */
export const decisionsMap: ChapterMap = {
  "place": "三岔哨所 · 云影",
  "art": "/assets/decisions-art.webp",
  "title": "岔路之前，先看条件。",
  "description": "用三组不同记录核对同一套规则；学会后再前往算法路线。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  points: {
    weather_branch: { x: 303, y: 485 }, gate_logic: { x: 615, y: 405 },
    warning_logic: { x: 790, y: 506 }, route_choice: { x: 1050, y: 455 },
  },
  anchors: {
    weather_branch: { x: 303, y: 450 }, gate_logic: { x: 615, y: 367 },
    warning_logic: { x: 785, y: 470 }, route_choice: { x: 1065, y: 420 },
  },
  nodes: [
    { x: 610, y: 855 }, { x: 580, y: 720 }, { x: 585, y: 580 },
    { x: 572, y: 505 }, { x: 425, y: 493 }, { x: 303, y: 485 },
    { x: 600, y: 450 }, { x: 615, y: 405 }, { x: 700, y: 555 },
    { x: 790, y: 506 }, { x: 885, y: 520 }, { x: 1050, y: 455 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [6, 7],
    [3, 8], [8, 9], [9, 10], [10, 11],
  ],
  "names": {
    "weather_branch": "三色温标",
    "gate_logic": "出发门闩",
    "warning_logic": "双路警铃",
    "route_choice": "雨棚路牌"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"weather_branch\" cx=\"303\" cy=\"414\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"gate_logic\" cx=\"615\" cy=\"331\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"warning_logic\" cx=\"785\" cy=\"434\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"route_choice\" cx=\"1065\" cy=\"384\" r=\"11\"/>"
};
