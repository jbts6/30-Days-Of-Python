import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

test('关卡编号按章内顺序从 1 开始，不使用全局课号', async () => {
  const { lessonNumber } = await import('../web/chapters/registry.js');
  assert.equal(lessonNumber({ chapter: 'camp', id: 'robot' }), '1-1');
  assert.equal(lessonNumber({ chapter: 'signal', id: 'signal_retry' }), '8-3');
  assert.equal(lessonNumber({ chapter: 'signal', id: 'relay_messages' }), '8-4');
});

test('补课目录根据公开元数据接入且地图工位互不重叠', async () => {
  assert.ok(existsSync(new URL('../web/chapters/curriculum-registry.js', import.meta.url)), '缺少补课目录接入');
  const { installCurriculum } = await import('../web/chapters/curriculum-registry.js');
  const { chapters, chapterFor, lessonNumber } = await import('../web/chapters/registry.js');
  const { maps, homeward, availableScenes } = await import('../web/chapters/maps.js');
  const catalog = Object.fromEntries(Array.from({ length: 6 }, (_, index) => {
    const id = 'dynamic_' + index;
    return [id, { id, name: '工位' + index, goal: '处理输入' + index,
      number: String(101 + index), chapter: 'test_dynamic',
      course_group: { id: 'test_dynamic', title: '新的工坊', number: 27,
        map: 'workshop', description: '补齐工具' } }];
  }));
  installCurriculum(catalog);
  assert.equal(chapterFor('dynamic_5').id, 'test_dynamic');
  assert.equal(lessonNumber(catalog.dynamic_5), '27-6');
  assert.equal(chapters.test_dynamic.ids.length, 6);
  assert.equal(new Set(Object.values(maps.test_dynamic.points).map(p => p.x + ':' + p.y)).size, 6);
  assert.equal(Object.keys(homeward.test_dynamic.motives).length, 6);
  assert.deepEqual(availableScenes(chapters.test_dynamic, new Set()), []);
  installCurriculum(catalog);
  assert.equal(chapters.test_dynamic.ids.length, 6);
});
