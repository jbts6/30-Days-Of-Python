import type { Material, SaveSnapshot } from './shared/contracts.js';
import { requiredNode } from './dom.js';
/** 维修台展示独立零件、真实安装口和装好后的物件。 */
import { element } from "./dom.js";
import { bindObjectDrop, objectPicture } from "./object-drop.js";

const visuals: Record<string, [string, string]> = {
  robot_battery: ["battery", "battery-bay"],
  cell_a: ["battery", "lamp-bay"],
  cell_b: ["battery", "lamp-bay"],
  antenna: ["antenna", "radio-jack"],
  greenhouse_sensor: ["sensor", "sensor-mount"],
};
const art = (name: string) => "/assets/objects/" + name + ".webp";

/** 创建可拖放的维修台；装好的零件在编程时仍显示在设备上。 */
export function materialBoard(materials: Material[], target: string, save: SaveSnapshot, fit: ((item: string) => unknown) | null, complete = false) {
  const board = element("div", complete ? "fit-board fit-complete" : "fit-board");
  if (!complete) board.append(element("h3", "", "手边的零件"),
    element("h3", "", target === "robot" ? "小灯身上" : "安装位置"));
  let busy = false;
  const slots: HTMLElement[] = [];
  const status = element('p', 'fit-feedback');
  status.setAttribute('role', 'status');
  const feedback = (text: string, error: boolean) => {
    status.textContent = text;
    status.classList.toggle('cf-error', error);
  };
  for (const material of materials) {
    const installed = save.installed.includes(target + ":" + material.id);
    const [part, bay] = visuals[material.id];
    const slot = slotCard(material, part, bay, installed);
    if (!complete) {
      slots.push(slot);
      const source = partCard(material, part, installed);
      board.append(source, slot);
      if (fit && source instanceof HTMLButtonElement) bindObjectDrop(source, requiredNode<HTMLImageElement>(source, 'img'), slot, async () => {
        if (busy || !board.isConnected) return;
        busy = true;
        board.setAttribute("aria-busy", "true");
        feedback('正在安装…', false);
        try {
          if (!await fit(material.id)) feedback('安装未保存，请再试一次。', true);
        }
        finally { busy = false; board.removeAttribute("aria-busy"); }
      }, feedback, slots);
    } else board.append(slot);
  }
  if (!complete) board.append(status);
  return board;
}

function partCard(material: Material, artName: string, installed: boolean) {
  const node = element(installed ? "div" : "button", installed ? "fit-card fit-used" : "fit-card fit-part object-source");
  if (node instanceof HTMLButtonElement) {
    node.type = "button";
    node.id = "part-" + material.id;
    node.setAttribute("aria-label", "安装" + material.name);
    node.append(objectPicture(art(artName), "fit-piece " + material.id));
  } else node.append(element("span", "fit-piece fit-empty"));
  node.append(cardCopy(material.name, installed ? "已装到设备上" : material.detail));
  return node;
}

function slotCard(material: Material, part: string, bay: string, installed: boolean) {
  const node = element("div", "fit-card fit-slot" + (installed ? " fit-installed" : ""));
  node.id = "slot-" + material.id;
  const socket = element("div", "fit-socket socket-" + bay);
  socket.append(objectPicture(art(bay), "fit-bay"));
  if (installed) socket.append(objectPicture(art(part), "fit-seated " + material.id));
  node.append(socket, cardCopy(material.slot, installed ? "已装好" : "拖到这里"));
  return node;
}

function cardCopy(title: string, detail: string) {
  const label = element("span", "fit-label");
  label.append(element("strong", "", title), element("small", "", detail));
  return label;
}
