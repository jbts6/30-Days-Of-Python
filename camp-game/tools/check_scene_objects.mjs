/** 检查逐章物件覆盖、动作约束及无损图集，可按章节独立验收。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharedArt from './shared-art-manifest.cjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const option = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i < 0 ? fallback : Number(process.argv[i + 1]);
};
const first = option('--first', 26), last = option('--last', 75);
const directory = path.join(root, 'web/chapters/continuation/objects');
const all = fs.readdirSync(directory).filter(name => name.endsWith('.json'))
  .flatMap(name => JSON.parse(fs.readFileSync(path.join(directory, name), 'utf8')));
assert.deepEqual(all.map(chapter => chapter.number).sort((a, b) => a - b),
  Array.from({ length: 50 }, (_, i) => i + 26));
assert.equal(all.flatMap(chapter => chapter.lessons).length, 159);
const chapters = all.filter(chapter => chapter.number >= first && chapter.number <= last);
const modes = {}, lessons = new Set(), materials = new Set(), urls = new Set();
const sprites = sharedArt.readSprites(root);
let pictures = 0;

for (const chapter of chapters) {
  for (const spec of chapter.lessons) {
    assert.equal(spec.number, chapter.number);
    assert.equal(spec.chapter, chapter.id);
    assert.ok(!lessons.has(spec.lesson), '课程重复：' + spec.lesson);
    lessons.add(spec.lesson);
    assert.ok(['fit', 'sort', 'sequence', 'dial'].includes(spec.mode));
    modes[spec.mode] = (modes[spec.mode] || 0) + 1;
    for (const item of spec.items) {
      assert.ok(!materials.has(item.id), '安装记录重复：' + item.id);
      materials.add(item.id);
      assert.ok(Number.isInteger(item.slot) && spec.slots[item.slot]);
      assert.ok(item.label.trim());
    }
    if (spec.mode === 'dial') {
      assert.ok(spec.dial.min <= spec.dial.goal && spec.dial.goal <= spec.dial.max);
      assert.ok(Number.isInteger(spec.dial.goal));
    }
    for (const role of ['source', 'target']) {
      const art = sharedArt.resolveArt(spec, role, sprites);
      const url = sharedArt.artUrl(art);
      const bytes = fs.readFileSync(path.join(root, 'web', url));
      const { size, alpha } = sharedArt.imageInfo(bytes, url);
      assert.ok(alpha, '必须保留透明通道：' + url);
      if (typeof art !== 'string') {
        assert.equal(art.id, spec[role + 'Sprite']);
        assert.deepEqual(art.pageSize, size);
        const [x, y, width, height] = art.frame;
        assert.ok([x, y, width, height, ...art.offset, ...art.sourceSize].every(Number.isInteger));
        assert.ok(x >= 0 && y >= 0 && width > 0 && height > 0);
        assert.ok(x + width <= art.pageSize[0] && y + height <= art.pageSize[1]);
        assert.ok(art.offset.every(n => n >= 0));
        assert.ok(art.offset[0] + width <= art.sourceSize[0]);
        assert.ok(art.offset[1] + height <= art.sourceSize[1]);
      }
      urls.add(url);
      pictures++;
    }
  }
}
console.log(JSON.stringify({ chapters: chapters.length, lessons: lessons.size, pictures, pages: urls.size, modes, status: 'PASS' }));
