import type { StoryScene } from '../shared/world.js';

const portraitNames = ['阿岚', '小禾', '艾尔通', '巡查员', '气象员', '船员', '通讯员', '档案员', '旅人'];
const relatedRoles: Readonly<Record<string, string>> = {
  巡林员: '巡查员', 早班巡查员: '巡查员', 晚班巡查员: '巡查员', 巡检员: '巡查员',
  巡灯人: '巡查员', 哨兵: '巡查员', 瞭望员: '气象员',
  船主: '船员', 搬箱人: '船员', 师傅: '船员',
  值班员: '档案员', 工具管理员: '档案员', 库房帮手: '档案员',
  工位帮手: '档案员', 箱场帮手: '档案员',
};

interface StoryActor { name: string; portrait: number }

/** 每个角色只站在一处。若同一角色有实物交接，人物按钮优先打开交接对白。 */
export function actorsForScenes(scenes: readonly StoryScene[]) {
  const byPortrait = new Map<number, [StoryScene, StoryActor]>();
  for (const scene of scenes) {
    if (scene.onsite === false) continue;
    const names = scene.onsite ? [scene.onsite] : scene.lines.map(([name]) => name);
    for (const name of names) {
      const portrait = portraitNames.indexOf(relatedRoles[name] ?? name);
      if (portrait === -1) continue;
      if (!byPortrait.has(portrait) || scene.handover) {
        byPortrait.set(portrait, [scene, { name, portrait }]);
        break;
      }
    }
  }
  return new Map<StoryScene, StoryActor>(byPortrait.values());
}
