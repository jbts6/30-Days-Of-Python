import type { Catalog, RunResult, SaveSnapshot, ScenarioLesson } from './contracts.js';

/** 只让当前条件和当前草稿的检查进入现场；编辑或旧运行不能复活结果。 */
export function currentExperiment(save: SaveSnapshot, id: string, chapter: string, result: RunResult | null | undefined, dirty: boolean) {
  const proof = dirty ? null : save.ready[id];
  const experiment = !dirty && !result?.stale && result?.experiment?.revision === save.chapters[chapter].revision
    ? result.experiment : null;
  return { proof, experiment, checks: experiment?.checks || proof?.checks || [] };
}

/** 场景控制器只接受包含公开输入条件的课例。 */
export function scenarioLesson(catalog: Catalog, id: string): ScenarioLesson | null {
  const lesson = catalog[id];
  if (!lesson?.scenarios) return null;
  return { ...lesson, scenarios: lesson.scenarios, roles: lesson.roles || {} };
}
