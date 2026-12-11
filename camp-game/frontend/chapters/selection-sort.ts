/** 先找到，再换过去：真实运行与记录回看。 */
import { scenarioController } from './scenario-controller.js';
import { AlgorithmScene } from './algorithm-scene.js';
export default scenarioController("selection_sort", () => new AlgorithmScene("selection_sort"));
