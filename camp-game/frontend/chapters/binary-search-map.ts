import type { ChapterMap } from '../shared/world.js';
/** 把范围缩到答案处：独立场地与连通路径。 */
export const binarySearchMap: ChapterMap = {
  "place": "远眺测距站 · 夜空",
  "art": "/assets/binary-search-art.webp",
  "title": "让范围一步步缩到答案。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "电报线接通了",
  "doneDescription": "到测距站旁读回电。工坊已经腾出了桌子，接下来会收到沿线各站的信。",
  points: {
    binary_trace: { x: 240, y: 497 }, binary_edges: { x: 600, y: 455 },
    binary_cost: { x: 905, y: 505 },
  },
  anchors: {
    binary_trace: { x: 240, y: 457 }, binary_edges: { x: 600, y: 412 },
    binary_cost: { x: 905, y: 465 },
  },
  nodes: [
    { x: 135, y: 716 }, { x: 200, y: 635 }, { x: 226, y: 560 },
    { x: 240, y: 497 }, { x: 410, y: 530 }, { x: 600, y: 525 },
    { x: 600, y: 455 }, { x: 820, y: 540 }, { x: 905, y: 505 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [5, 7],
    [7, 8],
  ],
  "names": {
    "binary_trace": "闭区间搜索台",
    "binary_edges": "边界复核站",
    "binary_cost": "两条搜索路线表"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"binary_trace\" cx=\"240\" cy=\"421\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"binary_edges\" cx=\"600\" cy=\"376\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"binary_cost\" cx=\"905\" cy=\"429\" r=\"11\"/>"
};
