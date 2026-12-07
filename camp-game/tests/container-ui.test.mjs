import test from 'node:test';
import assert from 'node:assert/strict';
import { explainFailure } from '../web/error-explainer.js';

test('集合缺项与列表入集合错误有专属说明，字典错误保持', () => {
  assert.match(explainFailure({status:'failed',stdout:"KeyError: '灯'"}, 'classification').message, /集合.*remove.*discard/);
  assert.match(explainFailure({status:'failed',stdout:"TypeError: unhashable type: 'list'"}, 'classification').message, /列表.*update/);
  assert.match(explainFailure({status:'failed',stdout:"KeyError: '灯'"}, 'supply').message, /字典/);
});

test('元组赋值与解包数量错误不会被解释成普通拼接', () => {
  const fail = stdout => ({ status: 'failed', stdout });
  assert.match(explainFailure(fail("TypeError: 'tuple' object does not support item assignment"), 'route_records').message, /元组.*list/);
  assert.match(explainFailure(fail('ValueError: not enough values to unpack (expected 2, got 1)'), 'route_records').message, /解包.*数量/);
});

test('序列报错给出下标和原地修改的具体解释', () => {
  const fail = stdout => ({ status: 'failed', stdout: 'File "<学习代码>", line 2\n' + stdout });
  assert.match(explainFailure(fail('IndexError: list index out of range'), 'valley').message, /下标.*0.*len/);
  assert.match(explainFailure(fail('ValueError: list.remove(x): x not in list'), 'valley').message, /remove.*没有/);
  assert.match(explainFailure(fail('TypeError: can only concatenate str (not "int") to str'), 'valley').message, /f-string/);
});
