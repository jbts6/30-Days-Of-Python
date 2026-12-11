import assert from 'node:assert/strict';
import test from 'node:test';
import { runFeedback } from '../web/editor/run-feedback.js';

const failure = {
  inputs: { gate_count: 3 }, expected: '1\n2\n3', actual: '1\n2', passed: false,
};

test('运行成功时先指出漏掉的闸门，并显示设施尚未启用', () => {
  const feedback = runFeedback({ status: 'succeeded', experiment: { checks: [{ ...failure, passed: true }, failure] } }, false, false);
  assert.deepEqual(feedback.steps, ['运行成功', '需要调整', '未启用']);
  assert.match(feedback.detail, /gate_count = 3/);
  assert.match(feedback.detail, /预期 1 → 2 → 3/);
  assert.match(feedback.detail, /实际 1 → 2/);
});

test('已取消的旧运行优先显示停止，已启用状态独立保留', () => {
  const feedback = runFeedback({ status: 'cancelled', stale: true }, false, true);
  assert.deepEqual(feedback.steps, ['本次已停止', '没有检查', '已启用']);
});

test('没有输出对照的项目失败仍能显示输入和下一步', () => {
  const feedback = runFeedback({ status: 'succeeded', experiment: { checks: [{ inputs: { values: [] }, passed: false }] } }, false, false);
  assert.match(feedback.detail, /values = \[\].*文件检查/);
});
