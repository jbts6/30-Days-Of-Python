import type { ActionHandler, ScenarioScene } from '../shared/contracts.js';
import { ScenarioLab } from './scenario-lab.js';

/** 为每个已加载的章节创建独立视图并复用操作控制器。 */
export function scenarioController(id: string, createScene: () => ScenarioScene) {
  return class extends ScenarioLab {
    constructor(action: ActionHandler) { super(action, id, createScene()); }
  };
}
