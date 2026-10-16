// Upscales the undersized scraped images in public/images with Real-ESRGAN.
// The live site only ever had these small uploads, so AI upscaling is the only
// way to get sharper sources. Originals are kept in .image-originals/ (always the
// input, so reruns are idempotent) and finished files are listed in its
// manifest.json, so the script can be stopped and resumed at any time.
//
// Usage: ESRGAN=path/to/realesrgan-ncnn-vulkan.exe node scripts/upscale-images.mjs [--limit N]
// Binary: https://github.com/xinntao/Real-ESRGAN/releases (realesrgan-ncnn-vulkan, any Vulkan GPU)
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve("public/images");
const BACKUP = path.resolve(".image-originals");
const MANIFEST = path.join(BACKUP, "manifest.json");
const ESRGAN = process.env.ESRGAN;
const MIN_WIDTH = 1600; // anything narrower gets upscaled
const CAP = { prominent: 2400, gallery: 1600 }; // output width ceilings
const limitArg = process.argv.indexOf("--limit");
const LIMIT = limitArg > -1 ? Number(process.argv[limitArg + 1]) : Infinity;

if (!ESRGAN || !fs.existsSync(ESRGAN)) throw new Error("Set ESRGAN to the realesrgan-ncnn-vulkan executable");

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");

// Images referenced outside gallery arrays (heroes, cards, splits, CTA bands) are shown
// large, so they go first and get a higher width ceiling.
const prominent = new Set();
const collect = (o, inGallery) => {
  if (typeof o === "string") {
    if (o.startsWith("/images/") && !inGallery) prominent.add(o.slice(8));
  } else if (Array.isArray(o)) o.forEach((x) => collect(x, inGallery));
  else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) collect(v, inGallery || k === "gallery");
};
for (const f of fs.readdirSync("content")) collect(JSON.parse(fs.readFileSync(path.join("content", f), "utf8")), false);
for (const f of [...walk(path.resolve("lib")), ...walk(path.resolve("app"))].filter((f) => /\.tsx?$/.test(f)))
  for (const m of fs.readFileSync(f, "utf8").matchAll(/"\/images\/([^"]+)"/g)) prominent.add(m[1]);

fs.mkdirSync(BACKUP, { recursive: true });
const done = new Set(fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : []);
const saveManifest = () => fs.writeFileSync(MANIFEST, JSON.stringify([...done].sort(), null, 1));

const queue = [];
for (const file of walk(ROOT)) {
  const r = rel(file);
  if (done.has(r) || !/\.(jpe?g|png)$/i.test(r) || r.startsWith("brand/")) continue;
  const src = fs.existsSync(path.join(BACKUP, r)) ? path.join(BACKUP, r) : file;
  const meta = await sharp(src).metadata();
  if (meta.width >= MIN_WIDTH || meta.hasAlpha) continue;
  queue.push({ r, file, width: meta.width, prominent: prominent.has(r) });
}
queue.sort((a, b) => b.prominent - a.prominent || a.width - b.width);
console.log(`${queue.length} to upscale (${queue.filter((q) => q.prominent).length} prominent), ${done.size} already done`);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "esrgan-"));
let n = 0;
for (const q of queue.slice(0, LIMIT)) {
  const original = path.join(BACKUP, q.r);
  if (!fs.existsSync(original)) {
    fs.mkdirSync(path.dirname(original), { recursive: true });
    fs.copyFileSync(q.file, original);
  }
  const out = path.join(tmp, "out.png");
  const t = Date.now();
  try {
    execFileSync(ESRGAN, ["-i", original, "-o", out, "-n", "realesrgan-x4plus", "-t", "200"], { stdio: "ignore" });
    const width = Math.min(q.width * 4, q.prominent ? CAP.prominent : CAP.gallery);
    let img = sharp(out).resize({ width, kernel: "lanczos3" });
    img = /\.png$/i.test(q.r) ? img.png({ compressionLevel: 9 }) : img.jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" });
    await img.toFile(q.file + ".tmp");
    fs.renameSync(q.file + ".tmp", q.file);
    done.add(q.r);
    saveManifest();
    console.log(`[${++n}/${Math.min(queue.length, LIMIT)}] ${q.r} ${q.width}→${width}px ${((Date.now() - t) / 1000).toFixed(0)}s`);
  } catch (e) {
    console.error(`FAILED ${q.r}: ${e.message}`);
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log("done");
