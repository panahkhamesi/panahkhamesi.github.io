import { studyPage } from "./study-page.mjs";
import { visitLog, webAnalytics } from "./web-analytics.mjs";
import { readFile, writeFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { museum, escape, photoPath } from "../js/markup.mjs";
import { extras } from "../js/extras.mjs";
const root = new URL("../", import.meta.url);
const get = (name) => readFile(new URL(name, root), "utf8");
const window = {};
runInNewContext(await get("content.js"), { window });
const content = window.portfolioContent;
const studies = content.pieces.filter((piece) => piece.study);
const pages = new Map();
for (const piece of studies) {
  if (!/^[a-z0-9-]+$/.test(piece.id) || pages.has(piece.id)) throw new Error(`Invalid study id: ${piece.id}`);
  pages.set(piece.id, studyPage(content, piece));
}
if (process.argv.includes("--study-sources")) {
  const sources = new Map();
  for (const { id, study } of studies) {
    for (const stop of [study.overview, ...study.details]) {
      const [width, height, , filename] = content.photos[stop.photo];
      if (!sources.has(filename)) sources.set(filename, { filename, width, height, previews: [] });
      sources.get(filename).previews.push({ work: id, view: stop.id, region: stop.region });
    }
  }
  process.stdout.write(JSON.stringify([...sources.values()]));
} else {
  await render();
}

async function render() {
  for (const [id, html] of pages) await writeFile(new URL(`study-${id}.html`, root), html);
  const index = await get("index.html");
  const oldHead = index.slice(0, index.indexOf("</head>"));
  const url = (path) => {
    try { return new URL(path, content.siteUrl).href; } catch { return path; }
  };
  const instagram = /^https?:\/\//i.test(content.instagram) ? content.instagram : "";
  const person = { "@context": "https://schema.org", "@type": "Person", name: content.artist, ...(instagram ? { sameAs: [instagram] } : {}) };
  const cover = photoPath(content, content.pieces[0].cover, 960, "jpg");
  const head = oldHead.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*"/g, `$1${escape(url(cover))}"`)
    .replace(/(<script id="artist-schema" type="application\/ld\+json">)[\s\S]*?(<\/script>)/, (_, start, end) => start + JSON.stringify(person).replace(/</g, "\\u003c") + end);
  await writeFile(new URL("index.html", root), `${head}</head>\n<body>\n${museum(content, "en", extras(content, "en"))}\n${visitLog("/")}\n${webAnalytics}\n</body>\n</html>\n`);
}
