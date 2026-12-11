import { $, button, element } from '../dom.js';
import { availableScenes } from '../chapters/maps.js';
import { placeContinuationMarkers } from './marker-layout.js';
import type { ChapterMap, Point, StoryScene } from '../shared/world.js';
import type { Chapter, SelectHandler } from '../shared/contracts.js';

/** 地图上的可选故事：走到物件旁打开对白，读完仍留在现场。 */
interface StoryWalker { awake: boolean; goTo(point: Point, label: string, arrive: () => void): unknown }
export class StoryEncounters {
  private walker: StoryWalker;
  private markers: HTMLElement;
  private dialog: HTMLDialogElement;
  private closeButton: HTMLButtonElement;
  private nextButton: HTMLButtonElement;
  private key?: string;
  private chapter?: string;
  private trigger: HTMLElement | null = null;
  private nextTarget: string | null = null;
  constructor(walker: StoryWalker, visit: SelectHandler) {
    this.walker = walker;
    this.markers = $('story-markers');
    this.dialog = $('story-dialog');
    this.closeButton = $('story-close');
    this.nextButton = $('story-next');
    this.closeButton.addEventListener('click', () => this.dialog.close());
    this.nextButton.addEventListener('click', () => {
      if (!this.nextTarget) return;
      this.trigger = null;
      this.dialog.close();
      visit(this.nextTarget);
    });
    this.dialog.addEventListener('close', () => {
      if (this.trigger?.isConnected) this.trigger.focus({ preventScroll: true });
    });
  }

  sync(chapter: Chapter, map: ChapterMap, completed: ReadonlySet<string>, minY = 0) {
    const scenes = availableScenes(chapter, completed);
    const key = JSON.stringify([chapter.id, scenes.map(story => story.title)]);
    if (key === this.key) return;
    if (this.dialog.open && chapter.id !== this.chapter) this.dialog.close();
    this.key = key;
    this.chapter = chapter.id;
    const occupied = new Map<string, number>();
    this.markers.replaceChildren(...scenes.map(story => {
      const at = map.anchors[story.anchor];
      const marker = button(story.title, 'story-marker', () => this.approach(story, map, marker));
      const index = occupied.get(story.anchor) || 0;
      occupied.set(story.anchor, index + 1);
      const direction = (at.x > 920 ? -1 : 1) * (index % 2 ? -1 : 1);
      marker.style.left = (at.x + direction * 104) + 'px';
      marker.style.top = (at.y - 60 - Math.floor(index / 2) * 38) + 'px';
      marker.dataset.story = story.anchor;
      if (story.finale) marker.dataset.finale = 'true';
      marker.classList.toggle('story-reply', story.requires.length > 0);
      marker.setAttribute('aria-haspopup', 'dialog');
      return marker;
    }));
    if (map.art.startsWith('/assets/continuation/')) {
      const nodes = [...this.markers.querySelectorAll<HTMLButtonElement>('.story-marker')];
      const positions = placeContinuationMarkers(nodes.map(node => ({
        anchor: node.dataset.story ?? '', width: node.offsetWidth, height: node.offsetHeight,
      })), map.anchors, minY);
      nodes.forEach((node, i) => {
        node.style.left = positions[i].x + 'px';
        node.style.top = positions[i].y + 'px';
      });
    }
  }

  approach(story: StoryScene, map: ChapterMap, marker: HTMLButtonElement) {
    const read = () => {
      if (!marker.isConnected || this.dialog.open) return;
      this.trigger = marker;
      $('scene-observation').hidden = true;
      $('story-location').textContent = map.names[story.anchor];
      $('story-title').textContent = story.title;
      $('story-lines').replaceChildren(...story.lines.map(([name, words]) => {
        const line = element('div', 'story-line');
        line.append(element('span', 'story-speaker', name), element('p', '', words));
        return line;
      }));
      this.nextTarget = story.next ? story.anchor : null;
      this.nextButton.textContent = story.next || '';
      this.nextButton.hidden = !this.nextTarget;
      this.closeButton.classList.toggle('secondary', !!this.nextTarget);
      this.closeButton.textContent = this.nextTarget ? '返回地图' : '继续探索';
      this.dialog.showModal();
      if (this.nextTarget) this.nextButton.focus({ preventScroll: true });
    };
    if (this.walker.awake) this.walker.goTo(map.points[story.anchor], map.names[story.anchor], read);
    else read();
  }
}
