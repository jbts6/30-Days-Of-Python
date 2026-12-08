/** 回到基础工位：真实运行与记录回看。 */
import { ScenarioLab } from './scenario-lab.js';
import { AlgorithmScene } from './algorithm-scene.js';
export default class ChapterLab extends ScenarioLab {
  constructor(action) { super(action, "basics_return", new AlgorithmScene("basics_return")); }
}
