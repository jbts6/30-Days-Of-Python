import test from 'node:test';
import assert from 'node:assert/strict';
import { robotStep } from '../web/editor/robot-step.js';
import { explainFailure } from '../web/error-explainer.js';
import { scenarioInputNotes } from '../web/chapters/scenario-lab.js';
import { runFeedback } from '../web/editor/run-feedback.js';

test('第一次进关或清空草稿时提示手写，有内容后再引导运行', () => {
  const blank = robotStep(undefined, false, false, false);
  assert.match(blank.note, /print/);
  assert.match(robotStep(undefined, false, true, false).title, /运行/);
  assert.deepEqual(robotStep({ stale: true }, false, false, false), blank);
  assert.equal(robotStep({ status: 'succeeded', stdout: '你好，小灯' }, true, true, false).state, 'ready');
});

test('缺少标准库模块名时给出导入写法，普通未定义变量仍提示检查拼写', () => {
  const failure = name => ({
    status: 'failed', stdout: 'File "<学习代码>", line 2\nNameError: name \'' + name + '\' is not defined',
  });
  for (const name of ['math', 'json']) {
    const hint = explainFailure(failure(name));
    assert.equal(hint.line, 2);
    assert.ok(hint.message.includes('import ' + name), hint.message);
  }
  assert.match(explainFailure(failure('station')).message, /拼写/);
});

test('教材数据输入说明记录数和字段，界面不重复展开整份数据', () => {
  const countries = [{ name: 'Afghanistan', population: 4, languages: ['Pashto'] }];
  const notes = scenarioInputNotes(
    { countries, n: 2 },
    { countries: '题目提供的12条国家记录', n: '排名数量' },
  );
  assert.match(notes, /12条国家记录/);
  assert.match(notes, /可直接使用 countries/);
  assert.match(notes, /n = 2/);
  assert.doesNotMatch(notes, /Afghanistan|Pashto/);
});

test('教材数据检查反馈引用记录数量，不复述嵌套数据', () => {
  const feedback = runFeedback({
    status: 'succeeded', stdout: '', experiment: { checks: [{
      inputs: { countries: [{ name: 'Afghanistan' }], n: 2 },
      passed: false, expected: '预期值', actual: '实际值', assertions: [],
    }] },
  }, false, false, 'curriculum');
  assert.match(feedback.detail, /国家记录（1条）/);
  assert.doesNotMatch(feedback.detail, /Afghanistan/);
});
