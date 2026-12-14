const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_CORE_PATH || '../.test-artifacts/tools/node_modules/playwright-core');

const origin = 'http://127.0.0.1:' + Number(process.argv[2] || 8765);
const loaded = '#reference-dialog[open][aria-busy="false"]';

async function checkLesson(page) {
  await page.goto(origin + '/?test=forest');
  await page.waitForSelector('#game[aria-busy="false"]');
  await page.locator('#journal-list [data-lesson="blueprint"]').click();
  const inspect = page.getByRole('button', { name: '走近看看' });
  const open = page.locator('#reference-button:visible');
  await inspect.or(open).first().waitFor();
  if (await inspect.isVisible()) await inspect.click();
  await open.click();
  await page.waitForSelector(loaded);
  const article = page.locator('#reference-content');
  assert.equal(await article.locator('h2').first().textContent(), '类和对象');
  assert.match(await article.locator('pre code').first().textContent(), /<class 'int'>/);
  await article.getByRole('link', { name: '类和对象', exact: true }).click();
  assert.ok(await article.evaluate(node => node.scrollTop > 0 && node.contains(document.activeElement)));
  assert.equal(new URL(page.url()).hash, '');
  await page.keyboard.press('Escape');
  await open.and(page.locator(':focus')).waitFor();
  await open.click();
  await page.waitForSelector(loaded);
  assert.equal(await article.evaluate(node => node.scrollTop), 0);
  const dialog = page.locator('#reference-dialog');
  await article.locator('h1').first().click();
  await dialog.click({ position: { x: 10, y: 100 } });
  assert.ok(await dialog.isVisible(), '点击教材正文或内边距应保持打开');
  const bounds = await dialog.boundingBox();
  await page.mouse.click(bounds.x / 2, bounds.y + bounds.height / 2);
  assert.ok(await dialog.isHidden(), '点击教材外的遮罩应关闭弹窗');
  await open.and(page.locator(':focus')).waitFor();
}

async function checkGuide(page) {
  await page.goto(origin + '/?test=camp');
  await page.waitForSelector('#game[aria-busy="false"]');
  const guide = page.locator('#local-guide-button');
  const article = page.locator('#reference-content');
  await guide.click();
  await page.waitForSelector(loaded);
  const loop = article.locator('pre code').filter({ hasText: 'for number in range(3)' });
  assert.match(await loop.textContent(), /\n    print\(number\)/);
  assert.ok(await article.locator('p code').count());
  await page.route('**/api/guide/local-practice', route => route.fulfill({
    json: { ok: false, error: { message: '教材暂时不可用' } },
  }), { times: 1 });
  await page.evaluate(() => {
    document.querySelector('#close-reference').click();
    document.querySelector('#local-guide-button').click();
  });
  await page.locator('#reference-retry').waitFor();
  assert.equal(await article.textContent(), '');
  await page.route('**/api/guide/local-practice', route => route.fulfill({
    json: { ok: true, data: { title: '示例', text: [
      '> **引用**', '', '[链接](javascript:alert(1))', '', '<img src="https://example.invalid/test.png">',
      '', '<script>window.bad = true</script>', '', '~~~py', 'print("<script>")', '~~~',
    ].join('\n') } },
  }), { times: 1 });
  await page.locator('#reference-retry').click();
  await page.waitForSelector(loaded);
  assert.equal(await article.locator('blockquote strong').textContent(), '引用');
  assert.equal(await article.locator('script, img, a[href]').count(), 0);
  assert.equal(await article.locator('pre code').textContent(), 'print("<script>")\n');
  await page.locator('#close-reference').click();
  await page.route('**/api/guide/local-practice', route => route.fulfill({
    json: { ok: true, data: { title: '空教材', text: '  \n' } },
  }), { times: 1 });
  await guide.click();
  await page.waitForSelector(loaded);
  assert.equal(await page.locator('#reference-message').textContent(), '这份教材暂时没有内容。');
  assert.equal(await article.locator('pre').count(), 0);
}

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('requestfailed', request => {
      if (request.url().startsWith(origin + '/api/')) errors.push(request.url());
    });
    await checkLesson(page);
    await checkGuide(page);
    assert.deepEqual(errors, []);
    console.log('教材排版、目录定位、代码、遮罩关闭、焦点、重新打开、重试、空内容和内容过滤均通过。');
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
