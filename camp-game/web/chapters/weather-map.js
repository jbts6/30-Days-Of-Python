/** 气象站是开阔山坡，雨量器和记录架围绕供水池布置。 */
export const weatherMap = {
  place: '山坡气象站 · 晨光', art: '/assets/weather-art.webp',
  title: '把这些天的天气，读给营地听。', description: '观察温度变化，读取雨量表格，再算出每天应该补多少水。',
  doneTitle: '天气记录，成了可靠的安排。', doneDescription: '气象站恢复了。水、补给、伙伴与通讯，都可以接入最后的营地指南。',
  points: { temperature_mean: { x: 250, y: 605 }, temperature_span: { x: 470, y: 370 }, rain_table: { x: 730, y: 570 }, water_plan: { x: 980, y: 410 } },
  nodes: [{ x: 200, y: 790 }, { x: 250, y: 605 }, { x: 350, y: 490 }, { x: 470, y: 370 }, { x: 600, y: 490 }, { x: 730, y: 570 }, { x: 870, y: 490 }, { x: 980, y: 410 }],
  edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [6, 7]],
  names: { temperature_mean: '温度记录台', temperature_span: '冷热对照架', rain_table: '雨量表格柜', water_plan: '供水安排板' },
  overlay: '<g class="weather-water" fill="#8ac6c4"><path d="M872 335q95 24 188 0v22q-95 25-188 0Z"/></g><g class="weather-vane" transform="translate(450 165)" fill="#e0cf8d"><path d="M-55 0H45V-14l30 14-30 14V4H-55Z"/></g>',
};
