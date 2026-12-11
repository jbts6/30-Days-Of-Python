const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { readSprites, resolveArt, artUrl, imageInfo } = require('../shared-art-manifest.cjs');

/** 用四条并发读取链验证全部物件图的 HTTP 响应。 */
module.exports = async function checkAssets(page, origin, root, output) {
  const directory = path.join(root, 'web/chapters/continuation/objects');
  const sprites = readSprites(root);
  const specs = fs.readdirSync(directory).filter(name => name.endsWith('.json'))
    .flatMap(name => JSON.parse(fs.readFileSync(path.join(directory, name))))
    .flatMap(chapter => chapter.lessons);
  assert.equal(specs.length, 159);
  const urls = [...new Set(specs.flatMap(spec => ['source', 'target']
    .map(role => artUrl(resolveArt(spec, role, sprites)))))];
  let next = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      const response = await page.request.get(origin + url);
      assert.equal(response.status(), 200, url);
      const type = 'image/' + path.extname(url).slice(1);
      assert.equal(response.headers()['content-type'], type, url);
      assert.equal(imageInfo(await response.body(), url).type, type, url);
      await response.dispose();
    }
  }));
  fs.writeFileSync(path.join(output, 'browser-assets.json'), JSON.stringify({
    status: 'PASS', pictures: urls.length, concurrency: 4,
    checks: ['HTTP 200', '图片 MIME', 'PNG / 无损 WebP 文件头'],
  }, null, 2));
  console.log('静态资源：' + urls.length + '张物件图集的HTTP返回通过。');
};
