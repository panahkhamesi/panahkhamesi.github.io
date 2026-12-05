import { escape } from "../js/markup.mjs";
import { visitLog, webAnalytics } from "./web-analytics.mjs";

export function studyPage(content, piece) {
  const { study } = piece;
  const stops = [study.overview, ...study.details];
  const ids = new Set();
  for (const [index, stop] of stops.entries()) {
    const within = (value) => Number.isFinite(value) && value >= 0 && value <= 1;
    const coordinates = (values, n) => Array.isArray(values) && values.length === n && values.every(within);
    if (!/^[a-z0-9-]+$/.test(stop.id) || ids.has(stop.id) || !content.photos[stop.photo] || !stop.title || !stop.caption) {
      throw new Error(`Invalid view in ${piece.id}: ${stop.id}`);
    }
    ids.add(stop.id);
    if (index && (!coordinates(stop.pin, 2) || !coordinates(stop.region, 4))) throw new Error(`Invalid coordinates: ${stop.id}`);
    if (index) {
      const [x, y, w, h] = stop.region;
      if (!w || !h || x + w > 1 || y + h > 1) throw new Error(`Region outside photograph: ${stop.id}`);
    }
  }
  const sources = {};
  for (const { photo: id } of stops) {
    const [width, height, alt, filename] = content.photos[id];
    const stem = filename.slice(0, filename.lastIndexOf("."));
    sources[id] = { width, height, alt, tiles: `assets/studies/${encodeURIComponent(stem)}/` };
  }
  const previewDir = `assets/studies/previews/${piece.id}/`;
  const preview = (stop, size) => `${previewDir}${stop.id}-${size}.jpg`;
  const title = escape(study.title);
  const artist = escape(content.artist);
  const config = JSON.stringify({ stops, sources, previewDir }).replace(/</g, "\\u003c");
  const home = "index.html#room-" + escape(piece.id);
  return `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | ${artist}</title>
  <meta name="description" content="${escape(study.overview.caption)}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="study.css">
  <script defer src="assets/vendor/openseadragon/openseadragon-6.1.1.min.js"></script>
  <script defer src="js/study.js"></script>
</head><body class="study-page">
  <a class="skip" href="#main">Skip to study</a>
  <header class="study-header"><div class="wrap"><a class="brand" href="index.html"><i aria-hidden="true"></i><strong>${artist}</strong></a>
    <a class="return-link" href="${home}">Back to the collection</a></div></header>
  <main class="wrap" id="main">
    <div class="study-heading"><p class="eyebrow">Artwork study · ${escape(piece.title)}</p><h1>${title}</h1></div>
    <section class="study-layout" aria-label="Interactive artwork study" hidden id="interactive-study">
      <div class="plate">
        <div class="study-stage"><img id="study-poster" alt="">
          <div id="study-canvas" aria-label="Zoomable photograph"></div><div id="study-pins"></div></div>
        <div class="plate-bar"><button type="button" class="overview-return" id="overview-return" hidden>${escape(study.overview.title)}</button><span id="zoom-reading" aria-label="Magnification"></span>
          <div class="study-tools" aria-label="Image controls" role="group">
            <button type="button" id="zoom-out" aria-label="Zoom out">−</button>
            <button type="button" id="zoom-in" aria-label="Zoom in">+</button>
            <button type="button" id="fit-view">Reset view</button>
          </div></div>
        <p id="study-error" role="status" hidden>Showing the photograph. <button id="retry-view" type="button">Retry zoom</button></p>
      </div>
      <aside class="study-notes"><div class="current-note" aria-live="polite" aria-atomic="true">
        <h2 id="view-title"></h2><p id="view-caption"></p></div>
        <nav class="study-index" aria-label="Study views">${stops.map((stop, i) => `<button type="button" data-view="${escape(stop.id)}">
          <span class="swatch-image"><img width="48" height="48" src="${preview(stop, 120)}" alt=""></span><span>${escape(stop.title)}</span>
          <span class="view-mark" aria-hidden="true">${i ? "+" : "◎"}</span></button>`).join("")}</nav>
      </aside>
    </section>
    <div id="study-prints">${stops.map((stop) => `<figure id="${escape(stop.id)}"><img src="${preview(stop, 960)}" alt="${escape(stop.region ? stop.title : sources[stop.photo].alt)}" loading="lazy">
      <figcaption><h2>${escape(stop.title)}</h2><p>${escape(stop.caption)}</p></figcaption></figure>`).join("")}</div>
  </main><script type="application/json" id="study-data">${config}</script>
${visitLog(`/study-${piece.id}.html`)}
${webAnalytics}
</body></html>\n`;
}
