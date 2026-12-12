import { element } from '../dom.js';
import type { SpritePicture } from './sprite-view.js';

/** 只在经过某个落点时判断对错。反馈和预览不参与命中测试。 */
export function dropPreview(targets: HTMLElement[], picture: SpritePicture, problem: (slot: number) => string,
  feedback: (message: string, error: boolean) => void) {
  const art = picture.cloneNode(true) as SpritePicture;
  art.setAttribute('class', 'drop-preview');
  art.setAttribute('aria-hidden', 'true');
  const cue = element('span', 'drop-prompt');
  let previous: HTMLElement | undefined;
  function clear() {
    if (previous) delete previous.dataset.drop;
    previous = undefined;
    art.remove();
    cue.remove();
    for (const node of targets) node.classList.remove('drop-candidate');
  }
  function hover(index: number, ghost: SpritePicture) {
    clear();
    for (const node of targets) node.classList.add('drop-candidate');
    ghost.classList.add('cf-drag-ghost');
    ghost.classList.toggle('cf-snapped', index >= 0);
    if (index < 0) return feedback('已拿起，拖到框内再松手。', false);
    const reason = problem(index);
    previous = targets[index];
    previous.dataset.drop = reason ? 'reject' : 'accept';
    cue.textContent = reason ? reason.startsWith('先放入') ? '顺序不对' : '位置不对' : '松手放入';
    previous.append(art, cue);
    feedback(reason || '松手放入', !!reason);
  }
  return { hover, clear };
}
