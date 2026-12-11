/** 把新记录插进队伍：真实运行与记录回看。 */
import { scenarioController } from './scenario-controller.js';
import { AlgorithmScene } from './algorithm-scene.js';
export default scenarioController("insertion_sort", () => new AlgorithmScene("insertion_sort"));
