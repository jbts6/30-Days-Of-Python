/** 可触摸的场景物件。 */
import { $, button, element, requiredNode } from './dom.js';
import { sceneryFiles, sceneryView } from './scenes/story-scenery.js';
import { silhouettes } from './scene-silhouettes.js';
import { objects, type PropAction } from './scenes/props-catalog.js';
import type { SelectHandler } from './shared/contracts.js';
import type { FurniturePlacement, MapLandmark } from './shared/world.js';
import { furnitureView, furniturePages, landmarkView } from './scene-furniture.js';
export { StoryEncounters } from './scenes/story-encounters.js';

function sprite(key: string, coordinates: [number, number][], chapter: string, label: string, action: PropAction, onClick: () => void) {
  const xs = coordinates.map(([x]) => x), ys = coordinates.map(([, y]) => y);
  const x = Math.min(...xs), y = Math.min(...ys);
  const node = button('', 'scene-prop', onClick);
  node.dataset.prop = key;
  node.setAttribute('aria-label', label);
  node.title = label;
  if (action.foreground) node.classList.add('foreground');
  if (action.notice) node.id = 'supply-board';
  Object.assign(node.style, { left: x + 'px', top: y + 'px',
    width: (Math.max(...xs) - x + 1) + 'px', height: (Math.max(...ys) - y + 1) + 'px' });
  const art = element('span', 'scene-prop-art');
  Object.assign(art.style, {
    backgroundImage: 'url("/assets/' + chapter + '-props.webp")',
    backgroundPosition: '-' + x + 'px -' + y + 'px',
    clipPath: 'polygon(' + coordinates.map(([a, b]) => (a - x) + 'px ' + (b - y) + 'px').join(',') + ')',
  });
  node.append(art);
  return node;
}

function terrain(chapter: string, fallback: string) {
  return objects[chapter]?.length ? "/assets/" + chapter + "-terrain.webp" : fallback;
}

/** 在换图前解码地形和精灵，避免显示一帧空地图。 */
export function prepareScene(chapter: string, fallback: string, furniture: FurniturePlacement[] = [], landmarks: MapLandmark[] = []) {
  const files = [terrain(chapter, fallback), ...sceneryFiles(chapter)];
  if (objects[chapter]?.length) files.push("/assets/" + chapter + "-props.webp");
  files.push(...furniturePages(furniture, landmarks));
  return Promise.all([...new Set(files)].map(src => {
    const image = new Image();
    image.src = src;
    return image.decode();
  })).catch(() => { throw new Error("地图图片暂时加载不到，请重试。"); });
}

/** 安装独立的精灵和放在物件轮廓上的可访问控件。 */
export function mountScene(chapter: string, fallbackArt: string, visit: SelectHandler, wardrobe: () => void, furniture: FurniturePlacement[] = [], landmarks: MapLandmark[] = []) {
  const props = objects[chapter] || [];
  const observation = $('scene-observation');
  const stage = $('map-stage');
  const art = terrain(chapter, fallbackArt);
  observation.hidden = true;
  stage.classList.toggle('has-scene-props', props.length > 0);
  stage.style.setProperty('--map-terrain', 'url("' + art + '")');
  requiredNode<HTMLImageElement>(stage, '.camp-art').src = art;
  $('scene-props').replaceChildren(sceneryView(chapter), ...props.map(([key, label, action]) =>
    sprite(key, silhouettes[chapter][key], chapter, label, action, () => {
      if (action.notice) return;
      if (action.wardrobe) return wardrobe();
      if (action.target) {
        observation.hidden = true;
        visit(action.target);
        return;
      }
      if (action.sign) return inspectCampSign();
      if (action.note) noteScene(action.note);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $('scene-props').querySelector('[data-prop="' + key + '"] .scene-prop-art')
          ?.animate([{ filter: 'brightness(1.17)', transform: 'skewX(-1.5deg)' },
            { filter: 'brightness(1)', transform: 'skewX(0)' }], { duration: 420, easing: 'ease-out' });
      }
    })));
  $('scene-props').append(...landmarks.map(landmarkView), ...furniture.map(furnitureView));
}

/** 读木路牌和挂在它上面的广播牌。 */
export function inspectCampSign() {
  noteScene('木路牌上写着「' + $('camp-sign-name').textContent + '」。'
    + ($('camp-sign-welcome').hidden ? '在广播小屋写好的欢迎词，会挂在这里。' : $('camp-sign-welcome').textContent));
}

/** 在场景底部反馈观察内容，不覆盖当前的代码任务。 */
export function noteScene(message: string) {
  const observation = $('scene-observation');
  observation.hidden = false;
  observation.textContent = message;
}
