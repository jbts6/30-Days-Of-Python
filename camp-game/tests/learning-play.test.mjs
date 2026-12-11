import test from 'node:test';
import assert from 'node:assert/strict';
import { learningStage, reviewDate, hintVisible } from '../web/learning-play/progress.js';

test('课程完成不代替学习证据，重试通过仍是辅助完成', () => {
  assert.equal(learningStage(null), '待体验');
  assert.equal(learningStage({ lab: {}, run: null }), '已体验');
  const first = { correct: false, assisted: false, at: 100 };
  const last = { correct: true, assisted: false, at: 200 };
  const record = { run: {}, transfer: { first, last } };
  assert.equal(learningStage(record), '辅助完成');
  assert.equal(reviewDate(record), 259400000);
});

test('独立应用和间隔巩固必须来自首次未用提示的正确判断', () => {
  const first = { correct: true, assisted: false, at: 100 };
  const record = { run: {}, transfer: { first, last: first } };
  assert.equal(learningStage(record), '独立应用');
  record.review = { first: { ...first, at: 259300 } };
  assert.equal(learningStage(record), '间隔巩固');
  record.review.first.assisted = true;
  assert.equal(learningStage(record), '独立应用');
});

test('到期复习不自动泄露上次提示，新请求提示才重新显示', () => {
  const record = { help: true, review_help: false, transfer: { last: { correct: true, at: 100 } } };
  assert.equal(hintVisible(record, 100000), true);
  assert.equal(hintVisible(record, 259300000), false);
  record.review_help = true;
  assert.equal(hintVisible(record, 259300000), true);
});
