import { $, $$, reduced } from "./shared.js";

export function setupPair(portraits) {
  const section = $("#pair");
  const controls = $$("[data-portrait]", section);
  const pictures = $$("[data-pair-view]", section);
  const captions = $$("[data-pair-caption]", section);
  const pins = $$(".pin", section);
  const error = $("#pair-error", section);
  const views = $("#pair-views", section);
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
    if (index === selected) {
      views.removeAttribute("aria-busy");
      return;
    }
    views.setAttribute("aria-busy", "true");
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
      if (pending === request) {
        display(index);
        if (!reduced.matches) pictures[index].animate([{ opacity: .8 }, { opacity: 1 }], 160);
      }
    } catch {
      if (pending === request) {
        image.dataset.failed = "true";
        error.hidden = false;
      }
    } finally {
      if (pending === request) views.removeAttribute("aria-busy");
    }
  }

  controls.forEach((button) => button.addEventListener("click", () => select(Number(button.dataset.portrait))));
  display(0);
  $(".pair-choices", section).hidden = false;
}
