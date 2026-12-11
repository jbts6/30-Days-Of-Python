import type { Point } from './shared/world.js';

const epsilon = 1e-7;
const cross = (ax: number, ay: number, bx: number, by: number) => ax * by - ay * bx;
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

function nearestOnEdge(p: Point, a: Point, b: Point): Point {
  const dx = b.x - a.x, dy = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x-a.x)*dx + (p.y-a.y)*dy) / (dx*dx + dy*dy || 1)));
  return { x: a.x + t*dx, y: a.y + t*dy };
}

/** 地面由一圈外边界及零至多个家具轮廓组成，边缘可停靠。 */
export class WalkFloor {
  private edges: [Point, Point][];
  constructor(readonly rings: Point[][]) {
    this.edges = rings.flatMap(ring => ring.map((v, i): [Point, Point] => [v, ring[(i+1) % ring.length]]));
  }

  contains(p: Point) {
    let inside = false;
    for (const [a,b] of this.edges) {
      if (distance(nearestOnEdge(p,a,b),p) < epsilon) return true;
      if ((a.y > p.y) !== (b.y > p.y) && p.x < a.x + (p.y-a.y)*(b.x-a.x)/(b.y-a.y)) inside = !inside;
    }
    return inside;
  }

  /** 为设施停靠点和旧存档找到最近地面。普通地面点击不吸附。 */
  nearest(p: Point) {
    if (this.contains(p)) return p;
    return this.edges.map(([a,b]) => nearestOnEdge(p,a,b))
      .reduce((best, candidate) => distance(candidate,p) < distance(best,p) ? candidate : best);
  }

  /** 分段检查直线与每一条边的交点，允许沿边行走。 */
  visible(from: Point, to: Point) {
    const dx = to.x-from.x, dy = to.y-from.y, cuts = [0,1];
    for (const [a,b] of this.edges) {
      const ex = b.x-a.x, ey = b.y-a.y, divisor = cross(dx,dy,ex,ey);
      if (Math.abs(divisor) < epsilon) continue;
      const t = cross(a.x-from.x,a.y-from.y,ex,ey)/divisor;
      const u = cross(a.x-from.x,a.y-from.y,dx,dy)/divisor;
      if (t > 0 && t < 1 && u >= -epsilon && u <= 1+epsilon) cuts.push(t);
    }
    cuts.sort((a,b) => a-b);
    return cuts.slice(1).every((cut,i) => {
      const t = (cut+cuts[i])/2;
      return this.contains({ x: from.x+t*dx, y: from.y+t*dy });
    });
  }
}
