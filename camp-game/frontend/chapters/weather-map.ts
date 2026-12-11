import type { ChapterMap } from '../shared/world.js';
/** 气象站是开阔山坡，雨量器和记录架围绕供水池布置。 */
export const weatherMap: ChapterMap = {
  place: '山坡气象站 · 晨光', art: '/assets/weather-art.webp',
  title: '把这些天的天气，读给营地听。', description: '观察温度变化，读取雨量表格，再算出每天应该补多少水。',
  doneTitle: '天气记录，成了可靠的安排。', doneDescription: '气象站恢复了。水、补给、伙伴与通讯，都可以接入最后的营地指南。',
  points: {
    temperature_mean: { x: 250, y: 518 }, temperature_span: { x: 475, y: 307 },
    rain_table: { x: 735, y: 505 }, water_plan: { x: 970, y: 338 },
  },
  anchors: {
    temperature_mean: { x: 250, y: 480 }, temperature_span: { x: 475, y: 270 },
    rain_table: { x: 735, y: 465 }, water_plan: { x: 970, y: 315 },
  },
  nodes: [
    { x: 168, y: 786 }, { x: 195, y: 697 }, { x: 215, y: 585 },
    { x: 250, y: 518 }, { x: 355, y: 412 }, { x: 430, y: 345 },
    { x: 475, y: 307 }, { x: 520, y: 430 }, { x: 635, y: 490 },
    { x: 735, y: 505 }, { x: 820, y: 466 }, { x: 900, y: 402 },
    { x: 970, y: 338 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [4, 7],
    [7, 8], [8, 9], [9, 10], [10, 11], [11, 12],
  ],
  names: { temperature_mean: '温度记录台', temperature_span: '冷热对照架', rain_table: '雨量表格柜', water_plan: '供水安排板' },
  overlay: '<g class="weather-water" fill="#8ac6c4"><path d="M872 335q95 24 188 0v22q-95 25-188 0Z"/></g><g class="weather-vane" transform="translate(450 165)" fill="#e0cf8d"><path d="M-55 0H45V-14l30 14-30 14V4H-55Z"/></g>',
};
