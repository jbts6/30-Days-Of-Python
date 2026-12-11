import type { ChapterMap } from '../shared/world.js';
/** 先看清一半在哪里：独立场地与连通路径。 */
export const binaryWindowMap: ChapterMap = {
  "place": "区间信标台 · 晴日",
  "art": "/assets/binary-window-art.webp",
  "title": "看清区间，才能舍去一半。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  points: {
    sorted_gate: { x: 240, y: 497 }, middle_window: { x: 600, y: 455 },
    halve_window: { x: 905, y: 505 },
  },
  anchors: {
    sorted_gate: { x: 240, y: 457 }, middle_window: { x: 600, y: 412 },
    halve_window: { x: 905, y: 465 },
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
    "sorted_gate": "有序检查门",
    "middle_window": "中点标尺",
    "halve_window": "半边路障"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"sorted_gate\" cx=\"240\" cy=\"421\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"middle_window\" cx=\"600\" cy=\"376\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"halve_window\" cx=\"905\" cy=\"429\" r=\"11\"/>"
};
