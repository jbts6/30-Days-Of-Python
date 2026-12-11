/** 量具与计数台：真实运行与记录回看。 */
import { scenarioController } from './scenario-controller.js';
import { AlgorithmScene } from './algorithm-scene.js';
export default scenarioController("measurements", () => new AlgorithmScene("measurements"));
