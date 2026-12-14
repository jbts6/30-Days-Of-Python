const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

async function checkSyntax(page, code) {
  await page.getByRole('button', { name: '回到代码' }).click();
  await page.locator('#hint-button').click();
  await page.locator('#hints .hint').first().waitFor();
  const summary = page.locator('#lesson-syntax summary');
  await summary.click();
  const notes = page.locator('#syntax-notes');
  await notes.waitFor();
  await page.waitForFunction(() => {
    const notes = document.querySelector('#syntax-notes');
    const { left, bottom } = notes.getBoundingClientRect();
    return notes.contains(document.elementFromPoint(left + 5, bottom - 5));
  }, undefined, { timeout: 2000 });
  assert.match(await notes.innerText(), /str\(/);
  await summary.press('Enter');
  await notes.waitFor({ state: 'hidden' });
  assert.equal(await page.locator('#code-input').inputValue(), code);
  await page.getByRole('button', { name: '回到试用' }).click();
}

async function completeAndAdvance(page, code, next, checkReview) {
  await page.locator('#code-input').fill(code);
  await page.locator('#run-code').click();
  await page.locator('.camp-focus[data-phase=review]').waitFor({ timeout: 35000 });
  if (checkReview) await checkReview(page, code);
  await page.locator('#activation button').click();
  await page.locator('.camp-focus[data-phase=complete]').waitFor();
  await page.locator('#activation button').click();
  await page.locator('.camp-focus[data-lesson="' + next + '"]').waitFor();
  await page.getByRole('button', { name: '走近看看' }).click();
  await page.locator('#code-input').waitFor();
}

async function checkCopy(page, from, to, code, output) {
  const input = page.locator('#code-input');
  const reuse = page.getByRole('button', { name: '沿用上一关代码', exact: true });
  assert.equal(await input.inputValue(), '', '新关卡应允许从空白开始');
  assert.ok(await reuse.isVisible(), to + ' 应能手动沿用上一关代码');
  await page.locator('.editor-heading').screenshot({ path: path.join(output, to + '-reuse.png') });
  await input.fill('# 本关草稿');
  assert.ok(await reuse.isHidden(), '已有草稿时不允许覆盖');
  await input.fill('');
  const saved = page.waitForResponse(response => response.url().endsWith('/api/drafts/' + to)
    && response.request().postDataJSON().code === code && response.ok());
  await reuse.click();
  assert.equal(await input.inputValue(), code);
  assert.ok(await input.evaluate(node => node === document.activeElement));
  assert.ok(await reuse.isHidden());
  const { data: { save } } = await (await saved).json();
  assert.equal(save.drafts[from].code, code);
  assert.equal(save.drafts[to].code, code);
  assert.ok(!save.ready[to] && !save.completed.includes(to), '只复制代码，不带入通关结果');
  return save;
}

async function checkBattleReference(page, seed, output) {
  assert.match(seed, /class Bot:[\s\S]*def defend\(self\)[\s\S]*def strike\(self, god\)[\s\S]*class Guardian:/);
  assert.doesNotMatch(seed, /for action|print\(|def test/);
  const validator = page.locator('.station-validator pre').first();
  await validator.waitFor();
  assert.match(await validator.innerText(), /def test\(\):[\s\S]*for action in actions:[\s\S]*bot\.strike\(god\)[\s\S]*god\.barrier == 0 and bot\.guard >= 0/);
  assert.ok(await validator.evaluate(node => !node.isContentEditable));
  await page.screenshot({ path: path.join(output, 'forest-methods.png') });
  for (const viewport of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    assert.ok(await validator.evaluate(node => {
      node.scrollIntoView({ block: 'end' });
      const { left, bottom } = node.getBoundingClientRect();
      return node.scrollWidth <= node.clientWidth + 1 && node.contains(document.elementFromPoint(left + 6, bottom - 5));
    }), '验证代码最后一行应能滚动到可见位置');
  }
  await page.setViewportSize({ width: 1366, height: 768 });
  const reference = page.locator('.station-validator details').last();
  await reference.locator('summary').press('Enter');
  assert.equal(await reference.locator('pre').innerText(), seed);
  await reference.locator('summary').press('Enter');
  await page.locator('.cf-inputs').evaluate(node => { node.scrollTop = 0; });
}

async function checkBattle(page, solution, output) {
  const input = page.locator('#code-input');
  const seed = await input.inputValue();
  await checkBattleReference(page, seed, output);
  const run = page.locator('#run-code');
  await run.click();
  await page.locator('#run-message').filter({ hasText: 'Bot.__init__' }).waitFor();
  const draft = solution + '\nprint("通路打开")';
  await input.fill(draft);
  await run.click();
  await page.locator('#run-message').filter({ hasText: 'test()' }).waitFor();
  const reset = page.getByRole('button', { name: '恢复框架' });
  page.once('dialog', dialog => dialog.dismiss());
  await reset.click();
  assert.equal(await input.inputValue(), draft);
  page.once('dialog', dialog => dialog.accept());
  await reset.click();
  assert.equal(await input.inputValue(), seed);
  await input.fill(solution.replace('self.guard -= god.retaliation', 'self.guard = max(0, self.guard - god.retaliation)'));
  await run.click();
  await page.locator('#run-message').filter({ hasText: '再试一次' }).waitFor({ timeout: 35000 });
  await page.getByRole('combobox', { name: '切换现场条件' }).selectOption({ label: '护盾不足' });
  await page.locator('.cf-expected').filter({ hasText: '攻击 -1 0' }).waitFor();
  await input.fill(solution);
  await run.click();
  await page.locator('.camp-focus[data-phase=review]').waitFor({ timeout: 35000 });
  assert.match(await page.locator('.station-readout').innerText(), /攻击 -1 0\s+再试一次/);
  assert.match(await page.locator('.cf-count').textContent(), /3 \/ 3 组通过/);
  const next = page.getByRole('button', { name: '下一回合', exact: true });
  for (let turn = 0; turn < 3; turn++) await next.click();
  assert.match(await page.locator('#battle-replay p').innerText(), /护盾 -1 · 障碍 0/);
  assert.equal(await page.locator('#map-effects').evaluate(node => node.classList.contains('battle-open')), false);
  await page.locator('#activation button').click();
  await page.locator('.camp-focus[data-phase=complete]').waitFor();
}

module.exports = async function checkReuse(page, output, start) {
  const ids = start === 'signal_status'
    ? ['signal_status', 'signal_data', 'signal_retry', 'relay_messages']
    : ['blueprint', 'buddy_battery', 'field_charge', 'forest_battle'];
  const solutions = JSON.parse(execFileSync('python', ['-X', 'utf8', '-c',
    'import json, sys; from check_lessons import SOLUTIONS; print(json.dumps([SOLUTIONS[key] for key in sys.argv[1:]]))', ...ids,
  ], { cwd: path.resolve(__dirname, '..'), encoding: 'utf8', windowsHide: true }));
  const reuse = page.getByRole('button', { name: '沿用上一关代码', exact: true });
  await page.getByRole('button', { name: '走近看看' }).click();
  await page.locator('#code-input').waitFor();
  assert.ok(await reuse.isHidden());
  if (start === 'signal_status') {
    await page.setViewportSize({ width: 1366, height: 768 });
    for (let index = 1; index < ids.length; index++) {
      const code = '# 来自上一关  \n\n' + solutions[index - 1] + '\n';
      await completeAndAdvance(page, code, ids[index]);
      await checkCopy(page, ids[index - 1], ids[index], code, output);
    }
    console.log('第八章三次沿用均保留原文和独立草稿，首关不跨章复制。');
    return;
  }
  const first = '# 我自己的巡林伙伴  \n\n' + solutions[0] + '\n';
  await completeAndAdvance(page, first, 'buddy_battery');
  await checkCopy(page, 'blueprint', 'buddy_battery', first, output);
  await page.reload();
  await page.locator('#game[aria-busy=false]').waitFor();
  await page.locator('.journal-entry[data-lesson=buddy_battery]').click();
  await page.locator('#code-input').waitFor();
  assert.equal(await page.locator('#code-input').inputValue(), first);
  assert.ok(await reuse.isHidden());
  await page.setViewportSize({ width: 1366, height: 768 });
  await completeAndAdvance(page, solutions[1], 'field_charge', checkSyntax);
  const save = await checkCopy(page, 'buddy_battery', 'field_charge', solutions[1], output);
  assert.equal(save.drafts.blueprint.code, first, '改写第二关不能影响第一关');
  await completeAndAdvance(page, solutions[2], 'forest_battle');
  assert.ok(await reuse.isHidden(), '第四关不沿用 Scout');
  await checkBattle(page, solutions[3], output);
  console.log('第七章手动沿用、独立保存、双对象框架、系统回合验证和通关均通过。');
};
