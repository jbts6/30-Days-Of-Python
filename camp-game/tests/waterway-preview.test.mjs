import assert from 'node:assert/strict';
import { test } from 'node:test';
import { waterwayPreview } from '../web/chapters/waterway-replay.js';

const waterway = { gate_count: 3, initial_water: 20, target_water: 60 };
const view = (id, output, step, completed = []) => waterwayPreview(id, output, step, waterway, completed);

test('分水闸按已回放的有效编号打开，不依赖输出顺序', () => {
  const output = ['3', '没有输出数字', '1', '5'];
  assert.deepEqual(view('gates', output, 2).openGates, [3]);
  assert.deepEqual(view('gates', output, 4).openGates, [1, 3]);
  assert.deepEqual(view('gates', output, 0).openGates, []);
  assert.deepEqual(view('reservoir', [], 0, ['gates']).openGates, [1, 2, 3]);
  assert.deepEqual(view('gates', [], 0, ['gates']).openGates, [1, 2, 3]);
});

test('蓄水池按正在回放的数值显示进水，到目标时开放下游', () => {
  const output = ['30', '40', '读数无效', '70', '120'];
  assert.deepEqual(view('reservoir', output, 0), { openGates: [], level: 20, outflow: false });
  assert.equal(view('reservoir', output, 3).level, 40);
  assert.equal(view('reservoir', output, 4).outflow, true);
  assert.equal(view('reservoir', output, 5).level, 100);
  assert.equal(view('reservoir', [], 0, ['reservoir']).outflow, true);
  assert.equal(view('route', [], 0, ['reservoir']).level, 60);
});
