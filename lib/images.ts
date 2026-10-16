import fs from "node:fs";
import path from "node:path";

type Info = { src: string; pixels: number; bytes: number };

/** Reads a JPEG's dimensions from its SOF marker; other formats rank by file size alone. */
function inspect(src: string): Info {
  const file = path.join(process.cwd(), "public", src);
  try {
    const buf = fs.readFileSync(file);
    let pixels = 0;
    if (buf[0] === 0xff && buf[1] === 0xd8) {
      for (let i = 2; i < buf.length - 9; ) {
        if (buf[i] !== 0xff) break;
        const marker = buf[i + 1];
        const len = buf.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xc2) {
          pixels = buf.readUInt16BE(i + 5) * buf.readUInt16BE(i + 7);
          break;
        }
        i += 2 + len;
      }
    }
    return { src, pixels, bytes: buf.length };
  } catch {
    return { src, pixels: 0, bytes: 0 };
  }
}

/** The `n` sharpest photos from a list: largest dimensions first, then least compressed. */
export function sharpest(list: (string | null | undefined)[], n: number, exclude: (string | null | undefined)[] = []) {
  const skip = new Set(exclude.filter(Boolean));
  return [...new Set(list.filter((s): s is string => Boolean(s) && !skip.has(s)))]
    .map(inspect)
    .sort((a, b) => b.pixels - a.pixels || b.bytes - a.bytes)
    .slice(0, n)
    .map((x) => x.src);
}
