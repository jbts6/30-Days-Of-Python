import { scenarioController } from './scenario-controller.js';
import { SignalScene } from './scenes/signal-scene.js';

export default scenarioController('signal', () => new SignalScene());
