import test from 'node:test';
import assert from 'node:assert/strict';
import { projectToPath, findPath, advanceAlong, FACILITY_POINTS, setNavigation } from '../web/navigation.js';
import { maps } from '../web/chapters/maps.js';
import { explainFailure } from '../web/error-explainer.js';

test('Python 錯誤回溯行號與行內錯誤標記一致', () => {
  const doubleQuote = String.fromCharCode(34);
  const singleQuote = String.fromCharCode(39);
  const result = explainFailure({
    status: 'failed',
    stdout: [
      'Traceback (most recent call last):',
      '  File ' + doubleQuote + '<学习代码>' + doubleQuote + ', line 2, in <module>',
      'NameError: name ' + singleQuote + 'water_levl' + singleQuote + ' is not defined. Did you mean: ' + singleQuote + 'water_level' + singleQuote + '?',
    ].join(String.fromCharCode(10)),
  }, 'camp');
  assert.equal(result.line, 2);
  assert.match(result.message, /第 2 行：Python 没找到 water_levl，是不是想写 water_level/);
});

test('温室语法错误保留玩家代码行号', () => {
  const doubleQuote = String.fromCharCode(34);
  const result = explainFailure({
    status: 'failed',
    stdout: [
      '  File ' + doubleQuote + '<学习代码>' + doubleQuote + ', line 1',
      '    if water_level < 50',
      '                         ^',
      "SyntaxError: expected ':'",
    ].join(String.fromCharCode(10)),
  }, 'greenhouse');
  assert.equal(result.line, 1);
  assert.match(result.message, /第 1 行：/);
});

test('独立地图各设施可达，切图后没有旧地点坐标', () => {
  try {
    for (const map of Object.values(maps)) {
      setNavigation(map.points, map.nodes, map.edges);
      const points = Object.values(map.points);
      assert.equal(new Set(points.map(p => p.x + ':' + p.y)).size, points.length);
      for (const point of points.slice(1)) assert.deepEqual(findPath(points[0], point).at(-1), point);
      assert.deepEqual(Object.keys(FACILITY_POINTS), Object.keys(map.points));
    }
  } finally { setNavigation(maps.camp.points, maps.camp.nodes, maps.camp.edges); }
});
test('字典缺键指出具体名称和变量引号问题', () => {
  const result = explainFailure({ status: 'failed', stdout: 'File "<学习代码>", line 1\nKeyError: \'requested_item\'' }, 'supply');
  assert.equal(result.line, 1);
  assert.match(result.message, /字典里没有键 'requested_item'/);
  assert.match(result.message, /不要给变量名加引号/);
});
test('补给站循环报错不会被解释成温室条件判断', () => {
  const result = explainFailure({ status: 'failed', stdout: 'File "<学习代码>", line 1\nSyntaxError: expected ":"' }, 'supply');
  assert.match(result.message, /for 或 while/);
  assert.doesNotMatch(result.message, /else/);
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
