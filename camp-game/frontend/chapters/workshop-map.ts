import type { MapLayout } from '../shared/world.js';
/** 室内工坊：铜管连接四处功能不同的工位。 */
export const workshopMap: MapLayout = {
  art: '/assets/workshop-art.webp',
  points: {
    routine: { x: 265, y: 574 }, calibration: { x: 500, y: 358 },
    parts_cost: { x: 730, y: 574 }, measuring: { x: 970, y: 358 },
  },
  anchors: {
    routine: { x: 270, y: 535 }, calibration: { x: 500, y: 313 },
    parts_cost: { x: 735, y: 536 }, measuring: { x: 970, y: 315 },
  },
  nodes: [
    { x: 250, y: 790 }, { x: 250, y: 698 }, { x: 265, y: 574 },
    { x: 500, y: 574 }, { x: 500, y: 358 }, { x: 730, y: 574 },
    { x: 970, y: 574 }, { x: 970, y: 358 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7],
  ],
  names: { routine: '示范台', calibration: '校准架', parts_cost: '回收秤', measuring: '精密尺' },
  overlay: ['routine', 'calibration', 'parts_cost', 'measuring'].map((id, index) => '<g class="workshop-tool" data-workshop-tool="' + id + '"><circle cx="' + [265, 500, 736, 971][index] + '" cy="' + [448, 247, 468, 238][index] + '" r="11"/></g>').join(''),
};
