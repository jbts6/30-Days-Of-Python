import type { MapLayout } from '../shared/world.js';
/** 溪口物资分类所 · 晨光：设施与步行路径。 */
export const classificationMap: MapLayout = {
  "art": "/assets/classification-art.webp",
  points: {
    unique_tags: { x: 235, y: 320 }, arrival_log: { x: 575, y: 310 },
    checkout_log: { x: 990, y: 320 }, shared_needs: { x: 995, y: 625 },
    gap_check: { x: 600, y: 625 }, expedition_kit: { x: 235, y: 600 },
  },
  anchors: {
    unique_tags: { x: 235, y: 292 }, arrival_log: { x: 575, y: 281 },
    checkout_log: { x: 990, y: 296 }, shared_needs: { x: 995, y: 577 },
    gap_check: { x: 600, y: 590 }, expedition_kit: { x: 235, y: 565 },
  },
  nodes: [
    { x: 120, y: 780 }, { x: 165, y: 655 }, { x: 177, y: 605 },
    { x: 235, y: 600 }, { x: 600, y: 625 }, { x: 995, y: 625 },
    { x: 1100, y: 500 }, { x: 1100, y: 370 }, { x: 990, y: 320 },
    { x: 575, y: 310 }, { x: 235, y: 320 }, { x: 135, y: 335 },
    { x: 135, y: 565 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
    [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 2],
  ],
  "names": {
    "unique_tags": "标签筐",
    "arrival_log": "到货台",
    "checkout_log": "出库台",
    "shared_needs": "合单桌",
    "gap_check": "对照架",
    "expedition_kit": "远行配货站"
  },
  "overlay": "<circle class=\"container-light\" data-container-light=\"unique_tags\" cx=\"235\" cy=\"256\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"arrival_log\" cx=\"575\" cy=\"245\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"checkout_log\" cx=\"990\" cy=\"260\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"shared_needs\" cx=\"995\" cy=\"541\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"gap_check\" cx=\"600\" cy=\"554\" r=\"12\"/><circle class=\"container-light\" data-container-light=\"expedition_kit\" cx=\"235\" cy=\"529\" r=\"12\"/>"
};
