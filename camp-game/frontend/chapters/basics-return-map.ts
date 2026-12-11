import type { ChapterMap } from '../shared/world.js';
/** 回到基础工位：独立场地与连通路径。 */
export const basicsReturnMap: ChapterMap = {
  "place": "基础工位 · 晨光",
  "art": "/assets/basics-return-art.webp",
  "title": "认清类型，再读取记录。",
  "description": "用三组不同记录核对同一套规则；每组输入都提前公开。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
  points: {
    type_desk: { x: 285, y: 345 }, cast_labels: { x: 565, y: 558 },
    truth_labels: { x: 940, y: 325 }, share_measure: { x: 955, y: 652 },
  },
  anchors: {
    type_desk: { x: 285, y: 300 }, cast_labels: { x: 585, y: 492 },
    truth_labels: { x: 940, y: 285 }, share_measure: { x: 955, y: 603 },
  },
  nodes: [
    { x: 700, y: 830 }, { x: 700, y: 720 }, { x: 700, y: 665 },
    { x: 700, y: 550 }, { x: 565, y: 558 }, { x: 390, y: 555 },
    { x: 350, y: 440 }, { x: 285, y: 345 }, { x: 795, y: 365 },
    { x: 940, y: 325 }, { x: 815, y: 665 }, { x: 955, y: 652 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
    [3, 8], [8, 9], [2, 10], [10, 11],
  ],
  "names": {
    "type_desk": "类型铭牌",
    "cast_labels": "读数转接器",
    "truth_labels": "标记转接器",
    "share_measure": "分配量尺"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"type_desk\" cx=\"285\" cy=\"264\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"cast_labels\" cx=\"585\" cy=\"456\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"truth_labels\" cx=\"940\" cy=\"249\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"share_measure\" cx=\"955\" cy=\"567\" r=\"11\"/>"
};
