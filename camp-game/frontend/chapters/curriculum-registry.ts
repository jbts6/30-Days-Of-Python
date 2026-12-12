/** 由服务公开课组元数据扩展目录，不在前后端各维护一套课号。 */
import { chapters } from './registry.js';
import { maps, homeward, chapterScenes } from './maps.js';
import { continuationArt } from './continuation/art.js';
import { bindStory, storyById } from './stories/index.js';

import type { ChapterMap } from '../shared/world.js';
import type { ActionHandler, Catalog, Chapter, CourseGroup, Lesson } from '../shared/contracts.js';

function workstations(base: ChapterMap, lessons: Lesson[]) {
  const positions = Object.values(base.points).map(point => ({ ...point }));
  for (const node of base.nodes) {
    if (positions.length >= lessons.length) break;
    if (node.y < 740 && positions.every(point => Math.hypot(point.x - node.x, point.y - node.y) > 130)) {
      positions.push({ ...node });
    }
  }
  if (positions.length < lessons.length) throw new Error('课组工位超过当前场景可容纳数量。');
  return Object.fromEntries(lessons.map((lesson, index) => [lesson.id, positions[index]]));
}

function installMap(group: CourseGroup, lessons: Lesson[]) {
  const base = maps[group.map] || maps.workshop;
  const points = workstations(base, lessons);
  maps[group.id] = {
    ...base, place: group.title, title: group.title, description: group.description,
    doneTitle: '这一章完成了',
    doneDescription: '可以回看自己的程序，或前往下一组课程。',
    points, anchors: Object.fromEntries(Object.entries(points).map(([id, point]) =>
      [id, { x: point.x, y: point.y - 42 }])),
    names: Object.fromEntries(lessons.map(lesson => [lesson.id, lesson.name])), overlay: '',
  };
  homeward[group.id] = {
    open: group.description, after: '你写的程序已经存好，随时可以回来试。',
    motives: Object.fromEntries(lessons.map(lesson => [lesson.id, lesson.goal])),
    outcomes: Object.fromEntries(lessons.map(lesson => [lesson.id, lesson.done])),
  };
  chapterScenes[group.id] = [];
}

function installStory(chapter: Chapter, base: ChapterMap, catalog: Catalog) {
  const story = storyById[chapter.id];
  if (!story || Object.keys(story.motives).length !== chapter.ids.length
    || !chapter.ids.every(id => Object.hasOwn(story.motives, id))) return;
  chapter.title = story.title;
  maps[chapter.id] = bindStory({ ...base, ...continuationArt[chapter.id] }, story, Object.keys(catalog));
}

/** 在准备当前章节之前注册服务已经提供的补课目录和地图。 */
export function installCurriculum(catalog: Catalog = {}) {
  installStory(chapters.batch_work, maps.batch_work, catalog);
  const groups = new Map<string, { group: CourseGroup; lessons: Lesson[] }>();
  for (const lesson of Object.values(catalog)) {
    if (!lesson.course_group) continue;
    const id = lesson.course_group.id;
    const entry = groups.get(id) ?? { group: lesson.course_group, lessons: [] };
    entry.lessons.push(lesson);
    groups.set(id, entry);
  }
  for (const { group, lessons } of [...groups.values()].sort((a, b) => a.group.number - b.group.number)) {
    lessons.sort((a, b) => Number(a.number) - Number(b.number));
    const project = !!lessons[0].project;
    chapters[group.id] = {
      id: group.id, title: group.title, number: '第' + group.number + '章',
      ids: lessons.map(lesson => lesson.id), experiment: true,
      editorLabel: project ? '项目文件' : 'Python',
      help: project ? '选中文件就能编辑。运行时会执行整个项目。Ctrl / ⌘ + Enter 运行。'
        : '用同一段代码试四组输入。Ctrl / ⌘ + Enter 运行。',
      outputLabel: project ? '终端输出' : '本次输出',
      controller: async () => {
        const { CurriculumLab } = await import('./curriculum-lab.js');
        return { default: class extends CurriculumLab {
          constructor(action: ActionHandler) { super(action, group.id, project); }
        } };
      },
    };
    installMap(group, lessons);
    installStory(chapters[group.id], maps[group.id], catalog);
  }
}
