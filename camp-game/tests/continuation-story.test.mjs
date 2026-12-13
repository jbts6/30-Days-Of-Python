import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { installCurriculum } from '../web/chapters/curriculum-registry.js';
import { chapters, lessonOpen } from '../web/chapters/registry.js';
import { maps, homeward, chapterScenes, availableScenes } from '../web/chapters/maps.js';

const root = new URL('../', import.meta.url);
const catalog = JSON.parse(execFileSync('python', ['-c',
  'import json; from camp.catalog import public_catalog; print(json.dumps(public_catalog(), ensure_ascii=False))'],
{ cwd: root, encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 }));
const beforeCatalog = JSON.stringify(catalog);
const oldIds = Object.keys(chapters).filter(id => id !== 'batch_work');
const oldStory = JSON.stringify(oldIds.map(id => [maps[id], homeward[id], chapterScenes[id]]));
const groups = [...new Map(Object.values(catalog).filter(lesson => lesson.course_group)
  .map(lesson => [lesson.course_group.id, lesson.course_group])).values()]
  .filter(group => group.number >= 26 && group.number <= 75);
installCurriculum(catalog);

test('真实目录为 75 章提供独立的地图，近景前景也能从磁盘加载', () => {
  const scenes = Object.keys(chapters).map(id => maps[id]);
  assert.equal(scenes.length, 75);
  assert.equal(new Set(scenes.map(map => map.art)).size, scenes.length);
  for (const { art, foreground } of scenes) {
    assert.match(art, /[.]png$/);
    assert.ok(existsSync(new URL('web' + art, root)), art);
    if (foreground) assert.ok(existsSync(new URL('web' + foreground, root)), foreground);
  }
});

test('同地点换章沿用小灯的通行范围和路网，允许底图随时间变化', () => {
  const locations = new Map();
  for (const { place, nodes, edges, floor } of Object.values(maps)) {
    const navigation = { nodes, edges, floor };
    if (locations.has(place)) assert.deepEqual(navigation, locations.get(place), place);
    else locations.set(place, navigation);
  }
  assert.equal(maps.bubble_step.place, maps.bubble_sort.place);
  assert.equal(maps.text_layout.place, maps.text_search.place);
});

test('真实50章均有独立事件、完整任务动机和实际进度场景', () => {
  assert.equal(Object.keys(catalog).length, 255);
  assert.equal(groups.length + 1, 50);
  const ids = ['batch_work', ...groups.map(group => group.id)];
  assert.equal(new Set(ids.map(id => homeward[id].open)).size, 50);
  assert.equal(new Set(ids.map(id => homeward[id].after)).size, 50);
  for (const id of ids) {
    const chapter = chapters[id], scenes = chapterScenes[id];
    assert.deepEqual(Object.keys(homeward[id].motives).sort(), [...chapter.ids].sort(), id);
    assert.ok(scenes.length >= (chapter.ids.length > 1 ? 3 : 2), id);
    assert.equal(availableScenes(chapter, new Set()).length, 1, id);
    for (const scene of scenes) {
      assert.ok(chapter.ids.includes(scene.anchor), id + ':' + scene.anchor);
      assert.ok(maps[id].anchors[scene.anchor]);
      assert.ok(scene.lines.length >= 2, id);
      assert.ok(scene.requires.every(task => task === '章末' || catalog[task]), id);
    }
    const allLocal = new Set(chapter.ids);
    assert.ok(availableScenes(chapter, allLocal).some(scene => scene.requires.includes('章末')), id);
    if (chapter.ids.length > 1) {
      const mid = scenes.find(scene => scene.requires.length && !scene.requires.includes('章末'));
      assert.ok(mid, id);
      assert.ok(!availableScenes(chapter, new Set()).includes(mid));
      assert.ok(availableScenes(chapter, new Set(mid.requires)).includes(mid));
    }
  }
});

test('提前访问续篇不泄露原信结局，原25章和学习图保持不变', () => {
  assert.equal(JSON.stringify(catalog), beforeCatalog);
  assert.equal(JSON.stringify(oldIds.map(id => [maps[id], homeward[id], chapterScenes[id]])), oldStory);
  const forbidden = /封里写的|不是送信地址|是它的名字|回来的时候不用送东西|钟房回了两下|已经听到/;
  for (const chapter of Object.values(chapters).filter(c => /第(2[6-9]|[3-7][0-9])章/.test(c.number))) {
    const ordinary = chapterScenes[chapter.id].filter(scene => !scene.finale);
    assert.ok(!forbidden.test(JSON.stringify([homeward[chapter.id], ordinary])), chapter.id);
    for (const id of chapter.ids) {
      assert.equal(lessonOpen({ completed: catalog[id].prerequisites }, catalog, id), true);
    }
  }
});

test('75章服务交接与全255课收束分开，部分目录不能生成完整结尾', () => {
  const chapter = chapters.complete_capstone;
  const local = new Set(chapter.ids);
  assert.ok(!availableScenes(chapter, local).some(scene => scene.finale));
  assert.match(homeward.complete_capstone.after, /交接已完成|交接已经完成/);
  const all = new Set(Object.keys(catalog));
  const finale = availableScenes(chapter, all).find(scene => scene.finale);
  assert.ok(finale);
  assert.ok(Object.keys(catalog).every(id => finale.requires.includes(id)));
  all.delete('robot');
  assert.ok(!availableScenes(chapter, all).some(scene => scene.finale));
  const partial = Object.fromEntries(chapter.ids.map(id => [id, catalog[id]]));
  installCurriculum(partial);
  assert.ok(!availableScenes(chapter, new Set(Object.keys(catalog))).some(scene => scene.finale));
  installCurriculum(catalog);
});

test('美术简报对应全部章节和工位，画面资源可逐项安装', () => {
  const briefs = JSON.parse(readFileSync(new URL('../art/ccwu/continuation/briefs.json', import.meta.url)));
  assert.equal(briefs.length, 50);
  for (const [index, brief] of briefs.entries()) {
    assert.equal(brief.number, index + 26);
    assert.equal(brief.props.length, chapters[brief.id].ids.length, brief.id);
    assert.equal(brief.title, chapters[brief.id].title);
    assert.equal(brief.place, maps[brief.id].place);
  }
});
