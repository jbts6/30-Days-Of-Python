import type { ActionHandler } from '../shared/contracts.js';
/** 工坊回访沿用多组现场检查，地图下方展示玩家本次的实际清单。 */
import { ScenarioLab } from './scenario-lab.js';
import { AlgorithmScene } from './algorithm-scene.js';

export default class BatchWorkLab extends ScenarioLab {
  constructor(action: ActionHandler) {
    super(action, 'batch_work', new AlgorithmScene('batch_work'));
  }
}
