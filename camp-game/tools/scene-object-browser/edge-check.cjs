const assert = require('node:assert/strict');
const path = require('node:path');

async function checkViewports({ page, chapter, spec, openTask, reset, target, output }) {
  for (const [width, height] of [[1920, 960], [1920, 1080], [2560, 1440]]) {
    await page.setViewportSize({ width, height });
    await openTask(page, chapter, spec);
    await reset();
    const box = await page.locator('.scene-object-dock').boundingBox();
    assert.ok(box.y >= 0 && box.y + box.height <= height, `操作台不完整 ${width}×${height}`);
    const position = await target.boundingBox();
    const instructions = await page.locator('.scene-focus .cf-desk').boundingBox();
    assert.ok(position.y >= 0 && position.x + position.width <= instructions.x, '承接器应位于说明左侧');
    await page.screenshot({ path: path.join(output, `viewport-${width}-${height}.png`) });
  }
}

async function checkSaveFailures({ page, origin, chapter, spec, openTask, reset, state, source, target, drag }) {
  await page.setViewportSize({ width: 1920, height: 960 });
  await openTask(page, chapter, spec);
  await reset();
  const before = await state();
  const from = await source.boundingBox();
  await page.mouse.move(from.x + 30, from.y + 30);
  await page.mouse.down();
  await page.mouse.move(from.x + 60, from.y + 40);
  assert.equal(await page.locator('.scene-object-ghost').count(), 1);
  await page.keyboard.press('Escape');
  await page.mouse.up();
  assert.equal(await page.locator('.scene-object-ghost').count(), 0);
  assert.equal(await page.locator('.scene-object-dock').count(), 1);
  assert.deepEqual((await state()).installed, before.installed);
  await page.route('**/api/actions', route => route.fulfill({ status: 503,
    contentType: 'application/json', body: JSON.stringify({ error: { message: '验收用保存失败' } }) }));
  await drag(page, source, target);
  await page.waitForFunction(() => document.querySelector('#scene-object-feedback')?.textContent.includes('尚未保存'));
  assert.equal(await source.isEnabled(), true);
  assert.equal(await page.locator('.scene-start-program').isDisabled(), true);
  assert.deepEqual((await state()).installed, before.installed);
  await page.unroute('**/api/actions');
  let releaseSave;
  const saveGate = new Promise(resolve => { releaseSave = resolve; });
  await page.route('**/api/actions', async route => { await saveGate; await route.continue(); });
  await drag(page, source, target);
  await page.waitForFunction(() => document.querySelector('.scene-object-dock')?.getAttribute('aria-busy') === 'true');
  await page.locator('.scene-object-close').focus();
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.scene-object-dock').count(), 0);
  const savedResponse = page.waitForResponse(response => response.url().endsWith('/api/actions')
    && response.request().method() === 'POST');
  releaseSave();
  await (await savedResponse).finished();
  await page.unroute('**/api/actions');
  await openTask(page, chapter, spec);
  await page.waitForFunction(() => document.querySelector('.scene-replay')?.disabled === false);
  await reset();
}

async function checkKeyboardAndPreview({ page, origin, chapter, spec, openTask, state, source, target, drag }) {
  await source.focus();
  await page.keyboard.press('Enter');
  assert.equal(await target.evaluate(node => node === document.activeElement), true);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.querySelector('.scene-start-program')?.disabled === false);
  const saved = await state();
  await page.reload();
  await page.locator('#game[aria-busy="false"]').waitFor();
  await openTask(page, chapter, spec);
  assert.equal(await page.locator('.scene-start-program').isEnabled(), true);
  assert.deepEqual((await state()).installed, saved.installed);
  await page.locator('.scene-start-program').click();
  await page.locator('.camp-focus').waitFor();
  if (await page.locator('[data-phase=complete]').count()) await page.locator('.cf-controls .text-button').click();
  await page.locator('#code-input').waitFor();
  const regularBeforePreview = await state();

  await page.route('**' + spec.sourceArt, route => route.abort());
  await page.goto(origin + '/?test=batch_work');
  await page.locator('#game[aria-busy="false"]').waitFor();
  await page.locator(`[data-facility="${spec.lesson}"]`).focus();
  await page.keyboard.press('Enter');
  await page.locator('.scene-image-retry').waitFor();
  await page.unroute('**' + spec.sourceArt);
  await page.locator('.scene-image-retry').click();
  await source.waitFor();
  await drag(page, source, target);
  await page.waitForFunction(() => document.querySelector('.scene-start-program')?.disabled === false);
  assert.deepEqual(await state(), regularBeforePreview, '试玩不得写入正式存档');
  await page.locator('.scene-object-close').focus();
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.scene-object-dock').count(), 0);
}


module.exports = async function edgeCheck(page, origin, chapter, openTask, drag, output) {
  const spec = chapter.lessons[0];
  const source = page.locator('[data-scene-item="0"]');
  const target = page.locator(`[data-object-station="${spec.lesson}"] [data-scene-slot="0"]`);
  const state = async () => (await (await page.request.get(origin + '/api/bootstrap')).json()).data.save;
  const ready = () => page.waitForFunction(() => document.querySelector('.scene-object-dock')?.getAttribute('aria-busy') !== 'true');
  const reset = async () => {
    if (await page.locator('.scene-replay').isEnabled()) await page.locator('.scene-replay').click();
    await ready();
    await source.waitFor({ state: 'visible' });
    await page.waitForFunction(() => document.querySelector('[data-scene-item="0"]')?.disabled === false);
  };
  const context = { page, origin, chapter, spec, openTask, reset, state, source, target, drag, output };
  await checkViewports(context);
  await checkSaveFailures(context);
  await checkKeyboardAndPreview(context);
  require('node:fs').writeFileSync(path.join(output, 'browser-edge.json'), JSON.stringify({ status: 'PASS', viewports: ['1920x960', '1920x1080', '2560x1440'], states: ['拖动取消', '保存失败重试', '保存中关闭', '键盘放置', '刷新恢复', '编程入口', '图片重试', '试玩隔离', 'Escape收起'] }, null, 2));
  console.log('边界：三视口、取消、保存失败、键盘、刷新、编程入口、图片重试、试玩隔离通过。');
};
