/** 从地图进入分类所，使用独立试玩存档和项目的真实 Python 执行器。 */
const assert = require('node:assert/strict');
const { execFileSync, spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_CORE_PATH || '../.test-artifacts/tools/node_modules/playwright-core');
const root = path.resolve(__dirname, '..');
const output = path.join(root, '.test-artifacts/classification');
const stations = ['unique_tags', 'arrival_log', 'checkout_log', 'shared_needs', 'gap_check', 'expedition_kit'];
const solutions = JSON.parse(execFileSync('python', ['-X', 'utf8', '-c',
  'import json; from container_solutions import SOLUTIONS; print(json.dumps(SOLUTIONS))',
], { cwd: root, encoding: 'utf8', windowsHide: true }));

function origin(server) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('营地服务启动超时')), 20000);
    server.once('error', reject);
    server.once('exit', code => { clearTimeout(timer); reject(Error('营地服务已退出，退出码 ' + code)); });
    server.stdout.on('data', chunk => {
      const match = chunk.toString().match(/http:\/\/127\.0\.0\.1:\d+/);
      if (match) { clearTimeout(timer); resolve(match[0]); }
    });
  });
}

const waitFor = (page, phase) => page.locator('.classification-focus[data-phase=' + phase + ']').waitFor();
const capture = (page, name) => page.screenshot({ path: path.join(output, name + '.png') });

async function aim(page, target, offset = 0) {
  const source = await page.locator('.cf-supply img').boundingBox();
  const photo = await page.locator('.cf-photo').boundingBox();
  const box = await target.boundingBox();
  await page.mouse.move(source.x + source.width / 2, source.y + source.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + offset * photo.height, { steps: 8 });
}

async function verifyDrop(page, id, targets) {
  const correct = targets.first();
  await aim(page, correct, .079);
  assert.equal(await correct.evaluate(node => node.classList.contains('scene-over')), true, '拖到物件下半部应命中');
  assert.equal(await correct.getByText('松手放入').isVisible(), true);
  assert.equal(await page.locator('.scene-object-ghost').isVisible(), false, '吸附后拖影不应遮住目标名称');
  assert.equal(await correct.locator('.cf-preview').isVisible(), true);
  if (id === 'unique_tags' || id === 'arrival_log') await capture(page, id + '-drop');
  await page.mouse.move(4, 4);
  assert.equal(await correct.getByText('松手放入').isVisible(), false);
  await page.mouse.up();
  assert.equal(await page.locator('.cf-supply').getAttribute('aria-pressed'), 'false');
  await aim(page, targets.last());
  assert.equal(await targets.last().getByText('位置不对').isVisible(), true);
  if (id === 'arrival_log') await capture(page, 'arrival_log-wrong');
  assert.equal(await correct.getByText('松手放入').isVisible(), false);
  await page.mouse.up();
  await page.locator('.cf-status.cf-error').waitFor();
  assert.equal(await page.locator('#code-input').isVisible(), false);
  assert.equal(await page.locator('.scene-object-ghost').count(), 0);
}

async function prepare(page, id) {
  await waitFor(page, 'prepare');
  const supply = page.locator('.cf-supply');
  const targets = page.locator('.cf-target');
  const name = await targets.first().getAttribute('aria-label');
  await verifyDrop(page, id, targets);
  if (id === 'shared_needs') {
    await supply.press('Enter');
    await page.keyboard.press('Enter');
  } else if (id === 'checkout_log') {
    await supply.click();
    await targets.first().click();
  } else {
    await aim(page, targets.first(), .079);
    await page.mouse.up();
  }
  await waitFor(page, 'code');
  assert.equal(await page.locator('.cf-confirm').innerText(), '已放入' + name);
  if (id === 'arrival_log') await capture(page, 'arrival_log-placed');
  assert.equal(await page.locator('#code-input').evaluate(node => document.activeElement === node), true);
  assert.equal(await page.locator('.cf-detail').isVisible(), false);
}

async function verifyInspection(page) {
  const trigger = page.getByRole('button', { name: '查看输出和逐组检查' });
  const stage = page.locator('.cf-stage');
  const editor = page.locator('#code-input');
  const before = await stage.boundingBox();
  const codeBefore = await editor.boundingBox();
  await trigger.click();
  assert.deepEqual(await stage.boundingBox(), before, '展开不应撑高工位');
  assert.deepEqual(await editor.boundingBox(), codeBefore, '展开不应挤走代码');
  const results = page.locator('.cf-inspection');
  assert.equal(await results.isVisible(), true);
  assert.equal(await results.locator('.cf-checks details').count(), 3);
  const current = results.locator('.cf-checks details[open]');
  assert.match(await current.innerText(), /重复到货/);
  assert.match(await current.innerText(), /预期输出/);
  assert.match(await current.innerText(), /实际输出/);
  await capture(page, 'inspection');
  await results.getByText('空标签筐', { exact: true }).click();
  assert.match(await current.innerText(), /set\(\)/);
  const output = results.locator('#run-output');
  assert.equal(await output.isVisible(), true);
  assert.match(await output.innerText(), /绳子/);
  await results.getByText('本次运行的原始输出').click();
  assert.equal(await output.isVisible(), false);
  assert.deepEqual(await stage.boundingBox(), before, '切组和折叠原始输出不应改变工位尺寸');
  assert.equal(await page.locator('.cf-inputs select').inputValue(), '0');
  await page.keyboard.press('Escape');
  assert.equal(await results.isVisible(), false);
  assert.equal(await trigger.evaluate(el => document.activeElement === el), true);
  assert.equal(await page.locator('.cf-inputs').isVisible(), true);
}

async function verifyTags(page) {
  await capture(page, 'code');
  await page.locator('#hint-button').click();
  await page.locator('#hints').waitFor();
  await page.locator('#code-input').fill('tags = labels\nprint(tags)\nprint(len(tags))\nprint(wanted in tags)');
  await page.locator('#run-code').click();
  await page.locator('#run-code:enabled').waitFor();
  await waitFor(page, 'code');
  await page.locator('#run-message').waitFor();
  assert.equal(await page.locator('.cf-tag').count(), 3);
  await verifyInspection(page);
  await page.locator('.cf-inputs select').selectOption('2');
  await page.locator('.cf-empty').waitFor();
  await page.locator('#code-input').fill(solutions.unique_tags);
  await page.locator('#run-code').click();
  await waitFor(page, 'review');
  assert.match(await page.locator('.cf-results').innerText(), /set\(\)/);
  await page.getByRole('button', { name: '回到代码' }).click();
  await page.locator('.cf-inputs select').selectOption('0');
  await page.locator('.cf-tag').nth(2).waitFor();
  assert.equal(await page.locator('#code-input').inputValue(), solutions.unique_tags);
  assert.equal(await page.locator('#activation button').isVisible(), false);
}

async function play(page) {
  const tags = page.locator('[data-facility=unique_tags]');
  await tags.click();
  for (const id of stations) {
    await page.locator('.classification-focus[data-lesson=' + id + ']').waitFor();
    await prepare(page, id);
    if (id === 'unique_tags') await verifyTags(page);
    else await page.locator('#code-input').fill(solutions[id]);
    await page.locator('#run-code').click();
    await waitFor(page, 'review');
    assert.equal(await page.locator('.cf-checks .success').count(), 3);
    if (id === 'unique_tags') {
      assert.equal(await page.locator('.cf-tag').count(), 2);
      await page.reload();
      await tags.click();
      await waitFor(page, 'review');
    }
    await page.locator('.cf-background').evaluate(image => image.decode());
    await capture(page, id);
    await page.locator('#activation button').click();
    await waitFor(page, 'complete');
    await page.locator('.cf-controls > .button').click();
  }
  await page.locator('#game.panel-closed').waitFor();
  assert.equal(await page.locator('[data-container-light].lit').count(), stations.length);
  await tags.click();
  await waitFor(page, 'complete');
  await page.locator('#previous-chapter').click();
  await page.locator('#map-stage[data-chapter=route_records]').waitFor();
  assert.equal(await page.locator('.classification-focus').count(), 0);
  assert.equal(await page.locator('#programming #code-input').count(), 1);
}

async function main() {
  fs.mkdirSync(output, { recursive: true });
  const temp = fs.mkdtempSync(path.join(output, 'save-'));
  const server = spawn('python', ['-X', 'utf8', '-u', 'start.py', '--no-browser', '--port', '0', '--data-dir', temp],
    { cwd: root, windowsHide: true, stdio: ['ignore', 'pipe', 'inherit'] });
  let browser;
  try {
    const address = await origin(server);
    browser = await chromium.launch({ channel: 'chrome', headless: true });
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
    await page.goto(address + '/?test=classification');
    await play(page);
    assert.deepEqual(errors, []);
    console.log('第13章六工位准备、执行、试用、恢复和切章均已通过。');
  } finally {
    await browser?.close();
    server.kill();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
