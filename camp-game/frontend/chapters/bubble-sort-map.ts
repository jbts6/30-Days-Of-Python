import type { ChapterMap } from '../shared/world.js';
/** 一趟之后还有下一趟：沿用换位河堤的位置与路网。 */
export const bubbleSortMap: ChapterMap = {
  "place": "换位河堤 · 日落",
  "art": "/assets/bubble-step-art.webp",
  "title": "一趟之后，再走下一趟。",
  "description": "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
  points: {
    bubble_rounds: { x: 255, y: 545 }, bubble_stop: { x: 620, y: 495 },
    bubble_count: { x: 1005, y: 548 },
  },
  anchors: {
    bubble_rounds: { x: 255, y: 510 }, bubble_stop: { x: 620, y: 449 },
    bubble_count: { x: 1005, y: 515 },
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
    "bubble_rounds": "多趟调度台",
    "bubble_stop": "无交换停机牌",
    "bubble_count": "比较次数记事板"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"bubble_rounds\" cx=\"255\" cy=\"474\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"bubble_stop\" cx=\"620\" cy=\"413\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"bubble_count\" cx=\"1005\" cy=\"479\" r=\"11\"/>"
};
