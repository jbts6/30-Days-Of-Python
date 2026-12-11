import { test } from 'node:test';
import assert from 'node:assert/strict';
import { availableScenes, chapterScenes } from '../web/chapters/story-scenes.js';
import { stories56 } from '../web/chapters/continuation/stories-56-60.js';
import { stories71 } from '../web/chapters/continuation/stories-71-75.js';
import { actorsForScenes } from '../web/scenes/story-actors.js';

function actors(scenes) {
  return [...actorsForScenes(scenes).values()].map(actor => actor.name);
}

test('remote reports stay on the radio and the rescued man arrives after the rescue', () => {
  const before = new Set();
  const after = new Set(['lesson']);
  const scenes = (id, progress) => availableScenes({ id, ids: ['lesson'] }, progress);
  assert.deepEqual(actors(scenes('camp', after)), []);
  assert.deepEqual(actors(scenes('greenhouse', after)), ['阿岚']);
  assert.deepEqual(actors(scenes('signal', after)), ['通讯员']);
  assert.deepEqual(actors(scenes('binary_search', after)), ['阿岚']);
  const telegram = chapterScenes.binary_search.at(-1);
  assert.equal(actorsForScenes([telegram]).size, 0);
  assert.deepEqual(actors(scenes('services', before)), ['阿岚']);
  assert.deepEqual(actors(scenes('services', after)), ['阿岚', '艾尔通']);
});

test('one figure per role, with handovers taking priority over ordinary dialogue', () => {
  assert.equal(actorsForScenes(chapterScenes.greenhouse).size, 1);
  const provision = chapterScenes.supply.find(scene => scene.handover);
  assert.equal(actorsForScenes(chapterScenes.supply).get(provision)?.name, '阿岚');
  const exchange = stories71.find(story => story.number === 75).scenes;
  assert.equal(actors(exchange.slice(0, 2)).includes('艾尔通'), false);
  assert.equal(actorsForScenes(exchange).get(exchange[2])?.name, '艾尔通');
  assert.match(exchange[2].handover.action, /钥匙/);
  assert.ok(actors(stories56.find(story => story.number === 60).scenes).includes('师傅'));
});
