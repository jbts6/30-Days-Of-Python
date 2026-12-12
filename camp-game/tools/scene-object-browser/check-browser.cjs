const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_CORE_PATH || '../../.test-artifacts/tools/node_modules/playwright-core');
const root = path.resolve(__dirname, '../..');
const { readSprites, resolveArt, artUrl } = require('../shared-art-manifest.cjs');
const sprites = readSprites(root);
const output = path.join(root, '.test-artifacts/continuation-objects');
fs.mkdirSync(output, { recursive: true });
const first = Number(process.argv[2] || 26);
const only = process.argv[3] || '';
let publicCatalog = {};
const chapterSpecs = JSON.parse(fs.readFileSync(path.join(root, `web/chapters/continuation/objects/${first}-${first + 9}.json`)));
for (const chapter of chapterSpecs) for (const spec of chapter.lessons) {
  spec.sourceArt = artUrl(resolveArt(spec, 'source', sprites));
  spec.targetArt = artUrl(resolveArt(spec, 'target', sprites));
}

async function start() {
  const data = fs.mkdtempSync(path.join(output, 'ui-save-'));
  const seed = cp.spawnSync('python', ['-X', 'utf8', '-c', [
    'import sys', 'from pathlib import Path', 'from camp.store import SaveStore',
    'from camp.catalog import LESSONS', 'from camp.progress import initial_save',
    's=initial_save()', 's["selected"]="convert_readings"', 's["completed"]=list(LESSONS)',
    'SaveStore(Path(sys.argv[1])/"save.sqlite3").mutate(lambda _:s)',
  ].join('\n'), data], { cwd: root, encoding: 'utf8', windowsHide: true });
  assert.equal(seed.status, 0, seed.stderr);
  const server = cp.spawn('python', ['-X', 'utf8', '-u', 'start.py', '--no-browser', '--port', '0', '--data-dir', data], { cwd: root, windowsHide: true });
  const origin = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('服务启动超时')), 20000);
    server.stdout.on('data', data => {
      const url = data.toString().match(/http:\/\/127\.0\.0\.1:\d+/);
      if (url) { clearTimeout(timer); resolve(url[0]); }
    });
    server.once('error', reject);
  });
  return { server, origin };
}

async function drag(page, from, to, wrong = false) {
  const source = await from.boundingBox();
  const target = to && await to.boundingBox();
  await page.mouse.move(source.x + source.width / 2, source.y + 35);
  await page.mouse.down();
  await page.mouse.move(source.x + source.width / 2 + 12, source.y + 25, { steps: 3 });
  assert.equal(await page.locator('.scene-object-ghost').count(), 1);
  await page.mouse.move(wrong ? 15 : target.x + target.width / 2, wrong ? 15 : target.y + target.height / 2, { steps: 8 });
  if (!wrong) {
    assert.equal(await to.getAttribute('data-drop'), 'accept');
    assert.equal(await to.locator('.drop-prompt').innerText(), '松手放入');
  }
  await page.mouse.up();
  assert.equal(await page.locator('.scene-object-ghost').count(), 0);
}

async function openTask(page, chapter, spec) {
  const close = page.locator('.camp-focus .cf-bar button');
  if (await close.isVisible()) await close.click();
  if (await page.locator('.scene-object-close').count()) await page.locator('.scene-object-close').click();
  if (await page.locator('#map-stage').getAttribute('data-chapter') !== chapter.id) {
    await page.locator('#chapter-index-button').click();
    await page.locator(`[data-chapter="${chapter.id}"].chapter-entry`).click();
    await page.locator(`#map-stage[data-chapter="${chapter.id}"]`).waitFor();
  }
  await page.locator('#map-overview').click();
  const hotspot = page.locator(`[data-facility="${spec.lesson}"]`);
  await hotspot.focus();
  await page.keyboard.press('Enter');
  if (publicCatalog[spec.lesson]?.learning_play) {
    await page.locator('.camp-focus[data-lesson="' + spec.lesson + '"]').waitFor();
    return 'learning-play';
  }
  try {
    await page.locator('.scene-object-dock').waitFor({ timeout: 8000 });
  } catch (error) {
    const state = await page.evaluate(lesson => ({
      chapter: document.querySelector('#map-stage')?.getAttribute('data-chapter'),
      title: document.querySelector('#task-title')?.textContent,
      dock: !!document.querySelector('.scene-object-dock'),
      hotspot: document.querySelector(`[data-facility="${lesson}"]`)?.outerHTML.slice(0, 700),
      active: document.activeElement instanceof HTMLElement ? document.activeElement.outerHTML.slice(0, 400) : null,
      stations: [...document.querySelectorAll('.scene-station')].slice(0, 3).map(node => node.outerHTML.slice(0, 400)),
    }), spec.lesson);
    throw new Error(String(error) + ' state=' + JSON.stringify(state));
  }
  await page.locator(spec.mode === 'dial' ? '.scene-knob' : '.scene-piece').first().waitFor({ timeout: 10000 });
  return 'scene-object';
}

async function calibrate(page, spec) {
  const sprite = sprites[spec.sourceSprite];
  if (sprite?.anchor) {
    const centers = await page.locator('.scene-knob-picture').evaluate((picture, anchor) => {
      const style = picture.getAttribute('style');
      picture.style.transition = 'none';
      const bounds = picture.viewBox.baseVal;
      const pivot = new DOMPoint(bounds.width * anchor[0], bounds.height * anchor[1]);
      const points = [0, 90, 180, 270, 360].map(angle => {
        picture.style.transform = `rotate(${angle}deg)`;
        const point = pivot.matrixTransform(picture.getScreenCTM());
        return { x: point.x, y: point.y };
      });
      if (style === null) picture.removeAttribute('style');
      else picture.setAttribute('style', style);
      return points;
    }, sprite.anchor);
    assert.ok(centers.every(p => Math.hypot(p.x - centers[0].x, p.y - centers[0].y) < 0.25),
      spec.lesson + ' 旋转轴点发生偏移');
  }
  await page.locator('.scene-confirm-dial').click();
  assert.match(await page.locator('#scene-object-feedback').textContent(), /还未对齐/);
  const knob = await page.locator('.scene-knob').boundingBox();
  const initial = Number(await page.locator('#scene-dial-range').inputValue());
  await page.mouse.move(knob.x + knob.width / 2, knob.y + knob.height / 2);
  await page.mouse.down();
  await page.mouse.move(knob.x + knob.width / 2 + (spec.dial.goal - initial) * 5, knob.y + knob.height / 2, { steps: 8 });
  await page.mouse.up();
  assert.equal(Number(await page.locator('#scene-dial-range').inputValue()), spec.dial.goal);
  await page.locator('#scene-dial-range').focus();
  await page.keyboard.press(spec.dial.goal === spec.dial.min ? 'ArrowRight' : 'ArrowLeft');
  await page.keyboard.press(spec.dial.goal === spec.dial.min ? 'ArrowLeft' : 'ArrowRight');
  await page.locator('.scene-confirm-dial').click();
}

async function placePieces(page, spec, station) {
  if (spec.lesson === 'convert_readings') {
    await drag(page, page.locator('[data-scene-item="0"]'), null, true);
    assert.match(await page.locator('#scene-object-feedback').textContent(), /放回/);
  }
  for (let i = 0; i < spec.items.length; i++) {
    const source = page.locator(`[data-scene-item="${i}"]`);
    const target = station.locator(`[data-scene-slot="${spec.items[i].slot}"]`);
    await drag(page, source, target);
    await page.waitForFunction(index => document.querySelector('.scene-object-dock')?.getAttribute('aria-busy') !== 'true'
      && document.querySelector(`[data-scene-item="${index}"]`)?.disabled === true, i);
  }
}

async function operate(page, spec) {
  const station = page.locator(`[data-object-station="${spec.lesson}"]`);
  assert.equal(await page.locator('.scene-focus .cf-station').count(), 1);
  const boxes = await station.locator('button').evaluateAll(nodes => nodes.map(n => {
    const r = n.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height, hit: n.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)) };
  }));
  assert.ok(boxes.every(b => b.hit && b.w >= 44 && b.h >= 44), `${spec.lesson} 目标被遮挡 ${JSON.stringify(boxes)}`);
  if (spec.mode === 'dial') await calibrate(page, spec);
  else await placePieces(page, spec, station);
  await page.waitForFunction(() => document.querySelector('.scene-start-program')?.disabled === false);
}

(async () => {
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), headless: true });
  const { server, origin } = await start();
  const page = await browser.newPage({ viewport: { width: 1920, height: 960 }, reducedMotion: 'reduce' });
  const errors = [], observations = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', response => {
    if (response.status() >= 400 && /\.js$|\.css$/.test(response.url())) errors.push(response.status() + ' ' + response.url());
  });
  try {
    await page.goto(origin);
    // 目录精简响应省略未打开章节的活动信息，独立读取完整公开目录。
    publicCatalog = (await (await page.request.get(origin + '/api/bootstrap')).json()).data.catalog;
    await page.locator('#game[aria-busy="false"]').waitFor();
    for (const chapter of chapterSpecs) {
      if (only && chapter.id !== only && !chapter.lessons.some(spec => spec.lesson === only)) continue;
      for (const spec of chapter.lessons) {
        if (only && chapter.id !== only && spec.lesson !== only) continue;
        assert.ok(fs.existsSync(path.join(root, 'web', spec.sourceArt)), spec.lesson + ' 缺少源物件图');
        const route = await openTask(page, chapter, spec);
        console.log('验证章节 ' + chapter.number + ' · ' + spec.lesson);
        if (route === 'learning-play') {
          observations.push({ chapter: chapter.number, lesson: spec.lesson, mode: route, status: 'PASS' });
          continue;
        }
        if (spec === chapter.lessons[0]) {
          await page.screenshot({ path: path.join(output, `ui-${chapter.number}-before.png`) });
        }
        await operate(page, spec);
        observations.push({ chapter: chapter.number, lesson: spec.lesson, mode: spec.mode, status: 'PASS' });
        if (spec === chapter.lessons[0]) await page.screenshot({ path: path.join(output, `ui-${chapter.number}-after.png`) });
      }
    }
    if (process.env.SCENE_EXTRA) await require('./edge-check.cjs')(page, origin, chapterSpecs[0], openTask, drag, output);
    if (process.env.SCENE_ASSETS) await require('./asset-check.cjs')(page, origin, root, output);
    assert.deepEqual(errors, []);
    fs.writeFileSync(path.join(output, `browser-${first}${only ? "-" + only : ""}.json`), JSON.stringify({ observations, errors }, null, 2));
    const sceneCount = observations.filter(item => item.mode !== 'learning-play').length;
    const pilotCount = observations.length - sceneCount;
    console.log(`浏览器：${sceneCount}项物件交互、${pilotCount}项学习活动入口通过。`);
  } catch (error) {
    await page.screenshot({ path: path.join(output, `browser-${first}-failure.png`) });
    console.error(error.stack, errors);
    process.exitCode = 1;
  } finally {
    await browser.close();
    server.kill();
  }
})();
