// Regenerates the favicon set from public/logo.jpg: scans pixels to find the
// mark's bounding box (any channel > THRESHOLD), crops to it with a small
// margin, centres the crop on a transparent square, and exports PNGs at each
// size below. Run: node scripts/generate-favicon.mjs
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const logo = readFileSync(join(root, "public", "logo.jpg")).toString("base64");

const THRESHOLD = 12;
const MARGIN_RATIO = 0.05;
const OUTPUTS = [
  ["favicon-16x16.png", 16],
  ["favicon-32x32.png", 32],
  ["favicon-48x48.png", 48],
  ["apple-touch-icon.png", 180],
  ["icon-512.png", 512],
  ["favicon.png", 48],
];

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent("<body></body>");

  const results = await page.evaluate(
    async ({ logo, threshold, marginRatio, outputs }) => {
      const img = new Image();
      img.src = `data:image/jpeg;base64,${logo}`;
      await img.decode();

      const probe = document.createElement("canvas");
      probe.width = img.naturalWidth;
      probe.height = img.naturalHeight;
      const pctx = probe.getContext("2d");
      pctx.drawImage(img, 0, 0);
      const { data } = pctx.getImageData(0, 0, probe.width, probe.height);

      let minX = probe.width;
      let minY = probe.height;
      let maxX = -1;
      let maxY = -1;
      for (let y = 0; y < probe.height; y++) {
        for (let x = 0; x < probe.width; x++) {
          const i = (y * probe.width + x) * 4;
          if (data[i] > threshold || data[i + 1] > threshold || data[i + 2] > threshold) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < 0) throw new Error("logo.jpg scanned as fully black");

      const markW = maxX - minX + 1;
      const markH = maxY - minY + 1;
      const margin = Math.ceil(Math.max(markW, markH) * marginRatio);
      const side = Math.max(markW, markH) + margin * 2;

      const square = document.createElement("canvas");
      square.width = side;
      square.height = side;
      const sctx = square.getContext("2d");
      sctx.drawImage(
        img,
        minX,
        minY,
        markW,
        markH,
        (side - markW) / 2,
        (side - markH) / 2,
        markW,
        markH,
      );

      const files = {};
      for (const [name, size] of outputs) {
        const out = document.createElement("canvas");
        out.width = size;
        out.height = size;
        const octx = out.getContext("2d");
        octx.imageSmoothingEnabled = true;
        octx.imageSmoothingQuality = "high";
        octx.drawImage(square, 0, 0, size, size);
        files[name] = out.toDataURL("image/png");
      }
      return { files, bbox: [minX, minY, maxX, maxY], side };
    },
    { logo, threshold: THRESHOLD, marginRatio: MARGIN_RATIO, outputs: OUTPUTS },
  );

  for (const [name, dataUrl] of Object.entries(results.files)) {
    const outPath = join(root, "public", name);
    writeFileSync(outPath, Buffer.from(dataUrl.split(",")[1], "base64"));
    console.log(`wrote ${outPath}`);
  }
  console.log(`mark bbox ${JSON.stringify(results.bbox)}, square side ${results.side}`);
} finally {
  await browser.close();
}
