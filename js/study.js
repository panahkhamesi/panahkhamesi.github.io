"use strict";

const { stops, sources, previewDir } = JSON.parse(document.getElementById("study-data").textContent);
const osd = window.OpenSeadragon;
try {
  const theme = localStorage.getItem("panah-khamesi-theme");
  if (["dark", "light"].includes(theme)) document.documentElement.dataset.theme = theme;
} catch {}
if (osd && osd.supportsCanvas) setupStudy();

function setupStudy() {
  const get = (id) => document.getElementById(id);
  const links = [...document.querySelectorAll("[data-view]")];
  const canvas = get("study-canvas");
  const stage = canvas.parentElement;
  const poster = get("study-poster");
  const pins = get("study-pins");
  const error = get("study-error");
  const zoomIn = get("zoom-in");
  const zoomOut = get("zoom-out");
  const fit = get("fit-view");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let current, activePhoto, viewer, ready = false;

  function frame(immediate) {
    const item = viewer.world.getItemAt(0);
    if (!item) return;
    if (!current.region) {
      viewer.viewport.goHome(immediate);
    } else {
      const [x, y, w, h] = current.region;
      const { width, height } = sources[current.photo];
      const rect = item.imageToViewportRectangle(x * width, y * height, w * width, h * height);
      viewer.viewport.fitBoundsWithConstraints(rect, immediate);
    }
  }

  function updateControls() {
    const vp = viewer?.viewport;
    const zoom = ready ? vp.getZoom(true) : 0;
    zoomIn.disabled = !ready || zoom >= vp.getMaxZoom() * 0.995;
    zoomOut.disabled = !ready || zoom <= vp.getMinZoom() * 1.005;
    fit.disabled = !ready;
    get("zoom-reading").textContent = ready ? (zoom / vp.getHomeZoom()).toFixed(1) + "×" : "";
  }

  function positionPins() {
    pins.hidden = !ready || current !== stops[0];
    if (pins.hidden) return;
    const item = viewer.world.getItemAt(0);
    const { width, height } = sources[current.photo];
    const vp = viewer.viewport;
    const size = vp.getContainerSize();
    for (const [i, button] of [...pins.children].entries()) {
      const [x, y] = stops[i + 1].pin;
      const point = vp.pixelFromPoint(item.imageToViewportCoordinates(x * width, y * height), true);
      button.hidden = point.x < 0 || point.x > size.x || point.y < 0 || point.y > size.y;
      button.style.left = point.x + "px";
      button.style.top = point.y + "px";
    }
  }

  function removeViewer() {
    const previous = viewer;
    viewer = undefined;
    previous?.destroy();
    ready = false;
    canvas.classList.remove("painted");
    pins.hidden = true;
    updateControls();
  }

  function openPhoto() {
    removeViewer();
    stage.setAttribute("aria-busy", "true");
    error.hidden = true;
    const source = sources[current.photo];
    activePhoto = current.photo;
    function failed() {
      removeViewer();
      stage.removeAttribute("aria-busy");
      activePhoto = undefined;
      error.hidden = false;
    }
    try {
      viewer = osd({
        element: canvas, drawer: "canvas", showNavigationControl: false, showSequenceControl: false,
        animationTime: reduced.matches ? 0.01 : 0.55, blendTime: reduced.matches ? 0 : 0.12,
        minZoomImageRatio: 1, maxZoomPixelRatio: 1.5, visibilityRatio: 0.95,
        constrainDuringPan: true, imageLoaderLimit: 4, maxImageCacheCount: 80,
        gestureSettingsMouse: { clickToZoom: false, dblClickToZoom: true, scrollToZoom: true },
        tileRetryMax: 2, tileRetryDelay: 500
      });
      const instance = viewer;
      instance.canvas.setAttribute("aria-label", source.alt + ". Use arrow keys to pan and plus or minus to zoom.");
      instance.addHandler("open", () => { if (viewer === instance) frame(true); });
      instance.addOnceHandler("tile-drawn", () => {
        if (viewer !== instance) return;
        ready = true;
        stage.removeAttribute("aria-busy");
        canvas.classList.add("painted");
        updateControls();
        positionPins();
      });
      instance.addHandler("viewport-change", () => {
        if (viewer === instance && ready) { positionPins(); updateControls(); }
      });
      instance.addHandler("after-resize", () => { if (viewer === instance) positionPins(); });
      // Defer teardown until the library has finished processing the failed request.
      const onFailure = () => queueMicrotask(() => { if (viewer === instance) failed(); });
      instance.addHandler("open-failed", onFailure);
      instance.addHandler("tile-load-failed", (event) => { if (event.maxReached) onFailure(); });
      instance.open({ Image: { xmlns: "http://schemas.microsoft.com/deepzoom/2008", Url: source.tiles,
        Format: "jpg", TileSize: 512, Overlap: 1, Size: { Width: source.width, Height: source.height } } });
    } catch { failed(); }
  }

  function select(stop, writeHistory = false) {
    if (writeHistory && stop !== current) history.pushState(null, "", "#" + stop.id);
    current = stop;
    get("overview-return").hidden = stop === stops[0];
    poster.src = `${previewDir}${stop.id}-960.jpg`;
    poster.alt = stop.region ? stop.title : sources[stop.photo].alt;
    links.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.view === stop.id)));
    get("view-title").textContent = stop.title;
    get("view-caption").textContent = stop.caption;
    if (activePhoto !== stop.photo) openPhoto();
    else if (viewer?.world.getItemCount()) frame(reduced.matches);
    positionPins();
  }
  for (const [i, link] of links.entries()) {
    link.addEventListener("click", (event) => {
      select(stops[i], true);
      const stage = canvas.parentElement;
      if (event.detail && stage.getBoundingClientRect().bottom < innerHeight * 0.4) {
        stage.scrollIntoView({ block: "start", behavior: reduced.matches ? "instant" : "smooth" });
      }
    });
    if (i === 0) continue;
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "study-pin";
    pin.setAttribute("aria-label", stops[i].title);
    pin.title = stops[i].title;
    pin.textContent = "+";
    pin.addEventListener("click", () => {
      link.focus({ preventScroll: true });
      select(stops[i], true);
    });
    pins.append(pin);
  }
  const zoomBy = (factor) => {
    if (!ready) return;
    viewer.viewport.zoomBy(factor, null, reduced.matches);
    viewer.viewport.applyConstraints(reduced.matches);
  };
  zoomIn.addEventListener("click", () => zoomBy(1.5));
  zoomOut.addEventListener("click", () => zoomBy(1 / 1.5));
  canvas.addEventListener("keydown", (event) => {
    if (!ready || !["+", "=", "-"].includes(event.key) || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    event.stopPropagation();
    zoomBy(event.key === "-" ? 1 / 1.5 : 1.5);
  }, true);
  get("overview-return").addEventListener("click", () => {
    select(stops[0], true);
    links[0].focus({ preventScroll: true });
  });
  fit.addEventListener("click", () => frame(reduced.matches));
  get("retry-view").addEventListener("click", () => { links[stops.indexOf(current)].focus(); openPhoto(); });
  const fromUrl = () => select(stops.find((stop) => "#" + stop.id === location.hash) || stops[0]);
  window.addEventListener("hashchange", fromUrl);
  get("interactive-study").hidden = false;
  get("study-prints").hidden = true;
  fromUrl();
}
