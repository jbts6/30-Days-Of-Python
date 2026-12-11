import test from 'node:test';
import assert from 'node:assert/strict';
import { maps } from '../web/chapters/maps.js';
import { findPath, setNavigation } from '../web/navigation.js';

test('每个设施的画面锚点必须明确声明，并且与导航网络分离', () => {
  for (const [chapter, map] of Object.entries(maps)) {
    assert.deepEqual(Object.keys(map.anchors || {}).sort(), Object.keys(map.points).sort(), chapter);
    setNavigation(map.points, map.nodes, map.edges);
    for (const [facility, point] of Object.entries(map.points)) {
      const anchor = map.anchors[facility];
      assert.ok(anchor.x >= 0 && anchor.x <= 1200 && anchor.y >= 0 && anchor.y <= 900, facility);
      assert.ok(Math.hypot(anchor.x - point.x, anchor.y - point.y) <= 400, facility);
      const route = findPath(map.nodes[0], point);
      assert.deepEqual(route.at(-1) || map.nodes[0], point, facility);
    }
  }
});

test('第 4 章的标记位于真实设施上，而不再跟着机器人停在空地', () => {
  const { anchors, points } = maps.supply;
  for (const [id, [x, y, right, bottom]] of Object.entries({
    parcel_label: [138, 405, 354, 548],
    stockroom: [330, 145, 722, 350],
    packing: [624, 410, 866, 557],
    handover: [898, 510, 1128, 703],
  })) {
    const anchor = anchors[id];
    assert.ok(anchor && anchor.x >= x && anchor.x <= right && anchor.y >= y && anchor.y <= bottom, id);
    assert.ok(points[id].y > anchor.y, id);
  }
});
