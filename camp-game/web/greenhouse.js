/** 同一座温室里的读数、预测和真实设备反应。 */
import { $, button, element } from './dom.js';

export const GREENHOUSE_IDS = ['water', 'irrigation', 'shade'];
export const isGreenhouse = id => GREENHOUSE_IDS.includes(id);
export const chapterOneComplete = save => ['robot', 'lamp', 'radio'].every(id => save.completed.includes(id));
export const greenhouseTarget = save => GREENHOUSE_IDS.find(id => !save.completed.includes(id)) || 'shade';
export const lessonOpen = (save, catalog, id) => !!catalog[id] && catalog[id].prerequisites.every(key => save.completed.includes(key));

export class GreenhouseLab {
  constructor(onAction, onSelect) {
    this.onAction = onAction;
    this.onSelect = onSelect;
    this.current = null;
    this.fields = {};
    this.pending = Promise.resolve();
    this.buildControls();
  }

  buildControls() {
    const root = $('experiment-controls');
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
    $('scene-water').textContent = water + '%';
    $('scene-temperature').textContent = temperature + '°C';
    $('prediction-question').textContent = '水位' + (Number(water) === 50 ? '正好' : '') + '是 ' + water + ' 时，water_level < 50 会得到什么？';
    $('tank-water').setAttribute('y', String(283 - Number(water) * .9));
    $('tank-water').setAttribute('height', String(Number(water) * .9));
  }

  render(save, catalog, id, result, dirty = false) {
    const active = isGreenhouse(id);
    $('game').classList.toggle('greenhouse-mode', active);
    $('greenhouse-scene').hidden = !active;
    $('experiment-controls').hidden = !active;
    $('sensor-input').hidden = !active;
    $('experiment-results').hidden = !active;
    $('run-scene').hidden = !active;
    if (!active) return;
    this.current = id;
    this.catalog = catalog;
    for (const [key, fields] of Object.entries(this.fields)) {
      fields.value.value = String(save.greenhouse[key]);
      fields.range.value = String(save.greenhouse[key]);
      fields.row.hidden = key !== (id === 'shade' ? 'temperature' : 'water_level');
    }
    this.previewReadings();
    $('water-prediction').hidden = id !== 'water';
    for (const choice of document.querySelectorAll('[data-prediction]')) {
      const chosen = save.greenhouse.prediction === (choice.dataset.prediction === 'true');
      choice.setAttribute('aria-pressed', String(chosen));
    }
    const stage = GREENHOUSE_IDS.indexOf(id);
    $('greenhouse-stage-name').textContent = ['01 / 水位计', '02 / 浇水装置', '03 / 遮阳帘'][stage];
    $('greenhouse-scene-title').textContent = save.completed.includes('shade') ? '第一盆新芽，醒来了。' : ['让读数变成判断。', '让水流知道何时停。', '给新芽一片合适的光。'][stage];
    $('greenhouse-scene-story').textContent = save.completed.includes('shade') ? '你写下的规则，开始照料这片小小的种植区。' : ['小灯接上了传感器。水够不够，先让 Python 看一看。', '这次不必一直浇水。缺水时打开，水足时静静等待。', '午后的温度会变化。让同一段规则照顾两种天气。'][stage];
    this.renderProgress(save);
    this.renderResults(save, id, result, dirty);
  }

  renderProgress(save) {
    const root = $('greenhouse-progress');
    root.replaceChildren(...['水位计', '浇水装置', '遮阳帘'].map((name, index) => {
      const id = GREENHOUSE_IDS[index];
      const item = element('li');
      const done = save.completed.includes(id);
      item.classList.toggle('done', done);
      item.classList.toggle('current', this.current === id);
      if (lessonOpen(save, this.catalog, id)) {
        const choice = button(name, 'experiment-choice', async () => {
          await this.onSelect(id);
          $('experiment-' + id)?.focus({ preventScroll: true });
        });
        choice.id = 'experiment-' + id;
        if (this.current === id) choice.setAttribute('aria-current', 'step');
        choice.prepend(element('span', '', done ? '已修复' : '0' + (index + 1)));
        item.append(choice);
      } else {
        item.append(element('span', '', name), element('small', '', '完成上一段后开放'));
      }
      return item;
    }));
  }

  renderResults(save, id, result, dirty) {
    const proof = dirty ? null : save.ready[id];
    const experiment = !dirty && !result?.stale && result?.experiment?.revision === save.greenhouse.revision ? result.experiment : null;
    const checks = experiment?.checks || proof?.checks || [];
    const activeResult = !result?.stale && (experiment || proof);
    const current = activeResult ? checks.find(check => check.water_level === save.greenhouse.water_level && check.temperature === save.greenhouse.temperature) : null;
    const output = current?.actual?.trim();
    $('prediction-explanation').textContent = id === 'water' && current && ['True', 'False'].includes(output)
      ? save.greenhouse.water_level + (save.greenhouse.water_level < 50 ? ' 小于 50，所以结果是 True。' : ' 不小于 50，所以结果是 False。') : '';
    const scene = $('greenhouse-scene');
    scene.classList.toggle('is-watering', id === 'irrigation' && output === '浇水');
    scene.classList.toggle('is-shaded', id === 'shade' && output === '展开');
    scene.classList.toggle('has-sprout', save.completed.includes('shade'));
    $('scene-response').textContent = current ? id === 'water' ? '判断结果：' + (output || '没有输出') : id === 'irrigation' ? output === '浇水' ? '阀门打开 · 正在浇水' : output === '' ? '阀门关闭 · 暂不浇水' : '控制器收到：' + output : '遮阳帘：' + (output || '没有输出') : '等待运行 · 装置尚未接到新指令';
    const reading = id === 'shade' ? save.greenhouse.temperature + '°C' : '水位 ' + save.greenhouse.water_level + '%';
    $('run-scene').textContent = reading + ' · ' + $('scene-response').textContent;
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
