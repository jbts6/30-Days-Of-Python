/** 生成逐课物件契约和可断点续跑的制图清单。 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const game = path.resolve(root, '../../..');
const storyRoot = path.join(game, 'web/chapters/continuation');
const designs = JSON.parse(fs.readFileSync(path.join(root, 'designs.json'), 'utf8'));
const sharedMappingFile = path.join(game, 'art/shared-objects/lesson-mapping.json');
const sharedMapping = fs.existsSync(sharedMappingFile)
  ? JSON.parse(fs.readFileSync(sharedMappingFile, 'utf8')).lessons : null;
const stories = [];
for (let n = 26; n <= 71; n += 5) {
  const module = await import(pathToFileURL(path.join(storyRoot, `stories-${n}-${n + 4}.js`)));
  stories.push(...Object.values(module)[0]);
}
const write = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
};

function recipe(story, lesson, index) {
  const [name, receiver, mode, detail] = designs[story.number][index];
  const base = `/assets/continuation/objects/${story.id}/${lesson}`;
  const spec = { lesson, chapter: story.id, number: story.number, name, receiver, mode,
    sourceArt: base + '-source.png', targetArt: base + '-target.png',
    purpose: story.motives[lesson], slots: [receiver], items: [{ label: name, slot: 0 }] };
  if (mode === 'sequence') {
    spec.items = detail.split(',').map(label => ({ label, slot: 0 }));
    spec.instruction = '依次放入：' + detail.replaceAll(',', ' → ') + '。';
  } else if (mode === 'sort') {
    const [slots, items] = detail.split(';');
    spec.slots = slots.split(',');
    spec.items = items.split(',').map(item => {
      const [label, slot] = item.split(':');
      return { label, slot: Number(slot) };
    });
    spec.instruction = '把每件' + name + '拖入对应的收纳位，留意物件上的说明。';
  } else if (mode === 'dial') {
    const [label, goal, unit] = detail.split(';');
    spec.dial = { label, goal: Number(goal), unit, min: 0,
      max: Number(goal) > 30 ? 180 : Math.max(10, Number(goal) + 6) };
    spec.instruction = '将' + label + '调到 ' + goal + ' ' + unit + '，再按“确认刻度”。';
  } else spec.instruction = '把' + name + '拖到' + receiver + '的承接位置。';
  spec.items.forEach((item, i) => { item.id = 'scene_' + lesson + '_' + i; });
  spec.success = mode === 'dial' ? receiver + '的刻度已校准。'
    : mode === 'sort' ? name + '已按用途归位。'
      : mode === 'sequence' ? receiver + '已按顺序准备好。' : name + '已装入' + receiver + '。';
  if (sharedMapping) {
    const shared = sharedMapping[lesson];
    if (!shared) throw new Error('共享素材映射缺少课程：' + lesson);
    spec.sourceSprite = shared.sourceSprite;
    spec.targetSprite = shared.targetSprite;
    delete spec.sourceArt;
    delete spec.targetArt;
  }
  return spec;
}

function prompt(chapter) {
  const count = chapter.lessons.length;
  const width = count * 384;
  const lines = chapter.lessons.flatMap((r, i) => [
    `上排第${i + 1}格，仅一个可移动物件：${r.name}。${r.mode === 'dial' ? '圆形可旋转黄铜旋钮，清楚的指针朝正上方。' : ''}`,
    `下排第${i + 1}格，仅一个独立承接设施：${r.receiver}。${r.mode === 'dial' ? '圆形刻度仪底座，不含旋钮和指针，不画数字。' : '保留可看见的空槽，不预先装入上方物品。'}`,
  ]);
  return [
    `为《重启营地》第${chapter.number}章“${chapter.title}”绘制独立游戏物件素材。`,
    `最终图片为${width}×768像素，严格${count}列、2排，每格384×384像素。`,
    '透明背景RGBA PNG。各物件分开，不能互相接触；每格只有指定物件，中心对准格心，完整物件限制在格内中央280×280范围，四周至少52像素透明留白。',
    '格线只是排版指示，绝对不能画格线、分隔条、边框、编号。不要绘制场景、房间、背景、桌面地板、大面积投影、人物、文字、字母、数字、标签、水印。',
    '参考图只用于笔触和木材金属的画风，不复制参考图场景。三分之四俯视的温柔手绘游戏插画，木质和黄铜器具，冷青绿色阴影和柔和暖琥珀反光，真实轻微使用痕迹，清楚轮廓。不是摄影、3D、像素画或扁平图标。',
    '上排是能拿起来的物件，下排是对应接收器。上下成对物件用同一材质与视角，相对独立，无连线。所有纸张或铭牌表面空白，由游戏动态叠加文字。',
    ...lines,
    '请准确输出所有单独物件，不能合并格子，不能额外增加物件。透明的安全留白比画满重要。',
    '',
  ].join('\n');
}

const chapters = stories.map(story => {
  const ids = Object.keys(story.motives);
  if (designs[story.number]?.length !== ids.length) throw new Error('课程物件数量不符：' + story.number);
  return { id: story.id, number: story.number, title: story.title,
    lessons: ids.map((id, index) => recipe(story, id, index)) };
});
const manifests = { ccwu: [], '55520': [] };
for (const chapter of chapters) {
  if (sharedMapping) continue;
  const provider = chapter.number % 2 === 0 ? 'ccwu' : '55520';
  fs.mkdirSync(path.join(root, 'prompts'), { recursive: true });
  fs.writeFileSync(path.join(root, 'prompts', chapter.id + '.txt'), prompt(chapter));
  manifests[provider].push({ id: chapter.id, model: 'gpt-image-2.6',
    prompt_file: 'prompts/' + chapter.id + '.txt',
    image_file: ['../continuation/style-reference.webp'],
    size: chapter.lessons.length * 384 + 'x768', quality: 'high',
    background: 'transparent', output_format: 'png' });
}
for (const first of [26, 36, 46, 56, 66]) {
  write(path.join(storyRoot, 'objects', `${first}-${first + 9}.json`),
    chapters.filter(c => c.number >= first && c.number < first + 10));
}
for (const [provider, entries] of Object.entries(sharedMapping ? {} : manifests)) {
  write(path.join(root, 'batch-' + provider + '.json'), entries);
}
if (!sharedMapping) write(path.join(root, 'pilot.json'), manifests.ccwu.filter(e => ['batch_work', 'numpy_numeric_tools'].includes(e.id)));
console.log(`已编排${chapters.length}章、${chapters.reduce((n, c) => n + c.lessons.length, 0)}项物件操作。共享素材：${Boolean(sharedMapping)}。`);
