/** 与营地插画共用世界坐标，只沿可通行的小路移动。 */
export const FACILITY_POINTS = {
  robot: { x: 390, y: 675 },
  lamp: { x: 665, y: 620 },
  radio: { x: 908, y: 625 },
  water: { x: 510, y: 510 },
  irrigation: { x: 510, y: 510 },
  shade: { x: 510, y: 510 },
  greenhouse: { x: 510, y: 510 },
};
let nodes = [
  { x: 505, y: 815 }, { x: 550, y: 735 }, { x: 595, y: 680 },
  { x: 480, y: 685 }, FACILITY_POINTS.robot, { x: 330, y: 650 },
  { x: 250, y: 597 }, FACILITY_POINTS.lamp, { x: 795, y: 630 },
  FACILITY_POINTS.radio, { x: 915, y: 690 }, { x: 1000, y: 715 },
  { x: 552, y: 590 }, FACILITY_POINTS.water,
];
let edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [2, 7], [7, 8], [8, 9], [9, 10], [10, 11], [2, 12], [12, 13]];
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function requirePoint(point) {
  if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) throw new TypeError('地图坐标必须是有限数字。');
}

/** 将地面目标投影到最近的小路，返回距离与所在路段。 */
export function projectToPath(target) {
  requirePoint(target);
  let nearest = null;
  edges.forEach(([a, b], index) => {
    const from = nodes[a], to = nodes[b];
    const dx = to.x - from.x, dy = to.y - from.y;
    const t = Math.max(0, Math.min(1, ((target.x - from.x) * dx + (target.y - from.y) * dy) / (dx * dx + dy * dy)));
    const point = { x: from.x + t * dx, y: from.y + t * dy };
    const gap = distance(target, point);
    if (!nearest || gap < nearest.distance) nearest = { point, edge: index, distance: gap };
  });
  return nearest;
}

function connect(graph, points, a, b) {
  const weight = distance(points[a], points[b]);
  graph[a].push({ id: b, weight });
  graph[b].push({ id: a, weight });
}
function shortestRoute(graph, points, start, end) {
  const costs = points.map(() => Infinity), previous = [], pending = new Set(points.map((_, i) => i));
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
  const result = [];
  for (let id = end; id !== start; id = previous[id]) {
    if (id === undefined) throw new Error('这段小路还没有连通。');
    result.unshift(points[id]);
  }
  return result.filter((p, i) => distance(p, i ? result[i - 1] : points[start]) > 0.01);
}

/** 从当前位置寻找小路上的最短路线，同路段时直接抵达。 */
export function findPath(from, target) {
  const start = projectToPath(from), end = projectToPath(target);
  if (start.edge === end.edge) return distance(start.point, end.point) > 0.01 ? [end.point] : [];
  const points = [...nodes, start.point, end.point];
  const graph = points.map(() => []);
  for (const [a, b] of edges) connect(graph, points, a, b);
  for (const id of edges[start.edge]) connect(graph, points, nodes.length, id);
  for (const id of edges[end.edge]) connect(graph, points, nodes.length + 1, id);
  return shortestRoute(graph, points, nodes.length, nodes.length + 1);
}

/** 按距离推进，可跨越多个路段，保留原始路线供绘制。 */
export function advanceAlong(from, route, amount) {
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
export function setNavigation(points, nextNodes, nextEdges) {
  for (const key of Object.keys(FACILITY_POINTS)) delete FACILITY_POINTS[key];
  Object.assign(FACILITY_POINTS, points);
  nodes = nextNodes;
  edges = nextEdges;
}
