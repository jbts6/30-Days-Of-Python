/** 一趟之后还有下一趟：真实运行与记录回看。 */
import { scenarioController } from './scenario-controller.js';
import { AlgorithmScene } from './algorithm-scene.js';
export default scenarioController("bubble_sort", () => new AlgorithmScene("bubble_sort"));
