import test from 'node:test';
import assert from 'node:assert/strict';
import { ChapterIndex } from '../web/chapter-index.js';
import { chapters } from '../web/chapters/registry.js';

function search(query) {
  const rows = [
    { chapterNumber: '第6章', search: '第6章 雨水洇过的那一页 utf-8' },
    { chapterNumber: '第8章', search: '第8章 东岸请回答', lessonNumbers: '8-1 8-2 8-3 8-4' },
    { chapterNumber: '第18章', search: '第18章 range(8)', lessonNumbers: '18-1 18-2 18-3' },
    { chapterNumber: '第28章', search: '第28章 灯架上的铜扣' },
    { chapterNumber: '第75章', search: '第75章' },
  ].map(dataset => ({ dataset }));
  const group = { querySelectorAll: () => rows };
  const searchStatus = {};
  ChapterIndex.prototype.filter.call({
    search: { value: query }, list: { querySelectorAll: () => [group] }, searchStatus,
  });
  const result = rows.filter(row => !row.hidden).map(row => row.dataset.chapterNumber);
  assert.equal(group.hidden, result.length === 0);
  assert.equal(searchStatus.hidden, result.length > 0);
  return result;
}

test('固定章节与后续课程使用同样的阿拉伯数字章号', () => {
  for (const [i, chapter] of Object.values(chapters).entries()) {
    assert.equal(chapter.number, '第' + (i + 1) + '章', chapter.id);
  }
});

test('按关卡编号找所属章节，不把 8-1 匹配到第 18 章', () => {
  for (const query of ['8-4', '8-1', '８－４']) {
    assert.deepEqual(search(query), ['第8章'], query);
  }
  assert.deepEqual(search('8-5'), []);
});

test('按章号精确匹配，忽略其他章号、代码和知识点中的数字', () => {
  for (const query of ['8', '08', '８', '第8章', ' 第 ８ 章 ', '第八章', '八章']) {
    assert.deepEqual(search(query), ['第8章'], query);
  }
  assert.deepEqual(search('十八'), ['第18章']);
  assert.deepEqual(search('第28章'), ['第28章']);
  assert.deepEqual(search('第七十五章'), ['第75章']);
  assert.deepEqual(search('0'), []);
  assert.deepEqual(search('76'), []);
});

test('普通关键词仍可检索标题和含数字的课程内容，清空后恢复目录', () => {
  assert.deepEqual(search('东岸'), ['第8章']);
  assert.deepEqual(search('UTF-8'), ['第6章']);
  assert.deepEqual(search('range(8)'), ['第18章']);
  assert.equal(search('').length, 5);
});
