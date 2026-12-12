import test from 'node:test';
import assert from 'node:assert/strict';

const modulePath = new URL('../web/chapters/classification-view-data.js', import.meta.url);
const load = () => import(modulePath);

test('六个分类所工位各有不同的近景和准备动作', async () => {
  const { workstations, canPlaceSupply } = await load();
  assert.deepEqual(Object.keys(workstations), ['unique_tags', 'arrival_log', 'checkout_log', 'shared_needs', 'gap_check', 'expedition_kit']);
  assert.equal(new Set(Object.values(workstations).map(spec => spec.scene)).size, 6);
  for (const spec of Object.values(workstations)) {
    assert.ok(spec.goal && spec.supply && spec.bench && spec.other);
    assert.equal(canPlaceSupply(spec, spec.bench), true);
    assert.equal(canPlaceSupply(spec, spec.other), false);
  }
});

test('现场只以已核对的输出报告结果，不用预期值伪造成功', async () => {
  const { tagResult } = await load();
  assert.equal(tagResult(undefined), null);
  assert.equal(tagResult({ passed: false, actual: "['绳子','灯','绳子']\n3\nTrue" }), null);
  assert.deepEqual(tagResult({ passed: true, actual: "{'灯', '绳子'}\n2\nTrue", expected: '不要使用预期值' }), ['灯', '绳子']);
  assert.deepEqual(tagResult({ passed: true, actual: 'set()\n0\nFalse' }), []);
});

test('到货和出库物件跟随现场条件，空筐也能用登记签开始', async () => {
  const { supplyFor } = await load();
  assert.deepEqual(supplyFor('checkout_log', { sent: '绳子' }), { name: '待发的绳子', sprite: 'rope' });
  assert.deepEqual(supplyFor('arrival_log', { single: '灯' }), { name: '新到的灯', sprite: 'lamp' });
  assert.deepEqual(supplyFor('checkout_log', { sent: '水壶' }), { name: '水壶出库签', sprite: 'tag' });
  assert.deepEqual(supplyFor('unique_tags', { labels: [] }), { name: '空筐登记签', sprite: 'tag' });
  assert.equal(supplyFor('expedition_kit', { available: [] }).sprite, 'tag');
});

test('仅当前草稿的整组验证通过才能试用，不能把单组通过当作完成', async () => {
  const { verifiedCheck } = await load();
  const current = { passed: true, actual: "{'灯'}" };
  const proof = { checks: [current, { passed: true }], state_revision: 2 };
  assert.equal(verifiedCheck(proof, 2), current);
  assert.equal(verifiedCheck(proof, 3), undefined);
  assert.equal(verifiedCheck(undefined, 2), undefined);
  assert.equal(verifiedCheck({ ...proof, checks: [current, { passed: false }] }, 2), undefined);
  assert.equal(verifiedCheck({ ...proof, checks: [] }, 2), undefined);
});

test('合单桌陈列共同需求，配货台陈列缺口，空集与无法识别的结果分开处理', async () => {
  const { tagResult, workstations } = await load();
  const actual = "{'绳子', '灯', '毯子'}\n{'灯'}";
  assert.deepEqual(tagResult({ passed: true, actual }, workstations.shared_needs.displayLine), ['灯']);
  const kit = "False\nFalse\nFalse\n{'干粮'}";
  assert.deepEqual(tagResult({ passed: true, actual: kit }, workstations.expedition_kit.displayLine), ['干粮']);
  assert.equal(tagResult({ passed: true, actual: '{}' }), null);
  assert.equal(tagResult({ passed: true, actual: 'True' }, 3), null);
});
