import test from 'node:test';
import assert from 'node:assert/strict';
import { explainFailure } from '../web/error-explainer.js';

test('序列报错给出下标和原地修改的具体解释', () => {
  const fail = stdout => ({ status: 'failed', stdout: 'File "<学习代码>", line 2\n' + stdout });
  assert.match(explainFailure(fail('IndexError: list index out of range'), 'valley').message, /下标.*0.*len/);
  assert.match(explainFailure(fail('ValueError: list.remove(x): x not in list'), 'valley').message, /remove.*没有/);
  assert.match(explainFailure(fail('TypeError: can only concatenate str (not "int") to str'), 'valley').message, /f-string/);
});
