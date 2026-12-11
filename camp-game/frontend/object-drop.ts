/** 物件跟随指针；只有落进指定区域时才执行放入。 */
export function bindObjectDrop(source: HTMLButtonElement, picture: HTMLImageElement, target: HTMLElement, place: () => void) {
  let press: { id: number; x: number; y: number } | null = null;
  let ghost: HTMLImageElement | null = null;
  let suppressClick = false;
  const over = (event: PointerEvent) => target.contains(document.elementFromPoint(event.clientX, event.clientY));
  const moved = (event: PointerEvent) => !!press && Math.hypot(event.clientX - press.x, event.clientY - press.y) >= 6;
  const clear = () => {
    ghost?.remove();
    ghost = null;
    press = null;
    source.classList.remove("object-held");
    target.classList.remove("object-target", "object-over");
  };

  source.addEventListener("pointerdown", event => {
    if (source.disabled || !event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    press = { id: event.pointerId, x: event.clientX, y: event.clientY };
    source.setPointerCapture(event.pointerId);
  });

  source.addEventListener("pointermove", event => {
    if (press?.id !== event.pointerId || (!ghost && !moved(event))) return;
    if (!ghost) {
      ghost = picture.cloneNode() as HTMLImageElement;
      ghost.classList.add("object-ghost");
      ghost.setAttribute("aria-hidden", "true");
      const bounds = picture.getBoundingClientRect();
      ghost.style.width = bounds.width + "px";
      ghost.style.height = bounds.height + "px";
      source.after(ghost);
      source.classList.add("object-held");
      target.classList.add("object-target");
    }
    ghost.style.left = event.clientX + "px";
    ghost.style.top = event.clientY + "px";
    target.classList.toggle("object-over", over(event));
  });

  source.addEventListener("pointerup", event => {
    if (press?.id !== event.pointerId) return;
    const dragged = Boolean(ghost) || moved(event);
    const placed = dragged && over(event);
    suppressClick = dragged;
    clear();
    if (placed) place();
  });

  source.addEventListener("lostpointercapture", clear);
  source.addEventListener("pointercancel", clear);
  source.addEventListener("click", event => {
    if (!suppressClick || !event.detail) place();
    suppressClick = false;
  });
}

/** 创建拖放用的物件图，避免与浏览器自带的图像拖动冲突。 */
export function objectPicture(url: string, className = "") {
  const img = document.createElement("img");
  Object.assign(img, { src: url, className, alt: "", draggable: false });
  return img;
}
