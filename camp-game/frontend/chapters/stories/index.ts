import type { ChapterStory, ChapterMap, MapLayout, Homeward, StoryScene } from '../../shared/world.js';
import { objects } from '../../scenes/props-catalog.js';
import { stories1 } from './1-5.js';
import { stories6 } from './6-10.js';
import { stories11 } from './11-15.js';
import { stories16 } from './16-20.js';
import { stories21 } from './21-25.js';
import { stories26 } from './26-30.js';
import { stories31 } from './31-35.js';
import { stories36 } from './36-40.js';
import { stories41 } from './41-45.js';
import { stories46 } from './46-50.js';
import { stories51 } from './51-55.js';
import { stories56 } from './56-60.js';
import { stories61 } from './61-65.js';
import { stories66 } from './66-70.js';
import { stories71 } from './71-75.js';

export const chapterStories: ChapterStory[] = [
  ...stories1, ...stories6, ...stories11, ...stories16, ...stories21,
  ...stories26, ...stories31, ...stories36, ...stories41, ...stories46,
  ...stories51, ...stories56, ...stories61, ...stories66, ...stories71,
];

export const storyById: Record<string, ChapterStory> = Object.fromEntries(chapterStories.map(story => [story.id, story]));
export const homeward: Record<string, Homeward> = {};
export const chapterScenes: Record<string, StoryScene[]> = {};

/** 地图与日志共用同一章稿。全程结局只在课程目录核对完毕后开放。 */
export function bindStory(layout: MapLayout, story: ChapterStory, lessons: string[] = []): ChapterMap {
  const { id, title, place, description, doneTitle, doneDescription } = story;
  homeward[id] = story;
  chapterScenes[id] = story.scenes.flatMap(scene => {
    if (!scene.finale) return [scene];
    return lessons.length === 255 ? [{ ...scene, requires: lessons }] : [];
  });
  const art = '/assets/atlas/maps/' + id + '.png';
  const foreground = objects[id]?.length ? '/assets/' + id + '-props.webp' : undefined;
  return { ...layout, art, foreground, title, place, description, doneTitle, doneDescription };
}

/** 按设施进度筛选可回看的片段。 */
export function availableScenes(chapter: { id: string; ids: string[] }, completed: ReadonlySet<string>) {
  return chapterScenes[chapter.id].filter(({ requires }) => requires.every(id =>
    id === '章末' ? chapter.ids.every(lesson => completed.has(lesson)) : completed.has(id)));
}
