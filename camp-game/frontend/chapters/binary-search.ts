/** 把范围缩到答案处：真实运行与记录回看。 */
import { scenarioController } from './scenario-controller.js';
import { AlgorithmScene } from './algorithm-scene.js';
export default scenarioController("binary_search", () => new AlgorithmScene("binary_search"));
