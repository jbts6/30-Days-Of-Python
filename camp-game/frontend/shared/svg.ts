/** 创建营地示意图节点；只写属性和文本，不解释 HTML。 */
export function svgNode<K extends keyof SVGElementTagNameMap>(
  tag: K, attributes: Record<string, string | number> = {}, text?: string | number,
): SVGElementTagNameMap[K] {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  if (text !== undefined) node.textContent = String(text);
  return node;
}

type LampGlow = { x: number; y: number; rx: number; ry: number };

/** 在地图原有的灯下叠加暖色壁光或地面光。 */
export function lampGlow(lamps: readonly LampGlow[]) {
  return `
    <defs>
      <radialGradient id="scene-lamp-light" fy="20%">
        <stop stop-color="#ffe4a7" stop-opacity=".42"/>
        <stop offset=".48" stop-color="#f4b862" stop-opacity=".18"/>
        <stop offset="1" stop-color="#e69c4d" stop-opacity="0"/>
      </radialGradient>
    </defs>` + lamps.map(({ x, y, rx, ry }) =>
    `<ellipse class="scene-lamp-glow" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#scene-lamp-light)" stroke="none"/>`).join('');
}
