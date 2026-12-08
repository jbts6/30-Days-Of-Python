/** 把新记录插进队伍：真实运行与记录回看。 */
import { ScenarioLab } from './scenario-lab.js';
import { AlgorithmScene } from './algorithm-scene.js';
export default class ChapterLab extends ScenarioLab {
  constructor(action) { super(action, "insertion_sort", new AlgorithmScene("insertion_sort")); }
}
