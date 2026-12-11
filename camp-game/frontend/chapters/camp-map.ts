import type { ChapterMap } from '../shared/world.js';
/** 第一章设施、标记及步行路线使用底图原始坐标。 */
const points = { robot: { x: 458, y: 528 }, lamp: { x: 669, y: 450 }, radio: { x: 885, y: 478 } };

export const campMap: ChapterMap = {
  place: '林间营地 · 傍晚', art: '/assets/camp-art.webp',
  title: '风暴后的林肯岛', description: '叫醒小灯，恢复营地的路灯和广播。',
  doneTitle: '温室有人回话了', doneDescription: '带上小灯去温室找阿岚。',
  start: { x: 427, y: 449 },
  signAnchor: { x: 508, y: 339 },
  anchors: { robot: { x: 370, y: 514 }, lamp: { x: 648, y: 435 }, radio: { x: 914, y: 466 } },
  points,
  nodes: [
    { x: 439, y: 858 }, { x: 480, y: 746 }, { x: 511, y: 649 }, { x: 538, y: 580 },
    { x: 553, y: 553 }, { x: 507, y: 551 }, points.robot, { x: 612, y: 492 },
    points.lamp, { x: 704, y: 393 }, { x: 737, y: 353 }, { x: 786, y: 344 },
    { x: 748, y: 446 }, { x: 813, y: 464 }, points.radio,
  ],
  edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [4, 7], [7, 8],
    [8, 9], [9, 10], [10, 11], [8, 12], [12, 13], [13, 14]],
  names: { robot: '旧工作台', lamp: '营地路灯', radio: '广播小屋' },
  overlay: '',
};
