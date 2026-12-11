import { errorMessage } from './shared/errors.js';
import type { Artifact, ProjectResult } from './shared/contracts.js';
/** 有界图片产物展示；地址仅在当前结果可见期间保留。 */
import { $, element } from './dom.js';
const MIME = new Set(['image/png', 'image/jpeg', 'image/webp']);
const IMAGE_LIMIT = 1000000;

function signature(bytes: Uint8Array, mime: string) {
  if (mime === 'image/png') return [137, 80, 78, 71, 13, 10, 26, 10].every((value, i) => bytes[i] === value);
  if (mime === 'image/jpeg') return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  return String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP';
}

/** 对声明长度、解码长度及格式头三重校验，拒绝可执行格式。 */
export function decodeImageArtifact(artifact: Artifact) {
  if (!MIME.has(artifact?.mime)) throw new Error('图片格式不支持，仅可查看 PNG、JPEG 或 WebP。');
  if (!Number.isInteger(artifact.bytes) || artifact.bytes < 1 || artifact.bytes >= IMAGE_LIMIT) throw new Error('每张图片必须小于 1,000,000 字节，请降低尺寸后重新生成。');
  if (typeof artifact.data !== 'string' || artifact.data.length > 4 * Math.ceil((IMAGE_LIMIT - 1) / 3) || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(artifact.data)) {
    throw new Error('图片内容无法读取，请重新运行生成。');
  }
  let raw;
  try { raw = atob(artifact.data); }
  catch { throw new Error('图片内容无法读取，请重新运行生成。'); }
  if (raw.length >= IMAGE_LIMIT || raw.length !== artifact.bytes) throw new Error('图片的实际大小与记录不符，无法显示。');
  const bytes = Uint8Array.from(raw, char => char.charCodeAt(0));
  if (!signature(bytes, artifact.mime)) throw new Error('图片内容与格式不符，无法显示。');
  return new Blob([bytes], { type: artifact.mime });
}

export class ProjectResults {
  urls: string[];
  project: ProjectResult | null;

  constructor() { this.urls = []; this.project = null; }

  /** 切课、编辑或重新运行时清理上一组图片。 */
  clear() {
    for (const url of this.urls) URL.revokeObjectURL(url);
    this.urls = [];
    this.project = null;
    $('project-artifacts').replaceChildren();
    $('project-artifact-message').textContent = '';
    $('project-results').hidden = true;
  }

  /** 展示最多两张真实产物；所有文件名与错误均按纯文本处理。 */
  render(project: ProjectResult | null | undefined) {
    if (this.project === project) return;
    this.clear();
    if (!project || !Array.isArray(project.artifacts) || !project.artifacts.length) return;
    this.project = project;
    $('project-results').hidden = false;
    const errors = project.artifacts.length > 2 ? ['一次最多查看 2 张图片，其余产物未显示。'] : [];
    for (const artifact of project.artifacts.slice(0, 2)) {
      try { this.appendImage(artifact); }
      catch (error) { errors.push((artifact?.path || '图片') + '：' + errorMessage(error)); }
    }
    $('project-artifact-message').textContent = errors.join('\n');
  }

  appendImage(artifact: Artifact) {
    const blob = decodeImageArtifact(artifact);
    const url = URL.createObjectURL(blob);
    this.urls.push(url);
    const details = element('details', 'project-artifact');
    details.open = true;
    const caseNumber = /^case-([0-9]+)$/.exec(artifact.case_id || '')?.[1];
    const title = (caseNumber ? '第 ' + caseNumber + ' 组 · ' : '') + String(artifact.path || '生成的图片');
    details.append(element('summary', '', title + ' · ' + Math.ceil(blob.size / 1024) + ' KiB'));
    const image = element('img');
    image.src = url;
    image.alt = '本次运行生成的 ' + title;
    image.addEventListener('error', () => { image.hidden = true; $('project-artifact-message').textContent = title + '：图片无法解码，请重新生成。'; });
    const link = element('a', 'project-image-link', '单独查看图片');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const download = element('a', 'project-image-link', '下载图片');
    download.href = url;
    download.download = String(artifact.path || '生成的图片').split('/').at(-1) || '生成的图片';
    details.append(image, link, download);
    $('project-artifacts').append(details);
  }
}
