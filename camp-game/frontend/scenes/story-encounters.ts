import { $, button, element } from '../dom.js';
import { availableScenes } from '../chapters/maps.js';
import { placeContinuationMarkers } from './marker-layout.js';
import { actorsForScenes } from './story-actors.js';
import { groundTarget } from '../navigation.js';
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
  private generation?: string;
  private trigger: HTMLElement | null = null;
  private nextTarget: string | null = null;
  private handover?: () => void;
  private receipts = new Set<string>();
  constructor(walker: StoryWalker, visit: SelectHandler) {
    this.walker = walker;
    this.markers = $('story-markers');
    this.dialog = $('story-dialog');
    this.closeButton = $('story-close');
    this.nextButton = $('story-next');
    this.closeButton.addEventListener('click', () => this.dialog.close());
    this.nextButton.addEventListener('click', () => {
      if (this.handover) return this.handover();
      if (!this.nextTarget) return;
      this.trigger = null;
      this.dialog.close();
      visit(this.nextTarget);
    });
    this.dialog.addEventListener('close', () => {
      if (this.trigger?.isConnected) this.trigger.focus({ preventScroll: true });
    });
  }

  sync(chapter: Chapter, map: ChapterMap, completed: ReadonlySet<string>, generation: string, minY = 0) {
    const scenes = availableScenes(chapter, completed);
    const key = JSON.stringify([generation, chapter.id, scenes.map(story => story.title)]);
    if (key === this.key) return;
    if (this.dialog.open && (chapter.id !== this.chapter || generation !== this.generation)) this.dialog.close();
    this.key = key;
    this.chapter = chapter.id;
    this.generation = generation;
    const delivery = scenes.find(scene => scene.handover);
    const received = delivery && this.hasReceipt(this.receiptKey(delivery));
    $('map-stage').classList.toggle('story-delivered', Boolean(received));
    const actors = actorsForScenes(scenes);
    const occupied = new Map<string, number>();
    this.markers.replaceChildren(...scenes.map(story => {
      const at = map.anchors[story.anchor];
      const actor = actors.get(story);
      const receiptKey = this.receiptKey(story);
      const point = map.points[story.anchor];
      const index = occupied.get(story.anchor) || 0;
      occupied.set(story.anchor, index + 1);
      const direction = (at.x > 920 ? -1 : 1) * (index % 2 ? -1 : 1);
      const actorPosition = actor ? {
        x: Math.max(72, Math.min(1128, at.x + direction * 132)),
        y: point.y,
      } : null;
      const destination = actorPosition ? groundTarget({ x: actorPosition.x - direction * 62, y: actorPosition.y + 18 }, 55) ?? point : point;
      const marker = button(actor?.name ?? story.title, actor ? 'story-person' : 'story-marker',
        () => this.approach(story, map, marker, receiptKey, destination, actor?.name));
      marker.style.left = (actorPosition?.x ?? at.x + direction * 104) + 'px';
      marker.style.top = (actorPosition?.y ?? at.y - 60 - Math.floor(index / 2) * 38) + 'px';
      if (actor) {
        const figure = element('span', 'story-portrait');
        figure.style.backgroundPosition = (actor.portrait % 3) * 50 + '% ' + Math.floor(actor.portrait / 3) * 50 + '%';
        marker.replaceChildren(figure, element('span', 'story-person-name', actor.name));
        marker.dataset.actor = actor.name;
        marker.setAttribute('aria-label', '与' + actor.name + '交谈 · ' + story.title);
      } else {
        marker.dataset.title = story.title;
        marker.setAttribute('aria-label', story.title);
      }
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

  private approach(story: StoryScene, map: ChapterMap, marker: HTMLButtonElement, receiptKey: string, destination: Point, actor?: string) {
    const read = () => {
      if (!marker.isConnected || this.dialog.open) return;
      this.trigger = marker;
      $('scene-observation').hidden = true;
      $('story-location').textContent = map.names[story.anchor];
      $('story-title').textContent = story.title;
      const lines = $('story-lines');
      lines.replaceChildren(...story.lines.map(([name, words]) => {
        const line = element('div', 'story-line');
        line.append(element('span', 'story-speaker', name), element('p', '', words));
        return line;
      }));
      this.nextTarget = story.next ? story.anchor : null;
      this.handover = undefined;
      this.dialogActions(story.next);
      const handover = story.handover;
      if (handover) {
        const receipt = element('p', 'story-line story-receipt');
        receipt.setAttribute('role', 'status');
        lines.append(receipt);
        if (this.hasReceipt(receiptKey)) {
          receipt.textContent = handover.receipt;
        } else {
          this.dialogActions(handover.action);
          this.handover = () => {
            this.receipts.add(receiptKey);
            $('map-stage').classList.add('story-delivered');
            try { localStorage.setItem(receiptKey, '1'); } catch { /* 当前会话内仍可回看。 */ }
            this.handover = undefined;
            this.dialogActions();
            this.closeButton.focus({ preventScroll: true });
            receipt.textContent = handover.receipt;
            receipt.scrollIntoView({ block: 'nearest' });
          };
        }
      }
      this.dialog.showModal();
      if (!this.nextButton.hidden) this.nextButton.focus({ preventScroll: true });
    };
    if (this.walker.awake) this.walker.goTo(destination, actor ? actor + '身边' : map.names[story.anchor], read);
    else read();
  }

  private receiptKey(story: StoryScene) {
    return 'camp-story:' + JSON.stringify([this.generation, this.chapter, story.anchor]);
  }

  private hasReceipt(key: string) {
    if (this.receipts.has(key)) return true;
    try { return localStorage.getItem(key) === '1'; } catch { return false; }
  }

  private dialogActions(action?: string) {
    this.nextButton.textContent = action ?? '';
    this.nextButton.hidden = !action;
    this.closeButton.classList.toggle('secondary', !!action);
    this.closeButton.textContent = action ? '返回地图' : '继续探索';
  }
}
