import type { ChapterMap } from '../shared/world.js';
import { lampGlow } from '../shared/svg.js';
/** 广场围绕中央灯台，几条道路连接已恢复的营地服务。 */
export const servicesMap: ChapterMap = {
  place: '营地服务广场 · 黄昏', art: '/assets/services-art.webp',
  title: '把这一路学会的，留给后来的人。', description: '写好告示、接通入口、试验响应，完成一份真正可调用的营地指南。',
  doneTitle: '灯亮着。下一位旅人，会找到这里。', doneDescription: '第一段旅程完成。营地、水渠、工坊与伙伴都还在；原教程仍有课程等待探索，你随时可以回访与实验。',
  points: {
    guide_data: { x: 255, y: 515 }, route_desk: { x: 500, y: 285 },
    wsgi_gate: { x: 750, y: 515 }, camp_guide: { x: 980, y: 345 },
  },
  anchors: {
    guide_data: { x: 255, y: 478 }, route_desk: { x: 500, y: 252 },
    wsgi_gate: { x: 750, y: 480 }, camp_guide: { x: 980, y: 320 },
  },
  nodes: [
    { x: 210, y: 805 }, { x: 205, y: 685 }, { x: 240, y: 550 },
    { x: 255, y: 515 }, { x: 500, y: 545 }, { x: 500, y: 395 },
    { x: 500, y: 285 }, { x: 750, y: 545 }, { x: 750, y: 515 },
    { x: 980, y: 545 }, { x: 980, y: 345 },
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [4, 7],
    [7, 8], [7, 9], [9, 10],
  ],
  names: { guide_data: '旅人告示牌', route_desk: '入口分流台', wsgi_gate: '服务试验台', camp_guide: '营地指南亭' },
  overlay: lampGlow([
    { x: 171, y: 655, rx: 38, ry: 52 },
    { x: 605, y: 291, rx: 55, ry: 64 },
  ]) + ['guide_data', 'route_desk', 'wsgi_gate', 'camp_guide'].map((id, i) => '<g class="service-lamp" data-service-lamp="' + id + '"><circle cx="' + [255, 500, 750, 980][i] + '" cy="' + [400, 190, 400, 190][i] + '" r="14"/></g>').join('') + '<g class="services-celebration" stroke="#e9d397" stroke-width="7"><path d="m555 325-12-20m57 8v-25m46 37 12-20m-67 54 14-20m-38 40-25 2m84 0 25 2"/></g>',
};
