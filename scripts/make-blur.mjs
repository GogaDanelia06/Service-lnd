// Generates the tiny blurred previews that stand in for a photo while it loads.
// Run after adding or replacing anything in public/images:
//   pnpm assets:blur
import { readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IMAGES = path.join(process.cwd(), 'public', 'images');
const OUT = path.join(process.cwd(), 'src', 'lib', 'blur-data.json');

const files = (await readdir(IMAGES)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();

const entries = await Promise.all(
  files.map(async (file) => {
    const buffer = await sharp(path.join(IMAGES, file))
      .resize(16, null, { fit: 'inside' })
      .jpeg({ quality: 40 })
      .toBuffer();
    return [`/images/${file}`, `data:image/jpeg;base64,${buffer.toString('base64')}`];
  }),
);

const data = Object.fromEntries(entries);
await writeFile(OUT, `${JSON.stringify(data, null, 2)}\n`);

const bytes = JSON.stringify(data).length;
console.log(
  `${files.length} previews → ${path.relative(process.cwd(), OUT)} (${(bytes / 1024).toFixed(0)} KB)`,
);
