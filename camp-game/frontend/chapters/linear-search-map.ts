import type { ChapterMap } from '../shared/world.js';
/** 一盏一盏找过去：独立场地与连通路径。 */
export const linearSearchMap: ChapterMap = {
  "place": "沿线信标 · 傍晚",
  "art": "/assets/linear-search-art.webp",
  "title": "沿着信标，一盏盏查找。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  points: {
    compare_first: { x: 250, y: 470 }, linear_position: { x: 605, y: 450 },
    linear_cost: { x: 1020, y: 510 },
  },
  anchors: {
    compare_first: { x: 245, y: 398 }, linear_position: { x: 605, y: 406 },
    linear_cost: { x: 1020, y: 470 },
  },
  nodes: [
    { x: 260, y: 845 }, { x: 115, y: 740 }, { x: 82, y: 648 },
    { x: 125, y: 585 }, { x: 175, y: 515 }, { x: 250, y: 470 },
    { x: 420, y: 441 }, { x: 605, y: 450 }, { x: 790, y: 480 },
    { x: 1020, y: 510 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
    [7, 8], [8, 9],
  ],
  "names": {
    "compare_first": "第一盏信标",
    "linear_position": "逐项探测尺",
    "linear_cost": "实际步数表"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"compare_first\" cx=\"245\" cy=\"362\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"linear_position\" cx=\"605\" cy=\"370\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"linear_cost\" cx=\"1020\" cy=\"434\" r=\"11\"/>"
};
