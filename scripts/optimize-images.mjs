// node scripts/optimize-images.mjs <folder with originals>
// Writes two WebP files per photo (full and 800px wide) and the list of sizes used for srcset.
import sharp from "sharp";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const source = process.argv[2];
if (!source) throw new Error("Give the folder with the original photos.");
const out = fileURLToPath(new URL("../src/assets/img/", import.meta.url));
const list = fileURLToPath(new URL("../src/data/photo-sizes.json", import.meta.url));

/** Photos shown edge to edge are enlarged a little so wide screens do not stretch them. */
const wide = new Set(["hero", "first-tracks"]);
const sizes = {};
await mkdir(out, { recursive: true });

for (const file of (await readdir(source)).filter((f) => /\.(png|jpe?g)$/.test(f)).sort()) {
  const name = basename(file, extname(file));
  const input = sharp(join(source, file));
  const full = wide.has(name)
    ? input.resize({ width: 2560, kernel: "lanczos3" }).sharpen({ sigma: 0.7 })
    : input.resize({ width: 1600, withoutEnlargement: true });
  const { width, height } = await full.webp({ quality: 78 }).toFile(join(out, `${name}.webp`));
  await sharp(join(source, file)).resize({ width: 800 }).webp({ quality: 74 }).toFile(join(out, `${name}-800.webp`));
  sizes[name] = [width, height];
}
await writeFile(list, `${JSON.stringify(sizes, null, 2)}\n`);
console.log(`${Object.keys(sizes).length} photos ready`);
