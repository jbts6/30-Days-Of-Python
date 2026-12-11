import type { ChapterMap } from '../shared/world.js';
/** 量具与计数台：独立场地与连通路径。 */
export const measurementsMap: ChapterMap = {
  "place": "量具台 · 箱场",
  "art": "/assets/measurements-art.webp",
  "title": "算清数量，留好余量。",
  "description": "用三组不同记录核对同一套规则；每组输入都提前公开。",
  "doneTitle": "这一段路，已经走通了。",
  "doneDescription": "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
  points: {
    crate_divide: { x: 235, y: 552 }, power_check: { x: 530, y: 648 },
    charge_update: { x: 780, y: 487 }, daily_total: { x: 1030, y: 650 },
  },
  anchors: {
    crate_divide: { x: 235, y: 510 }, power_check: { x: 530, y: 580 },
    charge_update: { x: 780, y: 458 }, daily_total: { x: 1030, y: 615 },
  },
  nodes: [
    { x: 605, y: 865 }, { x: 630, y: 738 }, { x: 605, y: 683 },
    { x: 530, y: 648 }, { x: 370, y: 601 }, { x: 235, y: 552 },
    { x: 740, y: 610 }, { x: 780, y: 487 }, { x: 850, y: 600 },
    { x: 1030, y: 650 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7],
    [6, 8], [8, 9],
  ],
  "names": {
    "crate_divide": "整箱计数台",
    "power_check": "能量校准盘",
    "charge_update": "电量接线台",
    "daily_total": "巡检汇总台"
  },
  "overlay": "<circle class=\"trace-light\" data-trace-light=\"crate_divide\" cx=\"235\" cy=\"474\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"power_check\" cx=\"530\" cy=\"544\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"charge_update\" cx=\"780\" cy=\"422\" r=\"11\"/><circle class=\"trace-light\" data-trace-light=\"daily_total\" cx=\"1030\" cy=\"579\" r=\"11\"/>"
};
