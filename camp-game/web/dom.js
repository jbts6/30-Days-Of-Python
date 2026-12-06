/** 只以文本创建玩家可变内容。 */
export const $ = (id) => document.getElementById(id);

export function element(tag, className = "", text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

export function button(text, className, action) {
  const node = element("button", className, text);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

const shapes = {
  battery: "M8 5h8v15H8zM10 2h4v3M10 10h4m-2-2v4M10 16h4",
  antenna: "M12 20v-9m-4 9h8M7 5a7 7 0 0 0 0 10M17 5a7 7 0 0 1 0 10M10 8a3 3 0 0 0 0 4m4-4a3 3 0 0 1 0 4",
  check: "m5 12 4 4L19 6",
  slot: "M5 5h14v14H5zM9 9h6v6H9z",
  robot: "M5 6h14v11H5zM8 10h1m6 0h1M12 6V2M8 17v4m8-4v4M2 9v5m20-5v5M9 14h6",
};

export function icon(kind) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svg.namespaceURI, "path");
  path.setAttribute("d", shapes[kind] || shapes.slot);
  svg.append(path);
  return svg;
}

let toastTimer;
export function toast(message, error = false) {
  clearTimeout(toastTimer);
  $("toast").textContent = message;
  $("toast").classList.toggle("error", error);
  $("toast").hidden = false;
  toastTimer = setTimeout(() => { $("toast").hidden = true; }, 5500);
}
