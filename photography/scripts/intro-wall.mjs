// Makes the wall of photos for the opening: public/intro/wall.webp and wall-phone.webp.
// Run it again after the galleries change: node scripts/intro-wall.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const CDN = 'https://8zs6ejuohswzs6ld.public.blob.vercel-storage.com/';
/** Eight rows, because the wall rolls up into eight sides. Change --rows in site.css too. */
const ROWS = 8;
const GAP = 4;
const SIZES = [
  { file: 'wall', row: 190, width: 2700, quality: 46 },
  { file: 'wall-phone', row: 230, width: 1250, quality: 44 },
];

/** Invitations and rings: the couple's names can be read. */
const LEAVE_OUT = ['photographer-65-', 'photographer-66-', 'photographer-67-'];

const galleries = JSON.parse(await readFile(new URL('../content/galleries.json', import.meta.url), 'utf8'));
// One photo from each shoot, then the second of each, so neighbors never come from the same day.
const spread = (sets) => {
  const out = [];
  for (let n = 0; sets.some((s) => s.photos[n]); n++) for (const s of sets) if (s.photos[n]) out.push(s.photos[n]);
  return out;
};
const lists = ['weddings', 'portraits', 'weddings', 'families', 'portraits', 'weddings', 'portraits', 'aerials'];
const left = Object.fromEntries(Object.entries(galleries).map(([k, sets]) => [k, spread(sets).filter((p) => !LEAVE_OUT.some((name) => p.src.includes(name)))]));
const order = [];
for (let i = 0; Object.values(left).some((l) => l.length); i++) {
  const p = left[lists[i % lists.length]].shift();
  if (p) order.push(p);
}

const load = async (p, height) => {
  const res = await fetch(CDN + p.src);
  if (!res.ok) throw new Error(`${p.src} answered ${res.status}`);
  return sharp(Buffer.from(await res.arrayBuffer())).resize({ height, width: Math.round(height * Math.min(1.5, p.w / p.h)), fit: 'cover' }).toBuffer({ resolveWithObject: true });
};

await mkdir(new URL('../public/intro/', import.meta.url), { recursive: true });
for (const { file, row, width, quality } of SIZES) {
  const tall = row - GAP;
  // Deal the photos out until every row is full. The last one in a row may run past the edge and is cut.
  const rows = Array.from({ length: ROWS }, () => ({ x: 0, photos: [] }));
  let used = 0;
  // Each round starts three rows further on, so a row gets a bit of everything.
  for (let turn = 0; rows.some((r) => r.x < width); turn++) {
    const r = rows[(turn + Math.floor(turn / ROWS) * 3) % ROWS];
    if (r.x >= width) continue;
    const p = order[used++ % order.length];
    r.photos.push({ p, x: r.x });
    r.x += Math.round(tall * Math.min(1.5, p.w / p.h)) + GAP;
  }
  const all = rows.flatMap((r, y) => r.photos.map((t) => ({ ...t, y })));
  const layers = [];
  for (let i = 0; i < all.length; i += 12)
    layers.push(
      ...(await Promise.all(
        all.slice(i, i + 12).map(async ({ p, x, y }) => {
          const { data, info } = await load(p, tall);
          const w = Math.min(info.width, width - x);
          return { input: w < info.width ? await sharp(data).extract({ left: 0, top: 0, width: w, height: tall }).toBuffer() : data, left: x, top: y * row };
        }),
      )),
    );
  const image = await sharp({ create: { width, height: row * ROWS, channels: 3, background: '#000' } }).composite(layers).webp({ quality }).toBuffer();
  await writeFile(new URL(`../public/intro/${file}.webp`, import.meta.url), image);
  console.log(file, `${width}x${row * ROWS}`, `${all.length} photos`, `${Math.round(image.length / 1024)} KB`);
}
