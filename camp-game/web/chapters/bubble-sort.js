/** 一趟之后还有下一趟：真实运行与记录回看。 */
import { ScenarioLab } from './scenario-lab.js';
import { AlgorithmScene } from './algorithm-scene.js';
export default class ChapterLab extends ScenarioLab {
  constructor(action) { super(action, "bubble_sort", new AlgorithmScene("bubble_sort")); }
}
