import type { Point, Edge } from './shared/world.js';
type PathProjection = { point: Point; edge: number; distance: number };
type Graph = { id: number; weight: number }[][];
/** 与营地插画共用世界坐标，只沿可通行的小路移动。 */
import { maps } from './chapters/maps.js';
import { WalkFloor } from './walk-floor.js';
export const FACILITY_POINTS = { ...maps.camp.points };
let nodes = maps.camp.nodes;
let edges = maps.camp.edges;
let floor: WalkFloor | undefined;
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
function requirePoint(point: Point) {
  if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) throw new TypeError('地图坐标必须是有限数字。');
}

/** 将地面目标投影到最近的小路，返回距离与所在路段。 */
export function projectToPath(target: Point): PathProjection {
  requirePoint(target);
  let nearest: PathProjection | null = null;
  edges.forEach(([a, b], index) => {
    const from = nodes[a], to = nodes[b];
    const dx = to.x - from.x, dy = to.y - from.y;
    const t = Math.max(0, Math.min(1, ((target.x - from.x) * dx + (target.y - from.y) * dy) / (dx * dx + dy * dy)));
    const point = { x: from.x + t * dx, y: from.y + t * dy };
    const gap = distance(target, point);
    if (!nearest || gap < nearest.distance) nearest = { point, edge: index, distance: gap };
  });
  if (!nearest) throw new Error("当前地图尚未配置可通行的小路。");
  return nearest;
}

function connect(graph: Graph, points: Point[], a: number, b: number) {
  const weight = distance(points[a], points[b]);
  graph[a].push({ id: b, weight });
  graph[b].push({ id: a, weight });
}
function shortestRoute(graph: Graph, points: Point[], start: number, end: number) {
  const costs = points.map(() => Infinity), previous: number[] = [], pending = new Set(points.map((_, i) => i));
  costs[start] = 0;
  while (pending.size) {
    const current = [...pending].reduce((a, b) => costs[a] <= costs[b] ? a : b);
    if (current === end) break;
    pending.delete(current);
    for (const next of graph[current]) {
      const cost = costs[current] + next.weight;
      if (cost < costs[next.id]) { costs[next.id] = cost; previous[next.id] = current; }
    }
  }
  const result: Point[] = [];
  for (let id = end; id !== start; id = previous[id]) {
    if (id === undefined) throw new Error('这段小路还没有连通。');
    result.unshift(points[id]);
  }
  return result.filter((p, i) => distance(p, i ? result[i - 1] : points[start]) > 0.01);
}

/** 从当前位置寻找小路上的最短路线，同路段时直接抵达。 */
export function findPath(from: Point, target: Point) {
  requirePoint(from);
  requirePoint(target);
  if (floor) {
    const start = floor.nearest(from), end = floor.nearest(target);
    if (distance(start, end) < 0.01) return [];
    if (floor.visible(start, end)) return [end];
    const points = [start, end, ...floor.rings.flat()];
    const graph: Graph = points.map(() => []);
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (floor.visible(points[i], points[j])) connect(graph, points, i, j);
      }
    }
    return shortestRoute(graph, points, 0, 1);
  }
  const start = projectToPath(from), end = projectToPath(target);
  if (start.edge === end.edge) return distance(start.point, end.point) > 0.01 ? [end.point] : [];
  const points = [...nodes, start.point, end.point];
  const graph: Graph = points.map(() => []);
  for (const [a, b] of edges) connect(graph, points, a, b);
  for (const id of edges[start.edge]) connect(graph, points, nodes.length, id);
  for (const id of edges[end.edge]) connect(graph, points, nodes.length + 1, id);
  return shortestRoute(graph, points, nodes.length, nodes.length + 1);
}

/** 按距离推进，可跨越多个路段，保留原始路线供绘制。 */
export function advanceAlong(from: Point, route: Point[], amount: number) {
  requirePoint(from);
  let position = { ...from }, remaining = [...route];
  let budget = Math.max(0, amount);
  while (remaining.length && budget > 0) {
    const goal = remaining[0], gap = distance(position, goal);
    if (gap <= budget) { position = { ...goal }; remaining.shift(); budget -= gap; }
    else {
      position = { x: position.x + (goal.x - position.x) * budget / gap, y: position.y + (goal.y - position.y) * budget / gap };
      budget = 0;
    }
  }
  return { position, remaining };
}

/** 切换地图时原子替换设施与道路，旧路径由调用方停止。 */
export function setNavigation(points: Record<string, Point>, nextNodes: Point[], nextEdges: Edge[], rings?: Point[][]) {
  for (const key of Object.keys(FACILITY_POINTS)) delete FACILITY_POINTS[key];
  Object.assign(FACILITY_POINTS, points);
  nodes = nextNodes;
  edges = nextEdges;
  floor = rings?.length ? new WalkFloor(rings) : undefined;
}

/** 返回此次点击的落点。地面按原坐标，小路按最近路段。 */
export function groundTarget(point: Point, radius = 90): Point | null {
  requirePoint(point);
  if (floor) return floor.contains(point) ? point : null;
  const hit = projectToPath(point);
  return hit.distance <= radius ? hit.point : null;
}
