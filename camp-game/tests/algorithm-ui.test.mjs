import test from 'node:test';
import assert from 'node:assert/strict';
import { integerState } from '../web/chapters/algorithm-scene.js';
import { chapters, chapterTarget } from '../web/chapters/registry.js';

test('实际轨迹只接受有界整数列表，不求值输出', () => {
  assert.deepEqual(integerState('[-3, 0, 2]'), [-3, 0, 2]);
  assert.deepEqual(integerState('[]'), []);
  for (const bad of ['[true]', '[1.5]', '[1.0]', '[1e2]', '[null]', 'list([1])', '{"x":1}', '[9007199254740992]', '[' + Array(33).fill(1).join(',') + ']']) {
    assert.equal(integerState(bad), null, bad);
  }
});

test('目录包含未开放课程，前置未满足不能跳关', () => {
  assert.equal(Object.keys(chapters).length, 25);
  const chapter = chapters.binary_search;
  const catalog = Object.fromEntries(chapter.ids.map((id, index) => [id, { prerequisites: index ? [chapter.ids[index - 1]] : ['halve_window', 'linear_cost'] }]));
  assert.equal(chapterTarget(chapter, { completed: [] }, catalog), undefined);
  assert.equal(chapterTarget(chapter, { completed: ['halve_window', 'linear_cost'] }, catalog), 'binary_trace');
});
