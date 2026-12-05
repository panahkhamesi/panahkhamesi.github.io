import { photoPath } from "./markup.mjs";
import { $, $$, onFrame, rtl } from "./shared.js";

export function setupLoupe(content) {
  const pointer = matchMedia("(hover: hover) and (pointer: fine)");
  $("#touch-zoom-help").hidden = false;
  $$("[data-loupe]").forEach((button, index) => {
    const { photo: id, point } = content.loupes[index];
    const [width] = content.photos[id];
    const variant = Math.min(width, 1600);
    const image = button.parentElement.querySelector("img");
    const lens = $(".lens", button.parentElement);
    let x = point[0], y = point[1], pinned = false, hovering = false;
    let touchInput = false;
    let press;
    button.hidden = false;
    function show(aboveFinger = false) {
      const display = image.getBoundingClientRect();
      const zoom = Math.max(1, Math.min(2, variant / display.width));
      const diameter = Math.min(display.width * .75, 200);
      lens.style.width = lens.style.height = `${diameter}px`;
      lens.style.left = `${x}%`;
      lens.style.top = `${y}%`;
      if (aboveFinger) {
        const radius = diameter / 2;
        const center = (value, size) => Math.max(radius, Math.min(size - radius, value));
        lens.style.left = center(x / 100 * display.width, display.width) + "px";
        lens.style.top = center(y / 100 * display.height - radius * .85, display.height) + "px";
      }
      lens.style.backgroundImage = `url("${photoPath(content, id, variant, "webp")}"), url("${image.currentSrc || image.src}")`;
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
    function endPress() {
      if (!press) return;
      clearTimeout(press.timer);
      press = undefined;
      hide();
      window.removeEventListener("touchstart", checkFingers, true);
      window.removeEventListener("blur", endPress);
    }
    function checkFingers(event) {
      if (event.touches.length > 1) endPress();
    }
    button.addEventListener("pointerdown", (event) => { touchInput = event.pointerType === "touch"; });
    button.addEventListener("touchstart", (event) => {
      touchInput = true;
      if (event.touches.length !== 1) return;
      const finger = event.changedTouches[0];
      endPress();
      hovering = pinned = false;
      hide();
      pointAt(finger);
      press = { startX: finger.clientX, startY: finger.clientY, active: false };
      press.timer = setTimeout(() => {
        press.active = true;
        show(true);
      }, 280);
      window.addEventListener("touchstart", checkFingers, { capture: true, passive: true });
      window.addEventListener("blur", endPress);
    }, { passive: true });
    const drawTouch = onFrame(() => { if (press?.active) show(true); });
    button.addEventListener("touchmove", (event) => {
      if (!press) return;
      const finger = event.touches[0];
      if (!press.active) {
        if (Math.hypot(finger.clientX - press.startX, finger.clientY - press.startY) > 8) endPress();
        return;
      }
      if (!event.cancelable) { endPress(); return; }
      event.preventDefault();
      pointAt(finger);
      drawTouch();
    }, { passive: false });
    button.addEventListener("touchend", endPress, { passive: true });
    button.addEventListener("touchcancel", endPress, { passive: true });
    button.addEventListener("contextmenu", (event) => { if (touchInput) event.preventDefault(); });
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
      if (event.detail && touchInput) return;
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
      endPress();
      pinned = false;
      if (!hovering) hide();
    });
  });
}
