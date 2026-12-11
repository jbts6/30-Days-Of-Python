import type { ChapterMap } from '../shared/world.js';
/** 室内工坊：铜管连接四处功能不同的工位。 */
export const workshopMap: ChapterMap = {
  place: '维修工坊 · 午后灯光', art: '/assets/workshop-art.webp',
  title: '把会做的事，变成好用的工具。', description: '从示范台出发，给小灯装上一套能反复使用的维修工具。',
  doneTitle: '小灯有了自己的工具箱。', doneDescription: '函数接收输入、交回结果，工坊的灯一盏盏亮起。雨夜的旧档案正在等你。',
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
