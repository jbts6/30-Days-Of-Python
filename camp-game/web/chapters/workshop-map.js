/** 室内工坊：铜管连接四处功能不同的工位。 */
export const workshopMap = {
  place: '维修工坊 · 午后灯光', art: '/assets/workshop-art.webp',
  title: '把会做的事，变成好用的工具。', description: '从示范台出发，给小灯装上一套能反复使用的维修工具。',
  doneTitle: '小灯有了自己的工具箱。', doneDescription: '函数接收输入、交回结果，工坊的灯一盏盏亮起。雨夜的旧档案正在等你。',
  points: { routine: { x: 270, y: 590 }, calibration: { x: 500, y: 370 }, parts_cost: { x: 730, y: 590 }, measuring: { x: 970, y: 370 } },
  nodes: [{ x: 250, y: 800 }, { x: 270, y: 590 }, { x: 500, y: 590 }, { x: 500, y: 370 }, { x: 730, y: 590 }, { x: 970, y: 590 }, { x: 970, y: 370 }],
  edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6]],
  names: { routine: '示范台', calibration: '校准架', parts_cost: '回收秤', measuring: '精密尺' },
  overlay: ['routine', 'calibration', 'parts_cost', 'measuring'].map((id, index) => '<g class="workshop-tool" data-workshop-tool="' + id + '"><circle cx="' + [270, 500, 730, 970][index] + '" cy="' + [415, 225, 415, 225][index] + '" r="15"/></g>').join(''),
};
