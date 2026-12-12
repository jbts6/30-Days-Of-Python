import type { SupplyState } from '../shared/contracts.js';
/** 补给可以拿起来放进纸箱，箱内物件与当前试配条件保持一致。 */
import { button, element, icon } from "../dom.js";
import { bindObjectDrop, objectPicture } from "../object-drop.js";
import { GOODS } from "./supply-data.js";

const pictures: Record<string, string> = { 饮水: "water", 干粮: "food", 绷带: "bandage" };
const goodPicture = (name: string, cls: string) => objectPicture("/assets/supply-" + pictures[name] + ".webp", cls);
const boxPicture = (cls: string) => objectPicture("/assets/objects/parcel.webp", cls);

/** 制作试配、交接用的共用实物操作区。 */
export class SupplyPacking {
  root!: HTMLDivElement;
  box!: HTMLDivElement;
  contents!: HTMLDivElement;
  caption!: HTMLParagraphElement;
  private readonly status = element('span', 'pack-feedback');
  items!: ReturnType<SupplyPacking["makeItem"]>[];
  constructor(place: (name: string) => Promise<unknown>, remove: (name: string) => void) {
    this.root = element("div", "pack-interaction");
    const stock = element("div", "pack-stock");
    this.box = element("div", "pack-box");
    this.contents = element("div", "pack-contents");
    this.caption = element("p", "caption pack-caption");
    this.caption.setAttribute("role", "status");
    this.box.append(boxPicture("pack-back"), this.contents, boxPicture("pack-front"));
    this.items = GOODS.map((name, index) => this.makeItem(name, index, () => place(name), () => remove(name)));
    stock.append(...this.items.map(item => item.root));
    this.status.setAttribute('role', 'status');
    this.root.append(stock, this.box, this.caption, this.status);
  }

  private makeItem(name: string, index: number, place: () => Promise<unknown>, remove: () => void) {
    const root = element("div", "pack-item");
    const quantity = element("div", "pack-quantity");
    const minus = button("−", "supply-choice", remove);
    const count = element("output");
    const plus = button("+", "supply-choice", place);
    minus.id = "supply-remove-" + index;
    plus.id = "supply-add-" + index;
    minus.setAttribute("aria-label", "从包裹取出一份" + name);
    plus.setAttribute("aria-label", "向包裹放入一份" + name);
    count.setAttribute("aria-label", name + "数量");
    quantity.append(minus, count, plus);

    const source = element("button", "pack-good object-source");
    source.type = "button";
    source.setAttribute("aria-label", "放入一份" + name);
    const picture = goodPicture(name, "pack-good-art");
    source.append(picture, element("span", "", name));
    const feedback = (text: string, error: boolean) => {
      this.status.textContent = text;
      this.status.classList.toggle('cf-error', error);
    };
    bindObjectDrop(source, picture, this.box, async () => {
      if (source.disabled || this.root.hasAttribute('aria-busy')) return;
      this.root.setAttribute('aria-busy', 'true');
      feedback('正在装箱…', false);
      try {
        if (await place()) {
          feedback(name + '已放入', false);
          this.status.prepend(icon('check'));
        } else feedback('这次没有保存成功，请重新放入。', true);
      } finally { this.root.removeAttribute('aria-busy'); }
    }, feedback);
    root.append(quantity, source);
    return { root, source, name, minus, count, plus };
  }

  render(id: string, state: SupplyState) {
    this.root.hidden = !["packing", "handover"].includes(id);
    if (this.root.hidden) return;
    const handover = id === "handover";
    if (!this.root.hasAttribute('aria-busy')) this.status.replaceChildren();
    this.root.toggleAttribute("data-manifest", handover);
    this.caption.hidden = false;
    const counts = handover ? state.manifest : { [state.requested_item]: state.quantity };
    const singleItem = Object.keys(counts).length === 1;
    for (const { source, name, minus, count, plus } of this.items) {
      const amount = counts[name] || 0;
      const label = amount + "份";
      source.disabled = amount === 3;
      plus.disabled = source.disabled;
      minus.disabled = amount === 0 || (amount === 1 && singleItem);
      if (count.textContent !== label) count.textContent = label;
    }
    const label = "箱内：" + Object.entries(counts).map(([name, count]) => name + " " + count + " 份").join("、");
    if (this.caption.textContent === label) return;
    this.caption.textContent = label;
    this.contents.replaceChildren(...Object.entries(counts).flatMap(([name, count]) =>
      Array.from({ length: count }, () => goodPicture(name, "pack-unit"))));
  }
}
