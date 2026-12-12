import type { MapLayout } from '../shared/world.js';
/** 回访维修工坊时，沿原来的通道走到四处加工工位。 */
import { workshopMap } from './workshop-map.js';

const stations: Record<string, [string, string, number, number]> = {
  convert_readings: ['routine', '换算台', 265, 448],
  filter_readings: ['calibration', '读数筛选盘', 500, 247],
  flatten_batches: ['parts_cost', '批次登记架', 736, 468],
  order_labels: ['measuring', '短签整理台', 971, 238],
};

export const batchWorkMap: MapLayout = {
  art: workshopMap.art, nodes: workshopMap.nodes, edges: workshopMap.edges,
  points: Object.fromEntries(Object.entries(stations).map(([id, [point]]) => [id, workshopMap.points[point]])),
  anchors: Object.fromEntries(Object.entries(stations).map(([id, [point]]) => [id, workshopMap.anchors[point]])),
  names: Object.fromEntries(Object.entries(stations).map(([id, [, name]]) => [id, name])),
  overlay: Object.entries(stations).map(([id, [, , x, y]]) =>
    '<circle class="trace-light" data-trace-light="' + id + '" cx="' + x + '" cy="' + y + '" r="11"/>').join(''),
};
