import test from 'node:test';
import assert from 'node:assert/strict';
import { parseWorkspace, serializeWorkspace, validateWorkspace, addProjectFile, removeProjectFile } from '../web/project-workspace.js';
import { decodeImageArtifact, ProjectResults } from '../web/project-results.js';
import { ProjectEditor } from '../web/project-editor.js';
import { CodeEditor } from '../web/editor.js';

const workspace = () => ({ version: 1, files: { 'main.py': 'print(1)\n', 'helpers.py': 'VALUE = 1\n' }, commands: 'python main.py', stdin: '营地\n' });
const lesson = () => ({ seed: JSON.stringify(workspace()), project: { seedFiles: workspace().files, commands: 'python main.py', stdin: '营地\n' } });
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aWQAAAABJRU5ErkJggg==', 'base64');
const artifact = (data = png, mime = 'image/png') => ({ path: '图表.png', mime, bytes: data.length, sha256: 'a'.repeat(64), data: data.toString('base64') });

test('完整草稿往返保留多文件、中文、执行命令与标准输入', () => {
  const original = workspace();
  assert.deepEqual(parseWorkspace(serializeWorkspace(original)), original);
  assert.equal(validateWorkspace(original, lesson()), original);
  assert.throws(() => parseWorkspace('print(1)'), /草稿/);
  assert.throws(() => parseWorkspace('{"version":2}'), /草稿|版本/);
});

test('项目路径、允许文件和文件数量按工作区边界拒绝', () => {
  for (const path of ['/tmp/a', '../a', 'a/../b', 'C:/a', 'a\\b', 'input.json', '.camp-output/a', 'CON.txt', 'x//y']) {
    assert.throws(() => addProjectFile(workspace(), path, lesson()), undefined, path);
  }
  const limited = { project: { allowedFiles: ['main.py', 'helpers.py', 'package/tool.py'] } };
  const value = workspace();
  addProjectFile(value, 'package/tool.py', limited);
  assert.equal(value.files['package/tool.py'], '');
  assert.throws(() => addProjectFile(value, 'other.py', limited), /本课/);
  assert.throws(() => addProjectFile(value, 'MAIN.py', lesson()), /重复/);
  assert.throws(() => addProjectFile(value, 'main.py/child.py', lesson()), /目录/);
  removeProjectFile(value, 'helpers.py');
  removeProjectFile(value, 'package/tool.py');
  assert.throws(() => removeProjectFile(value, 'main.py'), /至少/);
  const full = workspace();
  full.files = Object.fromEntries(Array.from({ length: 24 }, (_, i) => ['file' + i + '.py', '']));
  assert.throws(() => addProjectFile(full, 'extra.py', lesson()), /24/);
});

test('容量以UTF-8实际字节计算，编辑内容不被截断', () => {
  const value = workspace();
  value.files['main.py'] = '中'.repeat(10923);
  assert.throws(() => validateWorkspace(value, lesson()), /32/);
  assert.equal(parseWorkspace(serializeWorkspace(value)).files['main.py'], value.files['main.py']);
  value.files = Object.fromEntries(Array.from({ length: 4 }, (_, i) => ['file' + i + '.py', 'x'.repeat(25 * 1024)]));
  assert.throws(() => validateWorkspace(value, lesson()), /96/);
  for (const field of ['commands', 'stdin']) {
    const large = workspace();
    large[field] = 'x'.repeat(8193);
    assert.throws(() => validateWorkspace(large, lesson()), /8/);
  }
});

test('图片核验实际大小、声明长度和允许格式，严格小于一百万字节', () => {
  const image = decodeImageArtifact(artifact());
  assert.equal(image.size, png.length);
  assert.equal(image.type, 'image/png');
  assert.throws(() => decodeImageArtifact({ ...artifact(), bytes: 1 }), /大小/);
  const tooLarge = Buffer.alloc(1000000);
  png.copy(tooLarge);
  assert.throws(() => decodeImageArtifact(artifact(tooLarge)), /1,000,000/);
  assert.equal(decodeImageArtifact(artifact(tooLarge.subarray(0, 999999))).size, 999999);
  assert.throws(() => decodeImageArtifact(artifact(Buffer.from('<svg onload="alert(1)">'), 'image/svg+xml')), /格式/);
  assert.throws(() => decodeImageArtifact(artifact(Buffer.from('<script>bad</script>'))), /内容/);
  assert.throws(() => decodeImageArtifact({ ...artifact(), data: '%%%not-base64' }), /图片/);
});

class Node {
  constructor(tag = 'div') {
    this.tagName = tag.toUpperCase(); this.children = []; this.attributes = {}; this.events = {};
    this.value = ''; this.textContent = ''; this.dataset = {}; this.hidden = false; this.disabled = false;
    this.selectionStart = 0; this.selectionEnd = 0; this.scrollTop = 0;
    this.classList = { add() {}, remove() {}, toggle() {} };
  }
  append(...nodes) { this.children.push(...nodes); }
  after(node) { this.nextElementSibling = node; }
  replaceChildren(...nodes) { this.children = nodes; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  removeAttribute(name) { delete this.attributes[name]; }
  getAttribute(name) { return this.attributes[name]; }
  addEventListener(name, handler) { (this.events[name] ??= []).push(handler); }
  emit(name, event = {}) { for (const handler of this.events[name] ?? []) handler({ preventDefault() {}, target: this, ...event }); }
  focus() { document.activeElement = this; }
  querySelector(selector) {
    if (selector === 'span') return this.span ??= new Node('span');
    if (selector === '.project-run-settings > summary') return this.summary ??= new Node('summary');
    if (selector === '.run-steps') return this.steps ??= new Node('dl');
    return null;
  }
  setRangeText(text, start, end) { this.value = this.value.slice(0, start) + text + this.value.slice(end); this.selectionStart = this.selectionEnd = start + text.length; }
  setSelectionRange(start, end) { this.selectionStart = start; this.selectionEnd = end; }
}

function dom(t) {
  const nodes = new Map();
  t.mock.method(globalThis, 'setTimeout', (fn, delay) => delay <= 250 ? setImmediate(fn) : 0);
  t.mock.method(globalThis, 'clearTimeout', () => {});
  const previous = { document: globalThis.document, addEventListener: globalThis.addEventListener, confirm: globalThis.confirm };
  const runOverview = new Node('section');
  globalThis.document = { activeElement: null, createElement: tag => new Node(tag), querySelector: selector => selector === '.run-overview' ? runOverview : null,
    getElementById: id => { if (!nodes.has(id)) nodes.set(id, new Node()); return nodes.get(id); } };
  globalThis.addEventListener = () => {};
  globalThis.confirm = () => true;
  t.after(() => { Object.assign(globalThis, previous); });
  return id => document.getElementById(id);
}

test('文件切换先保存当前文字，重选不抢走焦点，运行时禁用编辑', t => {
  const $ = dom(t);
  let changes = 0;
  const editor = new ProjectEditor(() => { changes++; }, () => {});
  editor.select('routine', lesson(), lesson().seed);
  $('code-input').value = 'print("新的文字")';
  editor.capture();
  editor.switchFile('helpers.py');
  assert.equal($('code-input').value, 'VALUE = 1\n');
  assert.equal(parseWorkspace(editor.serialize()).files['main.py'], 'print("新的文字")');
  $('project-stdin').value = '新的输入';
  $('project-stdin').emit('input');
  $('project-stdin').focus();
  const before = document.activeElement;
  editor.select('routine', lesson(), editor.serialize());
  assert.equal(document.activeElement, before);
  assert.equal(editor.workspace.stdin, '新的输入');
  assert.equal(changes, 1);
  editor.setDisabled(true);
  assert.equal($('project-commands').disabled, true);
  assert.equal($('project-stdin').disabled, true);
  assert.equal($('code-input').disabled, true);
});

test('产物只创建Blob地址，重复渲染不泄漏，离开与重跑回收所有地址', t => {
  dom(t);
  const created = [], revoked = [];
  t.mock.method(URL, 'createObjectURL', blob => { created.push(blob); return 'blob:test-' + created.length; });
  t.mock.method(URL, 'revokeObjectURL', url => revoked.push(url));
  const results = new ProjectResults();
  const project = { artifacts: [{ ...artifact(), case_id: 'case-1' }, { ...artifact(), case_id: 'case-2', path: '<img onerror=bad>.png' }, artifact()] };
  results.render(project);
  assert.equal(created.length, 2);
  const cards = document.getElementById('project-artifacts').children;
  assert.match(cards[0].children[0].textContent, /^第 1 组/);
  assert.match(cards[1].children[0].textContent, /^第 2 组/);
  assert.match(document.getElementById('project-artifact-message').textContent, /2/);
  results.render(project);
  assert.equal(created.length, 2);
  results.clear();
  assert.deepEqual(revoked, ['blob:test-1', 'blob:test-2']);
  assert.equal(document.getElementById('project-results').hidden, true);
});

function editorState(t) {
  const $ = dom(t);
  const seed = lesson();
  const save = { generation: 1, drafts: { routine: { code: seed.seed, revision: 0 }, lamp: { code: 'print(2)', revision: 0 } }, chapters: { workshop: { revision: 0 }, camp: { revision: 0 } }, ready: {}, completed: [] };
  const accepted = [];
  const editor = new CodeEditor(next => { accepted.push(next); }, () => {});
  editor.load(save, { routine: seed, lamp: { seed: 'print(2)' }, robot: { seed: 'print("你好，小灯")' } }, { available: true });
  editor.select('routine', save);
  return { $, editor, save, accepted };
}

test('CodeEditor保存整个工作区，reset保留确认并重置全部文件和命令', async t => {
  const { $, editor, save } = editorState(t);
  assert.equal($('project-filebar').nextElementSibling.hidden, true, '项目关不提供单文件代码沿用');
  $('code-input').value = 'print(9)';
  editor.input();
  $('project-commands').value = 'python -m main';
  $('project-commands').emit('input');
  const posted = [];
  t.mock.method(globalThis, 'fetch', async (path, options) => {
    const body = JSON.parse(options.body); posted.push(body);
    const next = { ...save, drafts: { ...save.drafts, routine: { code: body.code, revision: 1 } } };
    return { ok: true, json: async () => ({ ok: true, data: { save: next } }) };
  });
  await editor.flush();
  assert.equal(posted.length, 1);
  const saved = parseWorkspace(posted[0].code);
  assert.equal(saved.files['main.py'], 'print(9)');
  assert.equal(saved.files['helpers.py'], 'VALUE = 1\n');
  assert.equal(saved.commands, 'python -m main');
  const restored = new CodeEditor(() => {}, () => {});
  restored.load({ ...save, drafts: { ...save.drafts, routine: { code: posted[0].code, revision: 1 } } }, editor.catalog, { available: true });
  restored.select('routine', save);
  assert.equal($('code-input').value, 'print(9)');
  assert.equal($('project-commands').value, 'python -m main');
  editor.projectEditor.switchFile('helpers.py');
  let confirmation = '';
  globalThis.confirm = message => { confirmation = message; return false; };
  const selectedFile = $('code-input').value;
  editor.reset();
  assert.match(confirmation, /重置项目/);
  assert.equal($('code-input').value, selectedFile);
  assert.equal(editor.projectEditor.activePath, 'helpers.py');
  globalThis.confirm = () => true;
  editor.reset();
  assert.deepEqual(parseWorkspace(editor.drafts.get('routine').code), workspace());
  assert.equal($('project-commands').value, 'python main.py');
  assert.equal(editor.projectEditor.activePath, 'main.py');
  editor.select('lamp', save);
  assert.equal($('code-input').value, 'print(2)');
  assert.equal($('project-controls').hidden, true);
  assert.equal($('code-input').disabled, false);
});

test('项目轮询覆盖180秒，先前版本结果不应用存档', async t => {
  const { editor, save, accepted } = editorState(t);
  editor.active = { id: 'routine', runId: 'r1', code: lesson().seed, revision: 0, generation: 1, experimentRevision: 0 };
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async () => ({ ok: true, json: async () => ({ ok: true, data: { status: ++calls < 720 ? 'running' : 'succeeded', save } }) }));
  await editor.poll();
  assert.equal(calls, 720);
  accepted.length = 0;
  editor.drafts.get('routine').dirty = true;
  await editor.poll();
  assert.equal(accepted.length, 0);
  assert.equal(editor.results.get('routine').stale, true);
});

test('保存等待期间再编辑另一个文件，串行保存最终包含全部新内容', async t => {
  const { editor, save, $ } = editorState(t);
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const posted = [];
  t.mock.method(globalThis, 'fetch', async (path, options) => {
    const body = JSON.parse(options.body); posted.push(body);
    if (posted.length === 1) await gate;
    return { ok: true, json: async () => ({ ok: true, data: { save: { ...save, drafts: { ...save.drafts, routine: { code: body.code, revision: posted.length } } } } }) };
  });
  $('code-input').value = 'print(9)';
  editor.input();
  const pending = editor.flush();
  await new Promise(resolve => setImmediate(resolve));
  editor.projectEditor.switchFile('helpers.py');
  $('code-input').value = 'VALUE = 42';
  editor.input();
  release();
  await pending;
  assert.equal(posted.length, 2);
  assert.equal(posted[1].revision, 1);
  assert.deepEqual(parseWorkspace(posted[1].code).files, { 'main.py': 'print(9)', 'helpers.py': 'VALUE = 42' });
  assert.equal(editor.drafts.get('routine').dirty, false);
});

test('旧课仍在60秒结束轮询，项目取消走原停止接口', async t => {
  const { editor, save, $ } = editorState(t);
  editor.select('lamp', save);
  editor.active = { id: 'lamp', runId: 'old', code: 'print(2)', revision: 0, generation: 1, experimentRevision: 0 };
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async (path, options) => {
    calls++;
    if (options.method === 'DELETE') assert.equal(path, '/api/runs/project-run');
    return { ok: true, json: async () => ({ ok: true, data: { status: 'running', save } }) };
  });
  await assert.rejects(editor.poll(), /还没有返回/);
  assert.equal(calls, 240);
  editor.active = { id: 'routine', runId: 'project-run' };
  await editor.cancel();
  assert.equal(calls, 241);
  assert.equal($('cancel-run').disabled, true);
});

test('重新运行在保存开始前丢弃旧项目图片，保存回调不能复活旧结果', async t => {
  const { editor, save, $ } = editorState(t);
  const created = [], revoked = [];
  t.mock.method(URL, 'createObjectURL', () => { created.push(true); return 'blob:previous'; });
  t.mock.method(URL, 'revokeObjectURL', url => revoked.push(url));
  editor.results.set('routine', { status: 'succeeded', stdout: '', project: { artifacts: [artifact()] } });
  editor.displayResult();
  editor.beforeRun = async () => {
    editor.select('routine', save);
    assert.equal($('project-results').hidden, true);
    assert.equal(editor.results.has('routine'), false);
  };
  editor.poll = async () => {};
  t.mock.method(globalThis, 'fetch', async () => ({ ok: true, json: async () => ({ ok: true, data: { run_id: 'new' } }) }));
  await editor.run();
  assert.equal(created.length, 1);
  assert.deepEqual(revoked, ['blob:previous']);
});
