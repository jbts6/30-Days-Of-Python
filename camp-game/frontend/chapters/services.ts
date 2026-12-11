import { scenarioController } from './scenario-controller.js';
import { ServicesScene } from './scenes/services-scene.js';

export default scenarioController('services', () => new ServicesScene());
