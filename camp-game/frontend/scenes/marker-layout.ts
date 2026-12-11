import type { Point } from '../shared/world.js';
interface MarkerSize { anchor: string; width: number; height: number }

/** 根据设备与标记尺寸计算互不遮挡的位置。 */
export function placeContinuationMarkers(markers: MarkerSize[], anchors: Record<string, Point>, minY = 0): Point[] {
  const facilityBoxes = Object.values(anchors).map(({ x, y }) => [x - 108, y - 20, x + 108, y + 66]);
  const boxes = [...facilityBoxes];
  const offsets = [[0, -62], [0, -114], [-100, -62], [100, -62], [-100, -114], [100, -114],
    [0, -164], [-165, -62], [165, -62], [0, 110], [-165, 60], [165, 60]];
  const area = (a: number[], b: number[]) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]))
    * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
  return markers.map(marker => {
    const at = anchors[marker.anchor];
    const width = (marker.width + 12) / 2;
    const height = (marker.height + 12) / 2;
    const candidates = offsets.map(([dx, dy]) => {
      const x = Math.max(width, Math.min(1200 - width, at.x + dx));
      const y = Math.max(minY + height, Math.min(840 - height, at.y + dy));
      const box = [x - width, y - height, x + width, y + height];
      return { x, y, box, overlap: boxes.reduce((total, other) => total + area(box, other), 0) };
    });
    const chosen = candidates.find(candidate => !candidate.overlap)
      || candidates.reduce((best, candidate) => candidate.overlap < best.overlap ? candidate : best);
    boxes.push(chosen.box);
    return { x: chosen.x, y: chosen.y };
  });
}
