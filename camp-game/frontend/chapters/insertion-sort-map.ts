import type { MapLayout } from '../shared/world.js';
/** 把新记录插进队伍：独立场地与连通路径。 */
export const insertionSortMap: MapLayout = {
  "art": "/assets/insertion-sort-art.webp",
  points: {
    prefix_insert: { x: 300, y: 510 }, shift_gap: { x: 615, y: 620 },
    insertion_rounds: { x: 1000, y: 645 }, insertion_transfer: { x: 925, y: 435 },
  },
  anchors: {
    prefix_insert: { x: 300, y: 460 }, shift_gap: { x: 615, y: 568 },
    insertion_rounds: { x: 1000, y: 593 }, insertion_transfer: { x: 925, y: 393 },
  },
  nodes: [
    { x: 260, y: 780 }, { x: 280, y: 630 }, { x: 300, y: 510 },
    { x: 615, y: 620 }, { x: 800, y: 650 }, { x: 1000, y: 645 },
    { x: 800, y: 500 }, { x: 925, y: 435 },
  ],
  edges: [
    [0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [4, 6], [6, 7],
  ],
  "names": {
    "prefix_insert": "两张记录夹",
    "shift_gap": "末尾插入槽",
    "insertion_rounds": "逐项入架台",
    "insertion_transfer": "异地档案箱"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"prefix_insert\" cx=\"300\" cy=\"424\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"shift_gap\" cx=\"615\" cy=\"532\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"insertion_rounds\" cx=\"1000\" cy=\"557\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"insertion_transfer\" cx=\"925\" cy=\"357\" r=\"11\"/>"
};
