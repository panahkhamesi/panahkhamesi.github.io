import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { studyPage } from "./study-page.mjs";

const root = new URL("../", import.meta.url);
const window = {};
runInNewContext(await readFile(new URL("content.js", root), "utf8"), { window });
const catalog = window.portfolioContent;

test("multiple regions of a single painting share a tile source and retain distinct views", () => {
  const overview = { id: "canvas", title: "Full canvas", photo: 6, caption: "The composition." };
  const study = { title: "Painting study", overview, details: [
    { ...overview, id: "detail", title: "Paint detail", pin: [0.2, 0.4], region: [0.1, 0.2, 0.3, 0.4] }
  ] };
  const page = studyPage(catalog, { id: "painting", title: "Painting", study });
  const data = JSON.parse(page.match(/id="study-data">([^<]+)<\/script>/)[1]);
  assert.deepEqual(Object.keys(data.sources), ["6"]);
  assert.deepEqual(data.stops.map(({ id }) => id), ["canvas", "detail"]);
  assert.match(page, /painting\/detail-960.jpg/);
  assert.match(page, /index.html#room-painting/);
  study.details[0].region = [0.9, 0.2, 0.3, 0.4];
  assert.throws(() => studyPage(catalog, { id: "painting", study }), /outside photograph/);
});

test("generated study pages, previews and every level of their tile pyramids are available", async () => {
  for (const piece of catalog.pieces.filter((piece) => piece.study)) {
    const html = await readFile(new URL(`study-${piece.id}.html`, root), "utf8");
    assert.equal(html, studyPage(catalog, piece));
    const data = JSON.parse(html.match(/id="study-data">([^<]+)<\/script>/)[1]);
    for (const view of data.stops) {
      for (const size of [120, 960]) {
        const preview = await readFile(new URL(`${data.previewDir}${view.id}-${size}.jpg`, root));
        assert.equal(preview.readUInt16BE(), 0xffd8);
      }
    }
    for (const { width, height, tiles } of Object.values(data.sources)) {
      const highest = Math.ceil(Math.log2(Math.max(width, height)));
      for (let level = 0; level <= highest; level++) {
        const span = 512 * 2 ** (highest - level);
        for (let x = 0; x < Math.ceil(width / span); x++) {
          for (let y = 0; y < Math.ceil(height / span); y++) {
            const tile = await readFile(new URL(`${tiles}${level}/${x}_${y}.jpg`, root));
            assert.equal(tile.readUInt16BE(), 0xffd8);
          }
        }
      }
    }
  }
});
