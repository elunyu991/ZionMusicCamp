// Optimizes photos for web use.
// Reads every image in the source folder (default: D:/ISAIAH/Website) and writes
// web-optimized JPGs into src/assets/photos.
//
// Usage: node scripts/optimize-photos.mjs [source-dir]
import sharp from "sharp";
import { readdir, mkdir, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.resolve(process.argv[2] ?? "D:/ISAIAH/Website");
const outDir = path.join(root, "src", "assets", "photos");

const MAX_WIDTH = 1600; // large enough for retina displays everywhere on the site
const QUALITY = 80;

const exts = new Set([".jpg", ".jpeg"]);

async function main() {
  await access(srcDir).catch(() => {
    console.error(`Source directory not found: ${srcDir}`);
    console.error("Usage: node scripts/optimize-photos.mjs [source-dir]");
    process.exit(1);
  });
  await mkdir(outDir, { recursive: true });

  const files = (await readdir(srcDir))
    .filter((f) => exts.has(path.extname(f).toLowerCase()))
    .sort();

  let done = 0;
  let skipped = 0;
  for (const file of files) {
    const src = path.join(srcDir, file);
    const outName = path.basename(file, path.extname(file)) + ".jpg";
    const out = path.join(outDir, outName);

    try {
      const meta = await sharp(src).metadata();
      if (!meta.width || meta.width <= MAX_WIDTH) {
        // Small images: just re-encode (and auto-rotate) to strip EXIF weight.
        await sharp(src).rotate().jpeg({ quality: QUALITY, mozjpeg: true }).toFile(out);
      } else {
        await sharp(src)
          .rotate()
          .resize({ width: MAX_WIDTH, withoutEnlargement: true })
          .jpeg({ quality: QUALITY, mozjpeg: true })
          .toFile(out);
      }
      done++;
      console.log(`✓ ${outName} (${meta.width}x${meta.height})`);
    } catch (err) {
      skipped++;
      console.error(`✗ ${file}: ${err.message}`);
    }
  }

  console.log(`\nDone. ${done} optimized → ${outDir}, ${skipped} skipped.`);
}

main();
