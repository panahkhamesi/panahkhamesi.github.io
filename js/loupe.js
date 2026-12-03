import { photoPath } from "./markup.mjs";
import { $, $$, onFrame, rtl } from "./shared.js";

export function setupLoupe(content) {
  const pointer = matchMedia("(hover: hover) and (pointer: fine)");
  $("#loupe-help").hidden = false;
  $$("[data-loupe]").forEach((button, index) => {
    const { photo: id, point } = content.loupes[index];
    const [width] = content.photos[id];
    const variant = Math.min(width, 1600);
    const image = button.parentElement.querySelector("img");
    const lens = $(".lens", button.parentElement);
    let x = point[0], y = point[1], pinned = false, hovering = false;
    button.hidden = false;
    function show() {
      const display = image.getBoundingClientRect();
      const zoom = Math.max(1, Math.min(2, variant / display.width));
      const diameter = Math.min(display.width * .66, 165);
      lens.style.width = lens.style.height = `${diameter}px`;
      lens.style.left = `${x}%`;
      lens.style.top = `${y}%`;
      lens.style.backgroundImage = `url("${photoPath(content, id, variant, "webp")}")`;
      lens.style.backgroundSize = `${display.width * zoom}px ${display.height * zoom}px`;
      lens.style.backgroundPosition = `${diameter / 2 - x / 100 * display.width * zoom}px ${diameter / 2 - y / 100 * display.height * zoom}px`;
      lens.hidden = false;
      button.setAttribute("aria-pressed", "true");
    }
    function hide() {
      lens.hidden = true;
      button.setAttribute("aria-pressed", "false");
    }
    function pointAt(event) {
      const rect = button.getBoundingClientRect();
      x = Math.max(1, Math.min(99, (event.clientX - rect.left) / rect.width * 100));
      y = Math.max(1, Math.min(99, (event.clientY - rect.top) / rect.height * 100));
    }
    button.addEventListener("pointermove", onFrame((event) => {
      if (!hovering) return;
      pointAt(event);
      show();
    }));
    button.addEventListener("pointerenter", (event) => {
      if (!pointer.matches || event.pointerType !== "mouse") return;
      hovering = true;
      pointAt(event);
      show();
    });
    button.addEventListener("pointerleave", () => {
      hovering = false;
      if (!pinned) hide();
    });
    button.addEventListener("click", (event) => {
      if (event.detail && !hovering) pointAt(event);
      else if (!event.detail && !pinned) [x, y] = point;
      pinned = !pinned;
      if (pinned || hovering) show();
      else hide();
    });
    button.addEventListener("keydown", (event) => {
      const step = rtl() ? -6 : 6;
      const movement = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[event.key];
      if (event.key === "Escape") { pinned = false; hide(); }
      if (!movement) return;
      event.preventDefault();
      pinned = true;
      x = Math.max(1, Math.min(99, x + movement[0]));
      y = Math.max(1, Math.min(99, y + movement[1]));
      show();
    });
    button.addEventListener("blur", () => {
      pinned = false;
      if (!hovering) hide();
    });
  });
}

export function setupPair(portraits) {
  const section = $("#pair");
  const controls = $$("[data-portrait]", section);
  const pictures = $$("[data-pair-view]", section);
  const captions = $$("[data-pair-caption]", section);
  const pins = $$(".pin", section);
  const error = $("#pair-error", section);
  let selected = 0;
  let request = 0;

  function display(index) {
    selected = index;
    pictures.forEach((picture, i) => { picture.hidden = i !== index; });
    captions.forEach((caption, i) => { caption.hidden = i !== index; });
    controls.forEach((button) => button.setAttribute("aria-pressed", String(Number(button.dataset.portrait) === index)));
    pins.forEach((pin, i) => {
      const [x, y] = portraits[index].pins[i];
      pin.style.setProperty("--pin-x", x + "%");
      pin.style.setProperty("--pin-y", y + "%");
      pin.hidden = false;
    });
  }

  async function select(index) {
    const pending = ++request;
    error.hidden = true;
    if (index === selected) return;
    let image = $("img", pictures[index]);
    if (image.dataset.failed) {
      const replacement = image.cloneNode();
      delete replacement.dataset.failed;
      image.replaceWith(replacement);
      image = replacement;
    }
    image.loading = "eager";
    try {
      if (image.decode) await image.decode();
      if (pending === request) display(index);
    } catch {
      if (pending === request) {
        image.dataset.failed = "true";
        error.hidden = false;
      }
    }
  }

  controls.forEach((button) => button.addEventListener("click", () => select(Number(button.dataset.portrait))));
  display(0);
  $(".pair-choices", section).hidden = false;
}
