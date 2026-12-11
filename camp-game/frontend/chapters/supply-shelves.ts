/** 原画物件在三格货架上的有界排列。 */
const shelves = [
  { good: '饮水', art: 'water', x: 376, width: 104, itemWidth: 14, itemHeight: 36 },
  { good: '干粮', art: 'food', x: 493, width: 90, itemWidth: 17, itemHeight: 33 },
  { good: '绷带', art: 'bandage', x: 595, width: 91, itemWidth: 16, itemHeight: 28 },
];

/** 生成最多十二件用品的独立图层，保留木架的空间与阴影。 */
export function supplyShelves() {
  return shelves.map(({ good, art, x, width, itemWidth, itemHeight }, shelfIndex) => {
    const items = Array.from({ length: 12 }, (_, index) => {
      const column = index % 6, row = Math.floor(index / 6);
      const left = x + 1 + column * (width - itemWidth - 2) / 5;
      const top = (row ? 274 : 212) - itemHeight;
      return '<image class="supply-stock-item" data-supply-unit="' + index
        + '" href="/assets/supply-' + art + '.webp" x="' + left.toFixed(1) + '" y="' + top
        + '" width="' + itemWidth + '" height="' + itemHeight
        + '" style="--scatter-x:' + ((index % 3 - 1) * 3) + 'px;--scatter-y:' + ((index + shelfIndex) % 3 * -2)
        + 'px;--scatter-angle:' + ((index % 2 ? 1 : -1) * 8) + 'deg" hidden/>';
    }).join('');
    const center = x + width / 2;
    return '<g class="supply-shelf" data-supply-good="' + good + '">'
      + '<rect class="supply-shelf-light" x="' + x + '" y="167" width="' + width + '" height="110" rx="3"/>'
      + items + '<rect class="supply-stock-tag" x="' + (center - 28) + '" y="288" width="56" height="17" rx="2"/>'
      + '<text data-supply-count role="button" tabindex="0" x="' + center + '" y="300" text-anchor="middle">' + good + '</text></g>';
  }).join('');
}

/** 数量与物件一一对应；过期运行由上游先行过滤。 */
export function paintSupplyShelves(display: { stock: Record<string, number>; organized: boolean }, selected: string | null) {
  for (const shelf of document.querySelectorAll<SVGElement>('[data-supply-good]')) {
    const good = shelf.dataset.supplyGood!, count = display.stock[good];
    shelf.classList.toggle('selected', good === selected);
    shelf.classList.toggle('organized', display.organized);
    shelf.dataset.count = String(count);
    shelf.querySelector('[data-supply-count]')!.textContent = good + ' · ' + count;
    for (const item of shelf.querySelectorAll<SVGElement>('[data-supply-unit]')) {
      item.toggleAttribute('hidden', Number(item.dataset.supplyUnit) >= count);
    }
  }
}
