/** 地图、道路与章节叙事的数据契约。 */
import type { SpriteArt } from './contracts.js';
export interface FurniturePlacement {
  lesson: string; x: number; y: number; width: number; height: number;
  art: SpriteArt; object: SpriteArt; surface: [number, number];
  slot?: number;
}
export interface MapLandmark { x: number; y: number; width: number; art: SpriteArt; label: string }
export interface Point { x: number; y: number }
export type Edge = [number, number];
export interface MapArt {
  art: string; foreground?: string; overlay: string; start?: Point;
  points: Record<string, Point>; anchors: Record<string, Point>;
  nodes: Point[]; edges: Edge[];
  floor?: Point[][];
  furniture?: FurniturePlacement[];
  landmarks?: MapLandmark[];
}
export interface MapLayout extends MapArt {
  names: Record<string, string>; signAnchor?: Point;
  checkpoints?: Record<string, Point>;
}
export interface ChapterMap extends MapLayout {
  place: string; title: string; description: string;
  doneTitle: string; doneDescription: string;
}
export interface Homeward {
  open: string; after: string;
  motives: Record<string, string>;
  outcomes: Record<string, string>;
}
export interface StoryHandover { action: string; receipt: string }
export interface StoryScene {
  anchor: string; title: string; requires: string[];
  lines: [string, string][]; next?: string; finale?: boolean;
  onsite?: string | false;
  handover?: StoryHandover;
}
export interface ChapterStory extends Homeward {
  description: string;
  id: string; number: number; title: string; place: string;
  doneTitle: string; doneDescription: string; scenes: StoryScene[];
}
