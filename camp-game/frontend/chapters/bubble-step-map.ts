import type { ChapterMap } from '../shared/world.js';
/** 相邻货箱的换位：独立场地与连通路径。 */
export const bubbleStepMap: ChapterMap = {
  "place": "换位河堤 · 日落",
  "art": "/assets/bubble-step-art.webp",
  "title": "看相邻货箱怎样换位。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  points: {
    adjacent_swap: { x: 255, y: 545 }, bubble_pass: { x: 620, y: 495 },
    bubble_peak: { x: 1005, y: 548 },
  },
  anchors: {
    adjacent_swap: { x: 255, y: 510 }, bubble_pass: { x: 620, y: 449 },
    bubble_peak: { x: 1005, y: 515 },
  },
  nodes: [
    { x: 385, y: 850 }, { x: 380, y: 721 }, { x: 300, y: 687 },
    { x: 211, y: 650 }, { x: 210, y: 590 }, { x: 255, y: 545 },
    { x: 555, y: 647 }, { x: 615, y: 580 }, { x: 620, y: 495 },
    { x: 790, y: 565 }, { x: 915, y: 572 }, { x: 1005, y: 548 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [1, 6], [6, 7],
    [7, 8], [7, 9], [9, 10], [10, 11],
  ],
  "names": {
    "adjacent_swap": "相邻双轨",
    "bubble_pass": "沿河推送带",
    "bubble_peak": "右端确认灯"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"adjacent_swap\" cx=\"255\" cy=\"474\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"bubble_pass\" cx=\"620\" cy=\"413\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"bubble_peak\" cx=\"1005\" cy=\"479\" r=\"11\"/>"
};
