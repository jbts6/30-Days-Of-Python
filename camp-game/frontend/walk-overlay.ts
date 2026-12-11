import type { MapArt } from './shared/world.js';

/** 让可点击地面与实际寻路使用同一份几何数据。 */
export function walkOverlay(map: MapArt): string {
  if (map.floor) {
    const path = map.floor.map(ring => ring.map(({ x, y }, index) => (index ? 'L' : 'M') + x + ',' + y).join(' ') + ' Z').join(' ');
    return '<path class="walk-floor" fill-rule="evenodd" d="' + path + '"/>';
  }
  if (!map.art.startsWith('/assets/continuation/')) return '';
  const path = map.edges.map(([from, to]) => 'M' + map.nodes[from].x + ',' + map.nodes[from].y
    + ' L' + map.nodes[to].x + ',' + map.nodes[to].y).join(' ');
  return '<path class="walk-trail" d="' + path + '"/>';
}
