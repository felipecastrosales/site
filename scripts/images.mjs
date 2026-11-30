// Makes the resized WebP copies the site serves (public/img) and the map the
// image loader reads (lib/image-variants.json). The Worker no longer resizes
// images per request: files are made once and served from static assets
// with a one-year cache, so names carry a content hash.
//   node scripts/images.mjs   (run after adding or changing an image)
import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const root = join(import.meta.dirname, "..");

// Source (as used in <Image src>) and the widths worth making.
const sources = {
  "/felipe.jpg": [128, 384, 640, 828, 1080],
  "/logos/familiacatolica.png": [160],
  "/logos/suamusica.png": [160],
  "/logos/solucao.png": [160],
  "/logos/rocketseat.png": [160],
  "/logos/udemy.png": [160],
};

await rm(join(root, "public/img"), { recursive: true, force: true });
await mkdir(join(root, "public/img"), { recursive: true });

const variants = {};

for (const [src, widths] of Object.entries(sources)) {
  const input = await readFile(join(root, "public", src));
  const name = src.split("/").pop().replace(/\.\w+$/, "");
  variants[src] = {};

  for (const width of widths) {
    const output = await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78, effort: 6 })
      .toBuffer();
    const hash = createHash("sha256").update(output).digest("hex").slice(0, 10);
    const file = `/img/${name}-${width}.${hash}.webp`;
    await writeFile(join(root, "public", file), output);
    variants[src][width] = file;
    console.log(file, `${(output.length / 1024).toFixed(1)} KB`);
  }
}

await writeFile(
  join(root, "lib/image-variants.json"),
  `${JSON.stringify(variants, null, 2)}\n`,
);

// Smaller favicon: the portrait at 96 px is plenty for a tab.
const favicon = await sharp(await readFile(join(root, "public/felipe.jpg")))
  .resize(96, 96)
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toBuffer();
await writeFile(join(root, "app/icon.png"), favicon);
const apple = await sharp(await readFile(join(root, "public/felipe.jpg")))
  .resize(180, 180)
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toBuffer();
await writeFile(join(root, "app/apple-icon.png"), apple);
console.log(`icon ${(favicon.length / 1024).toFixed(1)} KB, apple-icon ${(apple.length / 1024).toFixed(1)} KB`);
