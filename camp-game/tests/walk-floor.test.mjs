import test from 'node:test';
import assert from 'node:assert/strict';
import { setNavigation, findPath, groundTarget } from '../web/navigation.js';
import { sharedScenes } from '../web/chapters/continuation/shared-scenes.js';

const p = (x, y) => ({ x, y });
test('平地保留落点，走路绕开桌子的投影，切回室外后恢复小路', () => {
  const outer = [p(0,0), p(500,0), p(500,400), p(0,400)];
  const desk = [p(180,80), p(300,80), p(300,240), p(180,240)];
  const nodes = [p(10,10), p(470,10)], edges = [[0,1]];
  setNavigation({}, nodes, edges, [outer, desk]);
  const start = p(60,150), end = p(430,150);
  assert.deepEqual(groundTarget(end), end);
  assert.equal(groundTarget(p(230,160)), null);
  assert.equal(groundTarget(p(-2,100)), null);
  const route = findPath(start, end);
  assert.deepEqual(route.at(-1), end);
  assert.ok(route.length > 1);
  let prev = start;
  for (const next of route) {
    for (let i = 1; i < 12; i++) {
      assert.ok(groundTarget(p(prev.x+(next.x-prev.x)*i/12, prev.y+(next.y-prev.y)*i/12)));
    }
    prev = next;
  }
  setNavigation({}, nodes, edges);
  assert.equal(groundTarget(end), null);
  assert.deepEqual(groundTarget(p(100,20)), p(100,10));
});

test('共享场景的停靠点位于地面，跨设施行走始终留在边界内', () => {
  for (const [id, map] of Object.entries(sharedScenes)) {
    setNavigation(map.points, map.nodes, map.edges, map.floor);
    const stops = [map.start, ...Object.values(map.points)];
    for (const start of stops) {
      assert.deepEqual(groundTarget(start), start, id);
      for (const end of stops) {
        let previous = start;
        for (const next of findPath(start, end)) {
          for (let sample = 0; sample <= 20; sample++) {
            const point = p(previous.x + (next.x - previous.x) * sample / 20,
              previous.y + (next.y - previous.y) * sample / 20);
            assert.ok(groundTarget(point), id + ' 路线离开地面');
          }
          previous = next;
        }
        assert.deepEqual(previous, end, id);
      }
    }
    assert.throws(() => findPath(p(NaN, 100), stops[0]), TypeError);
    assert.throws(() => findPath(stops[0], p(Infinity, 100)), TypeError);
  }
});
