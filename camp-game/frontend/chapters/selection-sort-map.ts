import type { MapLayout } from '../shared/world.js';
/** 先找到，再换过去：独立场地与连通路径。 */
export const selectionSortMap: MapLayout = {
  "art": "/assets/selection-sort-art.webp",
  points: {
    minimum_position: { x: 225, y: 515 }, selection_place: { x: 510, y: 496 },
    selection_rounds: { x: 1035, y: 515 },
  },
  anchors: {
    minimum_position: { x: 225, y: 483 }, selection_place: { x: 510, y: 457 },
    selection_rounds: { x: 1035, y: 485 },
  },
  nodes: [
    { x: 700, y: 850 }, { x: 550, y: 800 }, { x: 380, y: 745 },
    { x: 240, y: 680 }, { x: 245, y: 595 }, { x: 225, y: 515 },
    { x: 315, y: 542 }, { x: 510, y: 496 }, { x: 680, y: 510 },
    { x: 815, y: 565 }, { x: 940, y: 550 }, { x: 1035, y: 515 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7],
    [7, 8], [8, 9], [9, 10], [10, 11],
  ],
  "names": {
    "minimum_position": "最低值指针",
    "selection_place": "首位装箱台",
    "selection_rounds": "逐位整理场"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"minimum_position\" cx=\"225\" cy=\"447\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"selection_place\" cx=\"510\" cy=\"421\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"selection_rounds\" cx=\"1035\" cy=\"449\" r=\"11\"/>"
};
