/** 真实游戏入口的工位检查。课程遍历只检查版面与控件，不把预置进度当作答题通过。 */
const assert = require('node:assert/strict');
const { execFileSync, spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_CORE_PATH || '../.test-artifacts/tools/node_modules/playwright-core');
const root = path.resolve(__dirname, '..');
const output = path.join(root, '.test-artifacts/focus');
const catalog = JSON.parse(execFileSync('python', ['-X', 'utf8', '-c',
  'import json; from camp.catalog import public_catalog; print(json.dumps(public_catalog()))',
], { cwd: root, encoding: 'utf8', windowsHide: true, maxBuffer: 32 * 1024 ** 2 }));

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

function preparedSave(temp) {
  const code = [
    'from pathlib import Path', 'import sys', 'from camp.store import SaveStore',
    'from camp.catalog import LESSONS, material_map', 'from camp.progress import initial_save',
    's = initial_save()', 's["selected"] = "robot"', 's["completed"] = list(LESSONS)',
    's["inspected"] = list(LESSONS) + ["toolbox"]',
    's["installed"] = [t + ":" + i for i, t in material_map().items() if t in LESSONS]',
    'SaveStore(Path(sys.argv[1]) / "save.sqlite3").mutate(lambda _: s)',
  ];
  execFileSync('python', ['-X', 'utf8', '-c', code.join('\n'), temp], { cwd: root, windowsHide: true });
}

async function checkDesk(page, lesson) {
  const id = lesson.id;
  const task = page.locator('.camp-focus[data-lesson="' + id + '"]');
  await page.locator('.journal-entry[data-lesson="' + id + '"]').click();
  if (lesson.scene_object && !lesson.learning_play) await page.locator('.scene-start-program').click();
  await task.locator('.cf-controls .text-button').click();
  await task.locator('#code-input').waitFor();
  const info = await task.evaluate(async el => {
    const find = sel => el.querySelector(sel);
    const visible = sel => !!find(sel)?.getClientRects().length;
    const image = find('.station-art');
    await image.decode();
    const photo = find('.station-photo').getBoundingClientRect();
    const bounds = image.getBoundingClientRect();
    const covered = bounds.top <= photo.top + 1 && bounds.bottom + 1 >= photo.bottom &&
      bounds.left <= photo.left + 1 && bounds.right + 1 >= photo.right;
    const left = find('.cf-station').getBoundingClientRect();
    const editor = find('#code-input').getBoundingClientRect();
    return {
      phase: el.dataset.phase, covered, correct: left.right <= editor.left && editor.width >= 340 && editor.height >= 144,
      overflow: el.scrollWidth - el.clientWidth, run: visible('#run-code'), title: find('h2').textContent,
      project: visible('#project-controls') && visible('#project-filebar'), learn: visible('#learning-play'),
      controls: visible('#experiment-controls'), single: document.querySelectorAll('#code-input').length,
      inputs: find('.cf-inputs').scrollWidth - find('.cf-inputs').clientWidth,
      action: find('#run-code').getBoundingClientRect().bottom,
    };
  });
  assert.equal(info.phase, 'code');
  assert.ok(info.covered, id + ' 近景未覆盖工位');
  assert.equal(info.correct && info.run && info.single === 1 && info.overflow <= 1, true, id + JSON.stringify(info));
  assert.ok(info.inputs <= 1 && info.action <= page.viewportSize().height, id + ' 输入或运行按钮超出可见区域');
  assert.equal(info.title, lesson.title);
  assert.equal(info.project, !!lesson.project);
  assert.equal(info.learn, !!lesson.learning_play);
  assert.equal(info.controls, lesson.chapter !== 'camp');
  if (['handover', 'irrigation', 'route', 'type_desk', 'complex_meter', 'list_copy_alias', 'capstone_manifest'].includes(id)) {
    await page.screenshot({ path: path.join(output, id + '.png') });
  }
  await task.locator('.cf-bar button').click();
  return { id, ...info };
}

async function sweep(page) {
  const results = [];
  const chapters = [...new Set(Object.values(catalog).map(l => l.chapter))];
  for (const chapter of chapters) {
    if (chapter === 'classification' || (process.argv[3] && chapter !== process.argv[3])) continue;
    if (await page.locator('#map-stage').getAttribute('data-chapter') !== chapter) {
      await page.locator('#chapter-index-button').click();
      await page.locator('.chapter-entry[data-chapter="' + chapter + '"]').click();
    }
    await page.locator('#map-stage[data-chapter="' + chapter + '"]').waitFor();
    for (const lesson of Object.values(catalog).filter(l => l.chapter === chapter)) {
      try { results.push(await checkDesk(page, lesson)); }
      catch (error) { throw Error(lesson.id + ' ' + error.message); }
    }
    console.log(chapter, results.length);
    fs.writeFileSync(path.join(output, process.argv[3] ? chapter + '.json' : 'layout.json'), JSON.stringify(results));
  }
  if (!process.argv[3]) assert.equal(results.length, Object.values(catalog).filter(l => l.chapter !== 'classification').length);
}

// 只解锁先修任务，当前任务的准备、运行和确认由浏览器完成。
function unlockTask(temp, lesson) {
  const code = [
    'from pathlib import Path', 'import sys', 'from camp.store import SaveStore',
    'from camp.preview import _chapter_save', 'from camp.chapters import CHAPTERS, prerequisites',
    's = _chapter_save(CHAPTERS[sys.argv[2]])', 's["selected"] = sys.argv[3]',
    'deps = prerequisites()', 'queue = list(deps.get(s["selected"], ()))',
    'while queue:', '    task = queue.pop()', '    if task not in s["completed"]:',
    '        s["completed"].append(task)', '        queue.extend(deps.get(task, ()))',
    'SaveStore(Path(sys.argv[1]) / "save.sqlite3").mutate(lambda _: s)',
  ];
  execFileSync('python', ['-X', 'utf8', '-c', code.join('\n'), temp, lesson.chapter, lesson.id], { cwd: root, windowsHide: true });
}

async function dragPart(page, source, target, expected, cancel = false) {
  const from = await source.boundingBox(), to = await target.boundingBox();
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(to.x + to.width / 2, to.y + to.height * .91, { steps: 10 });
  assert.equal(await target.getAttribute('data-drop'), expected);
  if (cancel) await page.keyboard.press('Escape');
  await page.mouse.up();
  assert.equal(await page.locator('.scene-object-ghost').count(), 0);
  assert.equal(await page.locator('[data-drop]').count(), 0);
}

async function cancelTouch(page, source, target) {
  const client = await page.context().newCDPSession(page);
  const send = (type, touchPoints) => client.send('Input.dispatchTouchEvent', { type, touchPoints });
  const center = box => [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }];
  try {
    await send('touchStart', center(await source.boundingBox()));
    await send('touchMove', center(await target.boundingBox()));
    await page.locator('[data-drop=accept]').waitFor();
    await send('touchCancel', []);
    await page.locator('.scene-object-ghost').waitFor({ state: 'detached' });
    assert.equal(await page.locator('[data-drop]').count(), 0);
  } finally { await client.detach(); }
}

async function earlyTask(page, lesson) {
  const packing = lesson.chapter === 'supply';
  if (packing) await page.locator('#preparation button').first().click();
  const source = page.locator(packing ? '.pack-good' : '.fit-part').first();
  const targets = page.locator(packing ? '.pack-box' : '.fit-slot');
  await source.waitFor();
  if (lesson.id === 'handover') {
    await page.screenshot({ path: path.join(output, 'handover-1024.png') });
    const photo = await page.locator('.station-photo').boundingBox();
    const scene = await page.locator('.station-art').boundingBox();
    assert.ok(scene.y + scene.height >= photo.y + photo.height - 1, '装箱区下方露出底色');
  }
  if (lesson.id === 'robot') await cancelTouch(page, source, targets.first());
  if (lesson.id === 'lamp') await dragPart(page, source, targets.nth(1), 'reject');
  await dragPart(page, source, targets.first(), 'accept', true);
  await source.waitFor();
  await dragPart(page, source, targets.first(), 'accept');
  if (packing) await page.locator('.pack-feedback').filter({ hasText: '已放入' }).waitFor();
  if (lesson.id === 'lamp') {
    await page.locator('.fit-installed').first().waitFor();
    await dragPart(page, source, targets.nth(1), 'accept');
  }
  await page.locator('#code-input').waitFor();
}

async function prepareProject(page, lesson) {
  for (const [index, item] of lesson.scene_object.items.entries()) {
    await page.locator('[data-scene-item="' + index + '"]').click();
    await page.locator('[data-object-station="' + lesson.id + '"] [data-scene-slot="' + item.slot + '"]').click();
    await page.waitForFunction(i => document.querySelector('[data-scene-item="' + i + '"]')?.disabled, index);
  }
  await page.locator('.scene-start-program').click();
}

async function verifyRun(page, lesson) {
  const input = page.locator('#code-input');
  if (lesson.id === 'robot') {
    assert.equal(await input.inputValue(), '', '新玩家应从空白代码框开始');
    assert.match(await page.locator('#robot-run-note').textContent(), /print/);
    await page.locator('#hint-button').click();
    await page.locator('#hints .hint').waitFor();
    assert.equal(await input.inputValue(), '', '点击提示只展开讲解，不填入代码');
    assert.match(await page.locator('#hints .hint').first().textContent(), /print/);
    await page.screenshot({ path: path.join(output, 'robot-first-step.png') });
  }
  if (lesson.id === 'type_desk') await input.fill('print(value)\nprint(items)');
  await page.locator('#run-code').click();
  if (lesson.id === 'robot') await page.locator('#run-message').filter({ hasText: '先写下第一句问候，再运行。' }).waitFor();
  const details = page.locator('.cf-detail');
  await details.click({ timeout: 35000 });
  await page.locator('.cf-inspection:visible').waitFor();
  await page.screenshot({ path: path.join(output, lesson.id + '-checks.png') });
  await page.keyboard.press('Escape');
  if (lesson.project) {
    const solution = JSON.parse(execFileSync('python', ['-X', 'utf8', '-c',
      'from camp.chapters import chapter_of; import json, sys; k=sys.argv[1]; print(json.dumps(chapter_of(k).entries[k]["solution"]))', lesson.id],
    { cwd: root, windowsHide: true, encoding: 'utf8' }));
    for (const [name, source] of Object.entries(solution.files)) {
      await page.locator('.project-file-tab[data-path="' + name + '"]').click();
      await input.fill(source);
    }
  } else await input.fill(lesson.id === 'robot' ? 'print("早上好，小灯")' : '# 观察变量类型\nprint(type(value))\nprint(type(items))');
  await page.locator('#run-code').click();
  await page.locator('.camp-focus[data-phase=review]').waitFor({ timeout: 35000 });
  if (lesson.id === 'matplotlib_relation_line') {
    const image = page.locator('.station-preview .project-artifact img').first();
    await image.evaluate(img => img.decode());
    const chart = await image.boundingBox();
    const area = await page.locator('.station-preview').boundingBox();
    assert.ok(chart.y + chart.height <= area.y + area.height + 1, '完整显示第一张图');
    assert.match(await page.locator('.station-readout').innerText(), /line\.png/);
  }
  await page.screenshot({ path: path.join(output, lesson.id + '-review.png') });
  await page.locator('#activation button').click();
  await page.locator('.camp-focus[data-phase=complete]').waitFor();
  await page.locator('.cf-controls .text-button').click();
  await input.waitFor();
}

async function verifyStationOutput(page) {
  const target = page.locator('.cf-expected pre');
  const input = page.locator('#code-input');
  const choices = page.getByRole('combobox', { name: '切换现场条件' });
  const details = page.locator('.cf-detail');
  const expected = '山顶站：北坡石阶';
  await input.waitFor();
  assert.equal(await input.inputValue(), '');
  assert.equal(await target.isVisible(), true, '首次运行前应显示预期输出');
  assert.equal(await target.textContent(), expected);
  assert.equal(await details.isVisible(), false);
  await page.screenshot({ path: path.join(output, 'station-before-run.png') });
  await page.setViewportSize({ width: 1366, height: 768 });
  const box = await page.locator('.cf-expected').boundingBox();
  const editor = await page.locator('#project-code-panel').boundingBox();
  assert.ok(box.y >= 0 && box.y + box.height <= editor.y && Math.abs(box.x - editor.x) <= 1,
    '预期输出应紧靠代码框上方并与它左对齐');
  const run = await page.locator('#run-code').boundingBox();
  assert.ok(run.y + run.height <= 768, '预期输出和运行按钮应同时出现在首屏');

  const seed = 'import json\nwith open(record_path, encoding="utf-8") as record:\n' +
    '    data = json.load(record)\nprint(data["station"])';
  await input.fill(seed);
  await page.locator('#run-code').click();
  await details.click({ timeout: 35000 });
  const checks = page.locator('.cf-inspection');
  const raw = checks.locator('#run-output');
  assert.equal((await raw.textContent()).trim(), '山顶站');
  const saved = page.waitForResponse(r => r.url().endsWith('/api/drafts/station_record') && r.ok());
  const comparison = checks.locator('.cf-checks details[open] .cf-compare pre').first();
  const colon = await selectOutput(comparison, 3, 4);
  assert.equal(colon, '：');
  await input.fill(seed.replace('])', '] + "' + colon + '")'));
  await saved;
  await page.locator('#save-status').filter({ hasText: '已自动保存' }).waitFor({ state: 'attached' });
  assert.equal(await checks.isVisible(), true, '编辑和自动保存后应保留已展开的对照');
  assert.equal(await target.isVisible(), true, '左侧展开逐组对照时仍能查看代码框上方的预期输出');
  assert.match(await checks.innerText(), /上次运行/);
  assert.equal((await raw.textContent()).trim(), '山顶站');
  assert.equal(await selectOutput(comparison, 4, 8), '北坡石阶');
  assert.match(await page.locator('#run-message').innerText(), /代码已修改.*山顶站：北坡石阶/);
  await page.keyboard.press('Escape');
  await input.fill(seed + '\n');
  assert.equal(await target.textContent(), expected);
  await page.screenshot({ path: path.join(output, 'station-after-edit.png') });
  await choices.selectOption('1');
  await target.filter({ hasText: '水渠站：石桥东侧' }).waitFor();
  assert.equal(await details.isVisible(), false, '换卡片应清除旧的实际输出');
  await input.fill(seed.replace('])', '] + "：" + data["route"])'));
  await page.locator('#run-code').click();
  await page.locator('.camp-focus[data-phase=review]').waitFor({ timeout: 35000 });
  assert.equal((await page.locator('.station-readout').textContent()).trim(), '水渠站：石桥东侧');
  await page.getByRole('button', { name: '回到代码' }).click();
  await input.fill(seed);
  assert.equal(await page.locator('#activation button').isVisible(), false);
  assert.equal(await page.getByRole('button', { name: '回到试用' }).isVisible(), false);
  assert.equal(await target.textContent(), '水渠站：石桥东侧');
  await page.locator('.cf-bar button').click();
  assert.equal(await target.count(), 0, '关闭工位时应从共用编辑器移除预期输出');
  await page.locator('.journal-entry[data-lesson="station_record"]').click();
  await input.waitFor();
  assert.equal(await target.textContent(), '水渠站：石桥东侧');
}

async function selectOutput(node, start, end) {
  return node.evaluate((el, [from, to]) => {
    const selection = window.getSelection();
    selection.setBaseAndExtent(el.firstChild, from, el.firstChild, to);
    return selection.toString();
  }, [start, end]);
}

async function verifyDatePractice(page) {
  const input = page.locator('#code-input');
  const reset = page.getByRole('button', { name: '清空代码' });
  await input.waitFor();
  assert.equal(await input.inputValue(), '');
  assert.equal(await page.locator('.cf-expected pre').textContent(), '6');
  await page.locator('#lesson-syntax summary').click();
  const notes = page.locator('#syntax-notes');
  const reference = await notes.innerText();
  for (const term of ['YYYY-MM-DD', 'year', 'month', 'day', 'timedelta', '.days']) {
    assert.ok(reference.includes(term), term);
  }
  assert.doesNotMatch(reference, /print\(|first_seen|last_seen|later - earlier/);
  await notes.scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(output, 'date-reference.png') });
  await input.fill('# 先理解输入');
  page.once('dialog', dialog => dialog.dismiss());
  await reset.click();
  assert.equal(await input.inputValue(), '# 先理解输入');
  page.once('dialog', dialog => dialog.accept());
  await reset.click();
  assert.equal(await input.inputValue(), '');
  await input.fill('from datetime import date\na = date.fromisoformat(first_seen)\n' +
    'b = date.fromisoformat(last_seen)\nprint((b - a).days)');
  assert.equal(await notes.isVisible(), true);
  await page.locator('#run-code').click();
  await page.locator('.camp-focus[data-phase=review]').waitFor({ timeout: 35000 });
}

async function checkFlow(page, lesson) {
  const { id } = lesson;
  await page.locator('.journal-entry[data-lesson="' + id + '"]').click();
  if (id === 'blueprint' || id === 'signal_status') return require('./code-reuse.cjs')(page, output, id);
  if (lesson.project) await prepareProject(page, lesson);
  else if (['type_desk', 'station_record', 'date_trail'].includes(id)) await page.locator('#preparation button').first().click();
  else await earlyTask(page, lesson);
  if (id === 'station_record') await verifyStationOutput(page);
  if (id === 'date_trail') await verifyDatePractice(page);
  if (lesson.project || id === 'robot' || id === 'type_desk') await verifyRun(page, lesson);
  if (id === 'robot') {
    await page.getByRole('button', { name: '查看完成记录' }).click();
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.locator('#activation button').click();
    const robot = page.locator('#walking-robot');
    assert.equal(await robot.evaluate(node => node.classList.contains('walking')), false, '切换工位不应等待隐藏的行走动画');
    await page.locator('.camp-focus[data-lesson=lamp]').waitFor();
    await page.locator('.cf-bar button').click();
    const lamp = await page.evaluate(async () => (await import('/chapters/maps.js')).maps.camp.points.lamp);
    assert.deepEqual(await robot.evaluate(node => ({ x: +node.dataset.x, y: +node.dataset.y })), lamp);
    await page.locator('.journal-entry[data-lesson=robot]').click();
    await page.locator('#walking-robot.walking').waitFor();
  }
  if (id === 'type_desk') {
    await page.locator('#chapter-index-button').click();
    await page.locator('.chapter-entry[data-chapter=camp]').click();
    await page.locator('#map-stage[data-chapter=camp]').waitFor();
    assert.equal(await page.locator('.camp-focus').count(), 0);
    assert.equal(await page.locator('#code-input').count(), 1);
  }
  console.log(id, '流程通过');
}

async function main(lesson) {
  fs.mkdirSync(output, { recursive: true });
  const temp = fs.mkdtempSync(path.join(output, 'save-'));
  if (lesson) unlockTask(temp, lesson);
  else preparedSave(temp);
  const server = spawn('python', ['-X', 'utf8', '-u', 'start.py', '--no-browser', '--port', '0', '--data-dir', temp],
    { cwd: root, windowsHide: true, stdio: ['ignore', 'pipe', 'inherit'] });
  let browser;
  try {
    const address = await origin(server);
    browser = await chromium.launch({ channel: 'chrome', headless: true });
    const viewport = lesson?.id === 'handover' ? { width: 1024, height: 720 } : { width: 1920, height: 1080 };
    const page = await browser.newPage({ viewport, hasTouch: lesson?.id === 'robot', reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    const rejectedEmptyRun = response.url().endsWith('/api/runs') && response.status() >= 400 && response.status() < 500;
    if (response.status() >= 400 && !rejectedEmptyRun) errors.push(response.url());
  });
    page.setDefaultTimeout(8000);
    await page.goto(address);
    await page.locator('#game[aria-busy=false]').waitFor();
    try {
      if (lesson) await checkFlow(page, lesson);
      else await sweep(page);
    }
    catch (error) {
      await page.screenshot({ path: path.join(output, 'failure.png') });
      console.error(errors);
      throw error;
    }
    assert.deepEqual(errors, [], errors.join("\n"));
    if (!lesson) console.log('工位布局与控件检查通过。');
  } finally {
    await browser?.close();
    server.kill();
  }
}

async function run() {
  if (process.argv[2] !== 'flow') return main();
  const ids = ['robot', 'lamp', 'radio', 'water', 'packing', 'handover', 'blueprint', 'signal_status', 'station_record', 'date_trail', 'type_desk', 'local_module_imports', 'matplotlib_relation_line'];
  for (const id of process.argv[3] ? process.argv.slice(3) : ids) {
    assert.ok(ids.includes(id), '未定义专项流程 ' + id);
    await main(catalog[id]);
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
