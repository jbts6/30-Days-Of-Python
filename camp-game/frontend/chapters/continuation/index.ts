/** “回信的路”的章节元数据与存档进度约定。 */
import { continuationArt } from './art.js';
import { stories26 } from './stories-26-30.js';
import { stories31 } from './stories-31-35.js';
import { stories36 } from './stories-36-40.js';
import { stories41 } from './stories-41-45.js';
import { stories46 } from './stories-46-50.js';
import { stories51 } from './stories-51-55.js';
import { stories56 } from './stories-56-60.js';
import { stories61 } from './stories-61-65.js';
import { stories66 } from './stories-66-70.js';
import { stories71 } from './stories-71-75.js';

import type { ChapterMap } from '../../shared/world.js';
import type { Catalog, Chapter } from '../../shared/contracts.js';
const stories = [
  ...stories26, ...stories31, ...stories36, ...stories41, ...stories46,
  ...stories51, ...stories56, ...stories61, ...stories66, ...stories71,
];
const byId = new Map(stories.map(story => [story.id, story]));
const lessonCount = 255;

/** 为课程集合相符的课组安装独立剧情，兼容自定义课组目录。 */
export function continuationFor(chapter: Chapter, map: ChapterMap, catalog: Catalog) {
  const story = byId.get(chapter.id);
  if (!story || Object.keys(story.motives).length !== chapter.ids.length
    || !chapter.ids.every(id => Object.hasOwn(story.motives, id))) return null;

  const allLessons = Object.keys(catalog);
  const scenes = story.scenes.flatMap(scene => {
    if (!scene.finale) return [scene];
    return allLessons.length === lessonCount
      ? [{ ...scene, requires: allLessons }]
      : [];
  });
  const artwork = continuationArt[chapter.id];
  return {
    title: story.title,
    map: {
      ...map, place: story.place, title: story.title,
      doneTitle: story.doneTitle, doneDescription: story.doneDescription,
      ...artwork,
    },
    homeward: { open: story.open, after: story.after, motives: story.motives },
    scenes,
  };
}
