/** 先看清一半在哪里：真实运行与记录回看。 */
import { ScenarioLab } from './scenario-lab.js';
import { AlgorithmScene } from './algorithm-scene.js';
export default class ChapterLab extends ScenarioLab {
  constructor(action) { super(action, "binary_window", new AlgorithmScene("binary_window")); }
}
