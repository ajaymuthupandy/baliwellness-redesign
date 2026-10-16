// Shrinks the source images in public/images so the repo and Vercel deployment stay
// small. next/image still does the per-device resizing at request time; this only caps
// the originals (2400px wide, the upscale ceiling) and re-encodes them with mozjpeg.
// A file is only overwritten when the result is smaller, so reruns are cheap no-ops.
//
// Usage: node scripts/optimize-images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("public/images");
const MAX_WIDTH = 2400;
const QUALITY = 82;

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

let before = 0;
let after = 0;
for (const file of walk(ROOT).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const input = fs.readFileSync(file);
  before += input.length;
  const img = sharp(input).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });
  const output = /\.png$/i.test(file)
    ? await img.png({ compressionLevel: 9, palette: true }).toBuffer()
    : await img.jpeg({ quality: QUALITY, mozjpeg: true, progressive: true }).toBuffer();
  if (output.length < input.length) {
    fs.writeFileSync(file, output);
    after += output.length;
  } else after += input.length;
}
const mb = (n) => (n / 1024 / 1024).toFixed(1);
console.log(`${mb(before)} MB -> ${mb(after)} MB`);
