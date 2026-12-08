/** 同一座温室里的读数、预测和真实设备反应。 */
import { $, button, element } from '../dom.js';

export const GREENHOUSE_IDS = ['water', 'irrigation', 'shade'];
export const isGreenhouse = id => GREENHOUSE_IDS.includes(id);
export const chapterOneComplete = save => ['robot', 'lamp', 'radio'].every(id => save.completed.includes(id));
export const greenhouseTarget = save => GREENHOUSE_IDS.find(id => !save.completed.includes(id)) || 'shade';
export const lessonOpen = (save, catalog, id) => !!catalog[id] && catalog[id].prerequisites.every(key => save.completed.includes(key));

export default class GreenhouseLab {
  constructor(onAction, onSelect) {
    this.onAction = onAction;
    this.onSelect = onSelect;
    this.current = null;
    this.fields = {};
    this.pending = Promise.resolve();
    this.buildControls();
  }

  buildControls() {
    const root = element('div', 'chapter-controls');
    root.dataset.chapter = 'greenhouse';
    $('experiment-controls').append(root);
    root.append(element('h3', '', '先设定试验条件'));
    this.addSensor(root, 'water_level', '水位', 0, 100, '%');
    this.addSensor(root, 'temperature', '温度', 10, 45, '°C');
    const prediction = element('fieldset', 'prediction');
    prediction.id = 'water-prediction';
    const question = element('legend', '', '水位正好是 50 时，water_level < 50 会得到什么？');
    question.id = 'prediction-question';
    prediction.append(question);
    const choices = element('div', 'prediction-choices');
    for (const [value, text] of [[true, 'True · 低于 50'], [false, 'False · 不低于 50']]) {
      const choice = button(text, 'prediction-choice', () => this.commit(value));
      choice.dataset.prediction = String(value);
      choice.setAttribute('aria-pressed', 'false');
      choices.append(choice);
    }
    prediction.append(choices, element('p', 'caption', '这两个值叫布尔值，表示判断成立或不成立。猜错也可以马上重试。'));
    const explanation = element('p', 'prediction-explanation');
    explanation.id = 'prediction-explanation';
    explanation.setAttribute('role', 'status');
    prediction.append(explanation);
    root.append(prediction);
  }

  addSensor(root, key, name, min, max, unit) {
    const row = element('div', 'sensor-control');
    const label = element('label', '', name);
    label.htmlFor = key + '-range';
    const range = element('input');
    Object.assign(range, { type: 'range', min, max, step: 1, id: key + '-range' });
    const value = element('input');
    Object.assign(value, { type: 'number', min, max, step: 1, id: key + '-value' });
    value.setAttribute('aria-label', name + '数值');
    const number = element('div', 'sensor-number');
    number.append(value, element('span', '', unit));
    range.addEventListener('input', () => { value.value = range.value; this.previewReadings(); });
    value.addEventListener('input', () => { if (value.validity.valid && value.value !== '') { range.value = value.value; this.previewReadings(); } });
    for (const input of [range, value]) input.addEventListener('change', () => {
      if (!value.reportValidity() || value.value === '') return;
      this.commit(null);
    });
    row.append(label, range, number);
    root.append(row);
    this.fields[key] = { row, range, value };
  }

  commit(prediction) {
    const water = Number(this.fields.water_level.value.value);
    const temperature = Number(this.fields.temperature.value.value);
    if (!Number.isInteger(water) || !Number.isInteger(temperature)) return;
    const action = { type: 'experiment', target: this.current, water_level: water, temperature, prediction };
    this.pending = this.pending.then(() => this.onAction(action));
  }

  flush() { return this.pending; }

  previewReadings() {
    const water = this.fields.water_level.value.value;
    const temperature = this.fields.temperature.value.value;
    $('sensor-source').textContent = ['water_level = ' + water, 'temperature = ' + temperature].join(String.fromCharCode(10));
    $('prediction-question').textContent = '水位' + (Number(water) === 50 ? '正好' : '') + '是 ' + water + ' 时，water_level < 50 会得到什么？';
  }

  render(save, catalog, id, result, dirty = false) {
    const active = isGreenhouse(id);
    $('game').classList.toggle('greenhouse-mode', active);
    $('experiment-controls').hidden = !active;
    $('sensor-input').hidden = !active;
    $('experiment-results').hidden = !active;
    $('run-scene').hidden = !active;
    if (!active) return;
    this.current = id;
    $('sensor-input').querySelector('.caption').textContent = '传感器自动提供 · 代码中可直接使用这两个变量';
    this.catalog = catalog;
    for (const [key, fields] of Object.entries(this.fields)) {
      fields.value.value = String(save.chapters.greenhouse[key]);
      fields.range.value = String(save.chapters.greenhouse[key]);
      fields.row.hidden = key !== (id === 'shade' ? 'temperature' : 'water_level');
    }
    this.previewReadings();
    $('water-prediction').hidden = id !== 'water';
    for (const choice of document.querySelectorAll('[data-prediction]')) {
      const chosen = save.chapters.greenhouse.prediction === (choice.dataset.prediction === 'true');
      choice.setAttribute('aria-pressed', String(chosen));
    }
    this.renderResults(save, id, result, dirty);
  }

  renderResults(save, id, result, dirty) {
    const proof = dirty ? null : save.ready[id];
    const experiment = !dirty && !result?.stale && result?.experiment?.revision === save.chapters.greenhouse.revision ? result.experiment : null;
    const checks = experiment?.checks || proof?.checks || [];
    const activeResult = !result?.stale && (experiment || proof);
    const current = activeResult ? checks.find(check => check.water_level === save.chapters.greenhouse.water_level && check.temperature === save.chapters.greenhouse.temperature) : null;
    const output = current?.actual?.trim();
    $('prediction-explanation').textContent = id === 'water' && current && ['True', 'False'].includes(output)
      ? save.chapters.greenhouse.water_level + (save.chapters.greenhouse.water_level < 50 ? ' 小于 50，所以结果是 True。' : ' 不小于 50，所以结果是 False。') : '';
    const scene = $('map-stage');
    const tank = $('map-tank-water');
    if (tank) {
      const height = save.chapters.greenhouse.water_level * .94;
      tank.setAttribute('height', String(height));
      tank.setAttribute('y', String(392 - height));
    }
    scene.classList.toggle('is-watering', id === 'irrigation' && output === '浇水');
    scene.classList.toggle('is-shaded', id === 'shade' && output === '展开');
    scene.classList.toggle('has-sprout', save.completed.includes('shade'));
    const response = current ? id === 'water' ? '判断结果：' + (output || '没有输出') : id === 'irrigation' ? output === '浇水' ? '阀门打开 · 正在浇水' : output === '' ? '阀门关闭 · 暂不浇水' : '控制器收到：' + output : '遮阳帘：' + (output || '没有输出') : '等待运行 · 装置尚未接到新指令';
    const reading = id === 'shade' ? save.chapters.greenhouse.temperature + '°C' : '水位 ' + save.chapters.greenhouse.water_level + '%';
    $('run-scene').textContent = reading + ' · ' + response;
    $('experiment-check-title').textContent = checks.length ? '同一段规则，换几组条件再看' : '规则将接受哪些检查？';
    this.renderChecks(checks, id);
  }

  renderChecks(checks, id) {
    const body = $('experiment-checks');
    body.replaceChildren();
    if (!checks.length) {
      const values = id === 'shade' ? '22°C、30°C、36°C' : '20%、50%、80%';
      body.append(element('li', 'caption', '除当前读数，还会实际运行 ' + values + '。结果都符合规则后，才可以启动装置。'));
      return;
    }
    for (const check of checks) {
      const row = element('li', 'experiment-check ' + (check.passed ? 'passed' : 'failed'));
      const condition = id === 'shade' ? check.temperature + '°C' : check.water_level + '%';
      row.append(element('strong', '', condition), element('span', '', '预期 ' + this.outputLabel(check.expected)), element('span', '', '实际 ' + this.outputLabel(check.actual)), element('b', '', check.passed ? '符合' : '再看看'));
      body.append(row);
    }
  }

  outputLabel(output) { return String(output ?? '').trim() || '不输出（保持关闭）'; }
}
