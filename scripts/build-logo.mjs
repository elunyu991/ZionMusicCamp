// Extracts the circular logo mark from "LOGO ONLY 111.png" and emits:
//   src/assets/logo.png   — 512x512 site logo (white card, transparent background)
//   public/favicon.png    — 64x64 favicon
//
// Usage: node scripts/build-logo.mjs [path-to-LOGO-ONLY-111.png]
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { access } from "node:fs/promises";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const candidates = [
  process.argv[2],
  "D:/ISAIAH/DOCUMENTS/LOGO ONLY 111.png",
  path.join(root, "public", "logo-preview.png"),
].filter(Boolean);

let src = null;
for (const c of candidates) {
  try {
    await access(c);
    src = c;
    break;
  } catch {
    /* keep looking */
  }
}
if (!src) {
  console.error("Logo source not found. Pass the path: node scripts/build-logo.mjs <logo.png>");
  process.exit(1);
}

// The mark (white card with the illustration) lives in this region of the 2899px source.
const REGION = { left: 171, top: 926, width: 830, height: 860 };

// sharp's trim() is buggy after extract(), so compute the content bounds manually.
const { data, info } = await sharp(src).extract(REGION).raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
let minX = w, minY = h, maxX = -1, maxY = -1;
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    if (data[(y * w + x) * 4 + 3] > 10) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}
console.log(`content inside region: x=${minX}..${maxX}, y=${minY}..${maxY}`);

const card = sharp(src).extract({
  left: REGION.left + minX,
  top: REGION.top + minY,
  width: maxX - minX + 1,
  height: maxY - minY + 1,
});

const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
await card.clone().resize(512, 512, { fit: "contain", background: transparent }).png().toFile(path.join(root, "src", "assets", "logo.png"));
await card.clone().resize(64, 64, { fit: "contain", background: transparent }).png().toFile(path.join(root, "public", "favicon.png"));

console.log("Wrote src/assets/logo.png and public/favicon.png");
