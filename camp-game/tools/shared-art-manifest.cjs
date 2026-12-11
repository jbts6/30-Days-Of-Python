/** 工具共用的共享素材解析；课程标识不参与图片去重。 */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

function readSprites(root) {
  const file = path.join(root, 'web/assets/shared/objects.json');
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).sprites : {};
}

function resolveArt(spec, role, sprites) {
  const id = spec[role + 'Sprite'];
  if (!id) return spec[role + 'Art'];
  if (!sprites[id]) throw Error('未知共享素材：' + id);
  return sprites[id];
}

function artUrl(art) {
  return typeof art === 'string' ? art : art.url;
}


/** 核对发布格式，并读取 PNG 或无损 WebP 的尺寸和透明标记。 */
function imageInfo(bytes, url) {
  if (url.endsWith('.png')) {
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', url);
    return { type: 'image/png', size: [bytes.readUInt32BE(16), bytes.readUInt32BE(20)], alpha: bytes[25] === 6 };
  }
  assert.ok(url.endsWith('.webp'), url);
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', url);
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', url);
  for (let offset = 12; offset + 8 <= bytes.length;) {
    const length = bytes.readUInt32LE(offset + 4);
    const start = offset + 8;
    assert.ok(start + length <= bytes.length, url);
    if (bytes.toString('ascii', offset, offset + 4) === 'VP8L') {
      assert.ok(length >= 5 && bytes[start] === 0x2f, url);
      const field = bytes.readUInt32LE(start + 1);
      const size = [(field & 0x3fff) + 1, ((field >>> 14) & 0x3fff) + 1];
      return { type: 'image/webp', size, alpha: Boolean(field & 0x10000000) };
    }
    offset = start + length + (length % 2);
  }
  assert.fail('缺少无损 WebP 图像数据：' + url);
}

module.exports = { readSprites, resolveArt, artUrl, imageInfo };
