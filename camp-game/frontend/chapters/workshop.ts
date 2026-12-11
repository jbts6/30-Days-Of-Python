import { scenarioController } from './scenario-controller.js';
import { WorkshopScene } from './scenes/workshop-scene.js';

export default scenarioController('workshop', () => new WorkshopScene());
