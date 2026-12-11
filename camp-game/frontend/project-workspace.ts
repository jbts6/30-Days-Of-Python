export interface Workspace { version: 1; files: Record<string, string>; commands: string; stdin: string }
export interface ProjectLimits { project?: { allowedFiles?: string[] } }
/** 多文件草稿只在存档边界序列化，界面始终编辑独立文件。 */
const encoder = new TextEncoder();
const own = (object: object, key: string) => Object.prototype.hasOwnProperty.call(object, key);
const object = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value);
const textFiles = (value: unknown): value is Record<string, string> => object(value) && Object.values(value).every(source => typeof source === 'string');

/** 读取完整草稿；容量错误另行提示，以保留尚未保存的编辑。 */
export function parseWorkspace(code: string): Workspace {
  let value: unknown;
  try { value = JSON.parse(code); }
  catch { throw new Error('项目草稿无法读取，请恢复示例后重新编辑。'); }
  if (!object(value) || value.version !== 1 || !textFiles(value.files)
    || Object.keys(value).sort().join(',') !== 'commands,files,stdin,version'
    || typeof value.commands !== 'string' || typeof value.stdin !== 'string') {
    throw new Error('项目草稿的版本或内容不完整，请恢复示例后重新编辑。');
  }
  return { version: 1, files: value.files, commands: value.commands, stdin: value.stdin };
}

/** 序列化全部文件、命令和输入，不截断尚未通过容量检查的内容。 */
export function serializeWorkspace(workspace: Workspace) {
  return JSON.stringify({ version: 1, files: workspace.files, commands: workspace.commands, stdin: workspace.stdin });
}

function validatePath(path: string) {
  if (typeof path !== 'string' || !path || path.length > 180) throw new Error('文件名需要填写，且不能超过 180 个字符。');
  if (/[\x00-\x1f\\:<>|?*"]/.test(path)) throw new Error('文件名包含不支持的字符，请使用相对路径。');
  const parts = path.split('/');
  if (parts.some(part => !part || part === '.' || part === '..' || /[ .]$/.test(part))) {
    throw new Error('文件路径不能越过项目目录，也不能包含空目录。');
  }
  if (parts.some(part => /^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\..*)?$/i.test(part))) {
    throw new Error('这个文件名由系统保留，请换一个名称。');
  }
  if (path.toLowerCase() === 'input.json' || parts[0].toLowerCase().startsWith('.camp-')) {
    throw new Error('input.json 和 .camp- 开头的文件由实验室提供，请换一个名称。');
  }
}

function textBytes(value: string, maximum: number, label: string) {
  if (typeof value !== 'string' || value.includes('\0') || !value.isWellFormed()) throw new Error(label + '含有无法保存的字符。');
  const bytes = encoder.encode(value).length;
  if (bytes > maximum) throw new Error(label + '不能超过 ' + maximum / 1024 + ' KiB，请缩短后再保存。');
  return bytes;
}

/** 校验公开课例限制和服务端一致的 UTF-8 容量边界。 */
export function validateWorkspace(workspace: Workspace, lesson: ProjectLimits = {}) {
  const names = Object.keys(workspace.files);
  if (names.length < 1 || names.length > 24) throw new Error('一个项目需要保留 1 至 24 个文件。');
  const seen = new Set();
  let total = 0;
  for (const path of names) {
    validatePath(path);
    const key = path.toLowerCase();
    if (seen.has(key)) throw new Error('文件名重复，大小写不同也会冲突。');
    if (lesson.project?.allowedFiles && !lesson.project.allowedFiles.includes(path)) throw new Error('这个文件不属于本课允许编辑的文件。');
    if (names.some(other => other !== path && (key.startsWith(other.toLowerCase() + '/') || other.toLowerCase().startsWith(key + '/')))) {
      throw new Error('文件与目录使用了同一个名称，请调整路径。');
    }
    seen.add(key);
    total += textBytes(workspace.files[path], 32 * 1024, '单个文件');
  }
  if (total > 96 * 1024) throw new Error('所有文件合计不能超过 96 KiB，请缩短后再保存。');
  textBytes(workspace.commands, 8 * 1024, '运行命令');
  textBytes(workspace.stdin, 8 * 1024, '标准输入');
  textBytes(serializeWorkspace(workspace), 256 * 1024, '项目草稿');
  return workspace;
}

/** 添加允许编辑的新文件，验证失败时不改变原草稿。 */
export function addProjectFile(workspace: Workspace, path: string, lesson: ProjectLimits) {
  if (own(workspace.files, path)) throw new Error('文件名重复，请切换到已有文件。');
  const files = { ...workspace.files, [path]: '' };
  validateWorkspace({ ...workspace, files }, lesson);
  workspace.files = files;
}

/** 删除一个文件，同时保留至少一个可编辑文件。 */
export function removeProjectFile(workspace: Workspace, path: string) {
  if (!own(workspace.files, path)) return;
  if (Object.keys(workspace.files).length === 1) throw new Error('项目至少需要保留一个文件。');
  delete workspace.files[path];
}
