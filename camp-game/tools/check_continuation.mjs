/** 验证共享环境、家具布局、课程覆盖与实际地面寻路。 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import sharedArt from './shared-art-manifest.cjs';
import { installCurriculum } from '../web/chapters/curriculum-registry.js';
import { maps } from '../web/chapters/maps.js';
import { chapters } from '../web/chapters/registry.js';
import { findPath, setNavigation, groundTarget } from '../web/navigation.js';

const root = new URL('../', import.meta.url);
const read = file => JSON.parse(readFileSync(new URL(file, root), 'utf8'));
const catalog = JSON.parse(execFileSync('python', ['-X', 'utf8', '-c',
  'import json; from camp.catalog import public_catalog; print(json.dumps(public_catalog(), ensure_ascii=False))'],
{ cwd: root, encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 }));
installCurriculum(catalog);
assert.equal(Object.keys(catalog).length, 255);
assert.equal(Object.keys(chapters).length, 75);
const shared = read('web/assets/shared/scenes.json');
const recipes = read('art/shared-scenes/chapters.json').chapters;
assert.equal(recipes.length, 50);
assert.equal(shared.backgrounds.length, 10);
assert.equal(Object.keys(shared.sprites).length, 12);
const files = new Set([...shared.backgrounds, ...shared.previews, ...Object.values(shared.sprites).map(s => s.url)]);
const previews = new Set(shared.previews);
for (const file of files) {
  const body = readFileSync(new URL('web' + file, root));
  sharedArt.imageInfo(body, file);
}
for (const asset of shared.provenance) {
  const body = readFileSync(new URL('web' + asset.url, root));
  assert.deepEqual(sharedArt.imageInfo(body, asset.url).size, asset.size);
  assert.ok(asset.size[0] >= 1200 && asset.size[0] * 3 === asset.size[1] * 4);
  assert.equal(body.length, asset.bytes);
  assert.equal(createHash('sha256').update(body).digest('hex'), asset.sha256);
}
let lessons = 0;
const recipesById = new Map(recipes.map(recipe => [recipe.id, recipe]));
const backgroundsByFamily = new Map(shared.provenance.map(asset => [asset.id, asset.url]));
for (const recipe of recipes) {
  const map = maps[recipe.id];
  const room = recipe.sameSceneAs ? recipesById.get(recipe.sameSceneAs) : recipe;
  const expectedArt = room.art || backgroundsByFamily.get(room.family);
  assert.equal(map.art, expectedArt);
  for (const asset of [...map.furniture.map(placement => placement.object), ...(map.landmarks || []).map(item => item.art)]) {
    assert.ok(previews.has(asset.url), asset.url);
    assert.ok(Math.max(...asset.sourceSize) <= 144, asset.id);
  }
  if (recipe.sameSceneAs) {
    assert.deepEqual(shared.maps[recipe.id], shared.maps[room.id]);
    assert.equal(map.place, maps[room.id].place);
  }
  const roomLessons = recipes.filter(entry => (entry.sameSceneAs || entry.id) === room.id)
    .flatMap(entry => chapters[entry.id].ids);
  assert.equal(map.furniture.length, roomLessons.length);
  assert.deepEqual(new Set(map.furniture.map(item => item.lesson)), new Set(roomLessons));
  setNavigation(map.points, map.nodes, map.edges, map.floor);
  for (const id of chapters[recipe.id].ids) {
    const { x, y } = map.anchors[id];
    assert.ok(x > 0 && y > 0 && x < 1200 && y < 900, id);
    assert.deepEqual(groundTarget(map.points[id]), map.points[id], id);
    assert.deepEqual(findPath(map.start, map.points[id]).at(-1), map.points[id], id);
    lessons++;
  }
}
assert.equal(lessons, 159);
console.log('通过75章255课覆盖、10共享环境、12家具及159个设施的寻路校验。');
