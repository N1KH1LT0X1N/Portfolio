// Regenerates public/og-image.png at exactly 1200x630: the saturn mark from
// public/logo.jpg centred on pure black, with the mark (not the padded JPEG
// canvas) occupying ~25% of the 1200px width. Run: node scripts/generate-og-image.mjs
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const logo = readFileSync(join(root, "public", "logo.jpg")).toString("base64");

const WIDTH = 1200;
const HEIGHT = 630;
const MARK_WIDTH = Math.round(WIDTH * 0.25);
const THRESHOLD = 12;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: WIDTH, height: HEIGHT },
  });
  await page.setContent("<body style=\"margin:0;background:#000\"></body>");

  const dataUrl = await page.evaluate(
    async ({ logo, width, height, markWidth, threshold }) => {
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
      const scale = markWidth / markW;
      const drawW = markW * scale;
      const drawH = markH * scale;

      const out = document.createElement("canvas");
      out.width = width;
      out.height = height;
      const octx = out.getContext("2d");
      octx.fillStyle = "#000";
      octx.fillRect(0, 0, width, height);
      octx.imageSmoothingEnabled = true;
      octx.imageSmoothingQuality = "high";
      octx.drawImage(
        img,
        minX,
        minY,
        markW,
        markH,
        (width - drawW) / 2,
        (height - drawH) / 2,
        drawW,
        drawH,
      );
      return out.toDataURL("image/png");
    },
    { logo, width: WIDTH, height: HEIGHT, markWidth: MARK_WIDTH, threshold: THRESHOLD },
  );

  const outPath = join(root, "public", "og-image.png");
  writeFileSync(outPath, Buffer.from(dataUrl.split(",")[1], "base64"));
  console.log(`wrote ${outPath} (${WIDTH}x${HEIGHT})`);
} finally {
  await browser.close();
}
