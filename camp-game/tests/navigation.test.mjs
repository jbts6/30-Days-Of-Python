import test from 'node:test';
import assert from 'node:assert/strict';
import { projectToPath, findPath, advanceAlong, FACILITY_POINTS } from '../web/navigation.js';
test('温室三段实验共享同一条可达小路', () => {
  assert.deepEqual(FACILITY_POINTS.water, { x: 510, y: 510 });
  for (const id of ['water', 'irrigation', 'shade']) {
    assert.deepEqual(findPath(FACILITY_POINTS.radio, FACILITY_POINTS[id]).at(-1), FACILITY_POINTS.water);
  }
});

test('地面目标投影到小路而不是屋内', () => {
  const projected = projectToPath({ x: 900, y: 500 });
  assert.ok(projected.distance > 100);
  assert.ok(projected.point.y >= 620);
});

test('同一段小路上的移动不绕到端点', () => {
  const route = findPath({ x: 410, y: 677 }, { x: 450, y: 682 });
  assert.equal(route.length, 1);
  assert.ok(Math.hypot(route[0].x - 450, route[0].y - 682) < 1);
});

test('工作台到广播小屋经过交叉路和灯下', () => {
  const route = findPath({ x: 390, y: 675 }, { x: 908, y: 625 });
  assert.ok(route.some(p => p.x === 595 && p.y === 680));
  assert.ok(route.some(p => p.x === 665 && p.y === 620));
  assert.deepEqual(route.at(-1), { x: 908, y: 625 });
  assert.ok(route.every(p => p.y >= 620));
});

test('行走能跨越多段路径并精确停在终点', () => {
  const route = [{ x: 10, y: 0 }, { x: 10, y: 10 }];
  const partial = advanceAlong({ x: 0, y: 0 }, route, 15);
  assert.deepEqual(partial.position, { x: 10, y: 5 });
  assert.equal(partial.remaining.length, 1);
  const end = advanceAlong(partial.position, partial.remaining, 100);
  assert.deepEqual(end.position, { x: 10, y: 10 });
  assert.equal(end.remaining.length, 0);
  assert.equal(route.length, 2);
});

test('拒绝无效坐标，零步长保持当前位置', () => {
  assert.throws(() => projectToPath({ x: NaN, y: 2 }), TypeError);
  assert.throws(() => findPath(null, { x: 1, y: 2 }), TypeError);
  const state = advanceAlong({ x: 1, y: 2 }, [{ x: 4, y: 5 }], 0);
  assert.deepEqual(state.position, { x: 1, y: 2 });
  assert.equal(state.remaining.length, 1);
});
