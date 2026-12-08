/** 相邻货箱的换位：真实运行与记录回看。 */
import { ScenarioLab } from './scenario-lab.js';
import { AlgorithmScene } from './algorithm-scene.js';
export default class ChapterLab extends ScenarioLab {
  constructor(action) { super(action, "bubble_step", new AlgorithmScene("bubble_step")); }
}
