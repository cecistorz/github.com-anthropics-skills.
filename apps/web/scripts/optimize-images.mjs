/**
 * Prepares the stored story photographs for the web.
 *
 *  - Masters are reduced to a longest side of 2400 px (the widest frame is 1080 CSS px, so 2× screens are
 *    covered) and re-encoded as progressive sRGB JPEG with mozjpeg, metadata removed. A file is only replaced
 *    when the result is smaller. Next.js then serves AVIF/WebP renditions in the size each screen needs.
 *  - Each picture gets a `tone`: its dominant colour, painted behind the frame while the photo loads.
 *  - Width, height and tone are written back to packages/content/src/images.ts.
 *
 * Run from apps/web:  node scripts/optimize-images.mjs
 */
import { readdir, readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(here, "../public/images/stories");
const catalogue = path.resolve(here, "../../../packages/content/src/images.ts");
const MAX = 2400;

const hex = (n) => n.toString(16).padStart(2, "0");
let source = await readFile(catalogue, "utf8");
let before = 0, after = 0;

for (const name of (await readdir(dir)).filter((f) => /\.jpe?g$/i.test(f)).sort()) {
  const file = path.join(dir, name);
  const original = await readFile(file);
  before += original.length;
  const out = await sharp(original).rotate().resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .toColorspace("srgb").jpeg({ quality: 84, progressive: true, mozjpeg: true }).toBuffer();
  let kept = original;
  if (out.length < original.length) {
    await writeFile(file + ".tmp", out);
    await rename(file + ".tmp", file);
    kept = out;
  }
  after += kept.length;
  const meta = await sharp(kept).metadata();
  const { dominant } = await sharp(kept).stats();
  const tone = `#${hex(dominant.r)}${hex(dominant.g)}${hex(dominant.b)}`;
  const src = `/images/stories/${name}`.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(src: "${src}", )width: \\d+, height: \\d+,(?: tone: "#[0-9a-f]{6}",)?`);
  if (!re.test(source)) { console.warn(`not in the catalogue: ${name}`); continue; }
  source = source.replace(re, `$1width: ${meta.width}, height: ${meta.height}, tone: "${tone}",`);
  process.stdout.write(`${name}  ${(original.length / 1024).toFixed(0)} KB → ${(kept.length / 1024).toFixed(0)} KB  ${meta.width}×${meta.height}  ${tone}\n`);
}

await writeFile(catalogue, source);
process.stdout.write(`\ntotal ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(1)} MB\n`);
