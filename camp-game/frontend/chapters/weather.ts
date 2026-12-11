import { scenarioController } from './scenario-controller.js';
import { WeatherScene } from './scenes/weather-scene.js';

export default scenarioController('weather', () => new WeatherScene());
