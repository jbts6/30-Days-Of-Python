import test from 'node:test';
import assert from 'node:assert/strict';
import { objectProgress, placementProblem, dialValue, targetAt } from '../web/scene-objects/rules.js';

const spec = {
  lesson: 'letters', mode: 'sequence', slots: ['架子'],
  items: [{ id: 'first', label: '第一封', slot: 0 }, { id: 'second', label: '第二封', slot: 0 }],
};

test('安装状态只由本课程的服务记录决定', () => {
  assert.deepEqual(objectProgress(spec, { installed: ['other:first', 'letters:first'] }), [true, false]);
});

test('顺序和错误目标给出具体下一项，已放置项不可重复拖动', () => {
  assert.match(placementProblem(spec, [false, false], 1, 0), /第一封/);
  assert.match(placementProblem(spec, [false, false], 0, 1), /架子/);
  assert.match(placementProblem(spec, [true, false], 0, 0), /已经/);
  assert.equal(placementProblem(spec, [true, false], 1, 0), '');
});

test('屏幕坐标命中不依赖地图缩放比例', () => {
  const rects = [{ left: 20, right: 70, top: 50, bottom: 100 },
    { left: 80, right: 140, top: 50, bottom: 100 }];
  assert.equal(targetAt(rects, 90, 60), 1);
  assert.equal(targetAt(rects, 75, 60), -1);
});

test('校准拖动量化并限制边界', () => {
  assert.equal(dialValue(2, 15, 0, 10), 5);
  assert.equal(dialValue(2, -50, 0, 10), 0);
  assert.equal(dialValue(2, 900, 0, 10), 10);
});
