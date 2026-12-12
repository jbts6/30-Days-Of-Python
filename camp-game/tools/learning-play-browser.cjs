/** 使用独立临时存档与真实 Docker，覆盖九课完整学习链路。 */
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_CORE_PATH || '../.test-artifacts/tools/node_modules/playwright-core');
const root = path.resolve(__dirname, '..');
const output = path.join(root, '.test-artifacts/learning-play');
fs.mkdirSync(output, { recursive: true });

async function start() {
  const data = fs.mkdtempSync(path.join(output, 'browser-save-'));
  const script = [
    'import json,sys', 'from pathlib import Path', 'from camp.store import SaveStore',
    'from camp.catalog import LESSONS', 'from camp.progress import initial_save',
    'from camp.chapters import chapter_of', 'from camp.learning_play_content import PILOTS',
    'from check_lessons import SOLUTIONS',
    's=initial_save()', 's["selected"]="irrigation"', 's["completed"]=list(LESSONS)',
    'SaveStore(Path(sys.argv[1])/"save.sqlite3").mutate(lambda _:s)',
    'payload={}',
    'for target, pilot in PILOTS.items():',
    '    chapter=chapter_of(target)',
    '    solution=SOLUTIONS.get(target) or chapter.entries[target]["solution"]',
    '    payload[target]={"solution":solution,"pilot":pilot}',
    'Path(sys.argv[2]).write_text(json.dumps(payload,ensure_ascii=False),encoding="utf-8")',
  ].join('\n');
  const seed = cp.spawnSync('python', ['-X', 'utf8', '-c', script, data, path.join(output, 'cases.json')],
    { cwd: root, encoding: 'utf8', windowsHide: true });
  assert.equal(seed.status, 0, seed.stderr);
  const server = cp.spawn('python', ['-X', 'utf8', '-u', 'start.py', '--no-browser', '--port', '0', '--data-dir', data],
    { cwd: root, windowsHide: true });
  const logs = [];
  server.stderr.on('data', chunk => logs.push(chunk.toString()));
  const origin = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('服务启动超时：' + logs.join('').slice(-1500))), 20000);
    server.stdout.on('data', chunk => {
      const match = chunk.toString().match(/http:\/\/127\.0\.0\.1:\d+/);
      if (match) { clearTimeout(timer); resolve(match[0]); }
    });
    server.once('error', reject);
  });
  return { server, origin, logs };
}

async function api(page, pathname, body) {
  return page.evaluate(async ({ pathname, body }) => {
    const { request } = await import('/api.js');
    return request(pathname, body === undefined ? 'GET' : 'POST', body);
  }, { pathname, body });
}

async function waitSaved(page) {
  await page.waitForFunction(() => document.querySelector('#learning-play')?.getAttribute('aria-busy') === 'false');
}

async function control(page, name) {
  await page.locator(`[data-learning-control="${name}"]`).click();
  await waitSaved(page);
}

async function openTask(page, id) {
  await api(page, '/api/actions', { type: 'select', target: id });
  await page.reload();
  await page.locator('#game[aria-busy="false"]').waitFor();
  const hotspot = page.locator(`[data-facility="${id}"]`);
  await hotspot.focus();
  await page.keyboard.press('Enter');
  await page.locator('#learning-play:visible').waitFor();
  await waitSaved(page);
  await page.locator('[data-learning-control="open"]').click();
}

async function answer(page, step, choice, reason) {
  const section = page.locator(`[data-learning-step="${step}"]`);
  if (!await section.getAttribute('open').then(x => x !== null)) await section.locator('summary').click();
  await page.locator(`[data-learning-control="${step}-choice-${choice}"]`).check();
  await page.locator(`[data-learning-control="${step}-reason-${reason}"]`).check();
  await control(page, step + '-submit');
}

async function experiment(page, id) {
  const select = (name, value) => page.locator(`[data-learning-control="${name}"]`).selectOption(value);
  if (id === 'irrigation') {
    await control(page, 'lab-submit');
    assert.match(await page.locator('.learning-lab-feedback').textContent(), /多浇水/);
    await select('lab-operator', '<'); await control(page, 'lab-submit');
    assert.match(await page.locator('.learning-scene').textContent(), /关闭/);
  } else if (id === 'gates') {
    for (let i = 0; i < 3; i++) await control(page, 'lab-submit');
    assert.equal(await page.locator('.learning-route .visited').count(), 3);
    await select('lab-stop', '5');
    for (let i = 0; i < 4; i++) await control(page, 'lab-submit');
    assert.equal(await page.locator('.learning-route .visited').count(), 4);
  } else if (id === 'parts_cost') {
    await control(page, 'lab-submit');
    assert.match(await page.locator('.learning-scene').textContent(), /None.*TypeError/);
    await select('lab-mode', 'return'); await control(page, 'lab-submit');
    assert.match(await page.locator('.learning-scene').textContent(), /下一工序 \+ 17/);
  } else if (id === 'list_copy_alias') {
    await control(page, 'lab-inner');
    assert.match(await page.locator('.learning-scene').textContent(), /\[\[1,2,3\]\]/);
    await control(page, 'lab-outer');
    assert.match(await page.locator('.learning-scene').textContent(), /\[\[1,2\],\[3\]\]/);
  } else if (id === 'repair_lookup_errors') {
    await control(page, 'lab-inspect'); await control(page, 'lab-submit');
    assert.match(await page.locator('.learning-scene').textContent(), /IndexError/);
    await select('lab-lookup', '1'); await control(page, 'lab-submit');
    await select('lab-source', 'dict'); await control(page, 'lab-submit');
    assert.match(await page.locator('.learning-scene').textContent(), /KeyError/);
    await select('lab-lookup', '灯'); await control(page, 'lab-submit');
    assert.match(await page.locator('.learning-scene').textContent(), /取值结果4/);
  } else if (['trail_cut', 'first_marker', 'halve_window'].includes(id)) {
    const trace = page.locator('.learning-scene[data-kind="trace"]');
    await control(page, 'lab-variant-0');
    const initial = await trace.innerText();
    await control(page, 'lab-variant-1');
    assert.notEqual(await trace.innerText(), initial, id + ' 两次实验必须得到不同记录');
  } else {
    assert.equal(id, 'file_modes_and_delete');
    for (const [mode, expected] of [['a', /旧记录\n新记录/], ['w', /新记录/], ['x', /FileExistsError/]]) {
      await select('lab-mode', mode); await control(page, 'lab-submit');
      assert.match(await page.locator('.learning-scene').textContent(), expected);
    }
  }
}

async function realRun(page, id, solution) {
  if (typeof solution === 'string' && solution.startsWith('{"version":')) solution = JSON.parse(solution);
  const code = typeof solution === 'string' ? solution : solution.files['main.py'];
  await page.locator('[data-learning-control="code"]').click();
  await page.locator('#code-input').fill(code);
  await page.locator('#run-code').click();
  for (let attempt = 0; attempt < 180; attempt++) {
    const data = await api(page, '/api/bootstrap');
    if (data.save.ready[id] && data.save.learning?.[id]?.run) {
      await page.locator('[data-learning-control="open"]').click();
      await page.locator('[data-learning-control="transfer-choice-0"]').waitFor();
      return;
    }
    await page.waitForTimeout(500);
  }
  throw Error(`${id} 的真实代码未通过：${await page.locator('#run-message').textContent()}`);
}

async function recoveryAndKeyboard(page) {
  await page.locator('[data-learning-control="lab-mode"]').selectOption('w');
  await page.route('**/api/actions', route => route.fulfill({ status: 503, contentType: 'application/json',
    body: JSON.stringify({ ok: false, error: { message: '模拟连接中断，请重试。' } }) }), { times: 1 });
  await control(page, 'lab-submit');
  assert.match(await page.locator('#learning-play-workbench > .learning-error').textContent(), /选择已保留/);
  assert.equal(await page.locator('[data-learning-control="lab-mode"]').inputValue(), 'w');
  await page.locator('[data-learning-control="lab-submit"]').focus();
  await page.keyboard.press('Enter'); await waitSaved(page);
  assert.equal(await page.evaluate(() => document.activeElement.dataset.learningControl), 'lab-submit');
  assert.match(await page.locator('.learning-file').last().textContent(), /新记录/);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#learning-play-dialog').evaluate(node => node.open), false);
  assert.equal(await page.evaluate(() => document.activeElement.dataset.learningControl), 'open');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#learning-play-dialog').evaluate(node => node.open), true);
}

async function checkLesson(page, id, { pilot, solution }, report) {
  await openTask(page, id);
  assert.equal(await page.locator('.learning-stage').textContent(), '待体验');
  await page.locator('[data-learning-step="transfer"] summary').click();
  assert.match(await page.locator('[data-learning-step="transfer"]').textContent(), /先运行/);
  await answer(page, 'prediction', (pilot.prediction.answer + 1) % pilot.prediction.options.length, pilot.prediction.reason);
  await answer(page, 'prediction', pilot.prediction.answer, pilot.prediction.reason);
  let data = await api(page, '/api/bootstrap');
  assert.equal(data.save.learning[id].prediction.first.correct, false);
  await experiment(page, id);
  await realRun(page, id, solution);
  await answer(page, 'transfer', pilot.transfer.answer, pilot.transfer.reason);
  assert.equal(await page.locator('.learning-stage').textContent(), '独立应用');
  await page.locator('[data-learning-step="review"] summary').click();
  assert.match(await page.locator('[data-learning-step="review"]').textContent(), /复习将在/);
  await page.reload();
  await page.locator('#game[aria-busy="false"]').waitFor();
  await page.locator(`[data-facility="${id}"]`).focus(); await page.keyboard.press('Enter');
  await page.locator('#learning-play:visible').waitFor();
  assert.equal(await page.locator('.learning-stage').textContent(), '独立应用');
  await page.locator('[data-learning-control="open"]').click();
  await page.screenshot({ path: path.join(output, id + '.png') });
  data = await api(page, '/api/bootstrap');
  report.lessons.push({ id, realCode: !!data.save.ready[id], firstPreserved: !data.save.learning[id].prediction.first.correct,
    transfer: data.save.learning[id].transfer.first.correct, checks: data.save.ready[id].checks.length });
  console.log(id + '：实验、真实代码、迁移、刷新通过');
}

async function main() {
  const { server, origin, logs } = await start();
  let browser;
  const report = { lessons: [], viewports: [], errors: [] };
  try {
    browser = await chromium.launch({ channel: 'chrome', headless: true });
    const page = await browser.newPage({ viewport: { width: 1920, height: 960 }, reducedMotion: 'reduce' });
    page.on('pageerror', error => report.errors.push(error.message));
    await page.goto(origin);
    await page.locator('#game[aria-busy="false"]').waitFor();
    const cases = JSON.parse(fs.readFileSync(path.join(output, 'cases.json'), 'utf8'));
    for (const [id, lesson] of Object.entries(cases)) {
      if (!process.argv[2] || id === process.argv[2]) await checkLesson(page, id, lesson, report);
    }
    for (const [width, height] of [[2560, 1440], [960, 900]]) {
      await page.setViewportSize({ width, height });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      assert.equal(overflow, false, `${width} 横向溢出`);
      await page.screenshot({ path: path.join(output, `viewport-${width}.png`) });
      report.viewports.push({ width, height, overflow });
    }
    if (!await page.locator('[data-learning-control="lab-mode"]').count()) {
      await openTask(page, 'file_modes_and_delete');
    }
    await recoveryAndKeyboard(page);
    report.recoveryAndKeyboard = 'PASS';
    assert.deepEqual(report.errors, []);
    report.status = 'PASS';
  } catch (error) {
    report.status = 'FAIL'; report.failure = error.stack;
    if (browser) await browser.contexts()[0]?.pages()[0]?.screenshot({ path: path.join(output, 'failure.png') });
    throw error;
  } finally {
    fs.writeFileSync(path.join(output, `browser-report${process.argv[2] ? '-' + process.argv[2] : ''}.json`), JSON.stringify(report, null, 2));
    fs.writeFileSync(path.join(output, 'server.log'), logs.join(''));
    await browser?.close(); server.kill();
  }
}

main().catch(error => { console.error(error.stack); process.exitCode = 1; });
