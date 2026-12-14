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

module.exports = async function checkForestReuse(page, output) {
  const solutions = JSON.parse(execFileSync('python', ['-X', 'utf8', '-c',
    'import json; from check_lessons import SOLUTIONS; print(json.dumps([SOLUTIONS[key] for key in ("blueprint", "buddy_battery", "field_charge")]))',
  ], { cwd: path.resolve(__dirname, '..'), encoding: 'utf8', windowsHide: true }));
  const first = '# 我自己的巡林伙伴  \n\n' + solutions[0] + '\n';
  const reuse = page.getByRole('button', { name: '沿用上一关代码', exact: true });
  await page.getByRole('button', { name: '走近看看' }).click();
  await page.locator('#code-input').waitFor();
  assert.ok(await reuse.isHidden());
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
  console.log('第七章手动沿用、空白起步、草稿保护、独立保存和适用关卡均通过。');
};
