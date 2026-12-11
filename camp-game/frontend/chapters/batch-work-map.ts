import type { ChapterMap } from '../shared/world.js';
/** 回访维修工坊时，沿原来的通道走到四处加工工位。 */
import { workshopMap } from './workshop-map.js';

const stations: Record<string, [string, string, number, number]> = {
  convert_readings: ['routine', '换算台', 265, 448],
  filter_readings: ['calibration', '读数筛选盘', 500, 247],
  flatten_batches: ['parts_cost', '批次登记架', 736, 468],
  order_labels: ['measuring', '短签整理台', 971, 238],
};

export const batchWorkMap: ChapterMap = {
  art: workshopMap.art, nodes: workshopMap.nodes, edges: workshopMap.edges,
  place: '维修工坊 · 回访',
  title: '一批批送来的清单',
  description: '把换算、筛选和整理做成可重用的规则，下一份清单送来时也能直接用。',
  doneTitle: '加工清单可以交给下一班了。',
  doneDescription: '小灯把换算、筛选、合批和短签排序的办法贴在工位旁。',
  points: Object.fromEntries(Object.entries(stations).map(([id, [point]]) => [id, workshopMap.points[point]])),
  anchors: Object.fromEntries(Object.entries(stations).map(([id, [point]]) => [id, workshopMap.anchors[point]])),
  names: Object.fromEntries(Object.entries(stations).map(([id, [, name]]) => [id, name])),
  overlay: Object.entries(stations).map(([id, [, , x, y]]) =>
    '<circle class="trace-light" data-trace-light="' + id + '" cx="' + x + '" cy="' + y + '" r="11"/>').join(''),
};
