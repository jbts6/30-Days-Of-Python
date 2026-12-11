import test from 'node:test';
import assert from 'node:assert/strict';
import { supplyDisplay } from '../web/chapters/supply-display.js';

const state = { stock: { '饮水': 6, '干粮': 8, '绷带': 4 }, requested_item: '饮水', quantity: 2 };
const check = { inputs: structuredClone(state), actual: '4', passed: true };

test('货架物件数量来自本次库存，整理进度在回访时保留', () => {
  const display = supplyDisplay('stockroom', state, null, ['stockroom'], true);
  assert.deepEqual(display.stock, state.stock);
  assert.equal(display.organized, true);
  assert.equal(display.packed, false);
  display.stock['饮水'] = 0;
  assert.equal(state.stock['饮水'], 6);
});

test('装包只显示当前成功运行的实际余量，不改写原库存', () => {
  const display = supplyDisplay('packing', state, check, ['stockroom'], true);
  assert.deepEqual(display.stock, { '饮水': 4, '干粮': 8, '绷带': 4 });
  assert.equal(display.packed, true);
  assert.equal(state.stock['饮水'], 6);
});

test('错误输出、过期输入与未满足教学动作都不能移走物资', () => {
  const invalid = [
    { ...check, passed: false },
    { ...check, actual: '3' },
    { ...check, actual: '4份' },
    { ...check, inputs: { ...check.inputs, quantity: 3 } },
    { ...check, inputs: { ...check.inputs, requested_item: '干粮' } },
  ];
  for (const result of invalid) {
    assert.deepEqual(supplyDisplay('packing', state, result, [], true).stock, state.stock);
  }
  assert.equal(supplyDisplay('packing', state, check, [], false).packed, false);
  assert.equal(supplyDisplay('handover', state, check, [], true).packed, false);
});
