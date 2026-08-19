#!/usr/bin/env node
// Re-encodes full-res source JPEGs in place: caps dimensions and applies
// mozjpeg compression. Re-run whenever new film stills are added — the
// `images.unoptimized: true` static export can't resize/compress at
// request time, so the files that land in public/ are what ships as-is.
import { readdir, rename, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const MAX_WIDTH = 2000;
const JPEG_QUALITY = 80;

const TARGETS = [
  { dir: 'public/david-liu-cinematography-stills', recursive: false },
  { dir: 'public/researcher', recursive: false },
];

async function listJpegs(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && ['.jpg', '.jpeg'].includes(extname(e.name).toLowerCase()))
    .map((e) => join(dir, e.name));
}

async function optimize(filePath) {
  const before = (await stat(filePath)).size;
  const image = sharp(filePath);
  const meta = await image.metadata();

  const pipeline = image
    .rotate() // bake in EXIF orientation before resizing
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: JPEG_QUALITY, mozjpeg: true });

  const tmpPath = `${filePath}.tmp`;
  await pipeline.toFile(tmpPath);
  await rename(tmpPath, filePath);

  const after = (await stat(filePath)).size;
  return { before, after, resized: meta.width && meta.width > MAX_WIDTH };
}

async function main() {
  let totalBefore = 0;
  let totalAfter = 0;
  let count = 0;

  for (const { dir } of TARGETS) {
    const files = await listJpegs(dir);
    for (const file of files) {
      const { before, after, resized } = await optimize(file);
      totalBefore += before;
      totalAfter += after;
      count += 1;
      const pct = (((before - after) / before) * 100).toFixed(0);
      console.log(
        `${file} ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB (-${pct}%)${resized ? ' [resized]' : ''}`
      );
    }
  }

  const savedMB = ((totalBefore - totalAfter) / 1024 / 1024).toFixed(1);
  console.log(`\n${count} files, saved ${savedMB}MB total.`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
