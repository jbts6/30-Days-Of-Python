import { scenarioController } from './scenario-controller.js';
import { ForestScene } from './scenes/forest-scene.js';

export default scenarioController('forest', () => new ForestScene());
