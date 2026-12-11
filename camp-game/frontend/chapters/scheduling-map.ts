import type { ChapterMap } from '../shared/world.js';
/** 巡检调度台：独立场地与连通路径。 */
export const schedulingMap: ChapterMap = {
  "place": "调度台 · 路口",
  "art": "/assets/scheduling-art.webp",
  "title": "沿着路标安排巡检。",
  "description": "用三组不同记录核对同一套规则；每组输入都提前公开。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
  points: {
    index_route: { x: 365, y: 495 }, paired_route: { x: 480, y: 670 },
    skip_stops: { x: 810, y: 540 }, first_marker: { x: 1030, y: 640 },
  },
  anchors: {
    index_route: { x: 365, y: 458 }, paired_route: { x: 480, y: 620 },
    skip_stops: { x: 810, y: 492 }, first_marker: { x: 1030, y: 591 },
  },
  nodes: [
    { x: 205, y: 740 }, { x: 205, y: 670 }, { x: 330, y: 660 },
    { x: 480, y: 670 }, { x: 760, y: 665 }, { x: 1030, y: 640 },
    { x: 305, y: 600 }, { x: 300, y: 505 }, { x: 365, y: 495 },
    { x: 760, y: 580 }, { x: 810, y: 540 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7],
    [7, 8], [4, 9], [9, 10],
  ],
  "names": {
    "index_route": "位置刻度尺",
    "paired_route": "并排行程表",
    "skip_stops": "暂停检修牌",
    "first_marker": "找到即停旗"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"index_route\" cx=\"365\" cy=\"422\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"paired_route\" cx=\"480\" cy=\"584\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"skip_stops\" cx=\"810\" cy=\"456\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"first_marker\" cx=\"1030\" cy=\"555\" r=\"11\"/>"
};
