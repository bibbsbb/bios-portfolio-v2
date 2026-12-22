import sharp from 'sharp';
import { CDN } from '@/lib/site';

/**
 * Cutouts lift the subject off its backdrop so the name on the home page can
 * sit behind a person instead of on top of them. Each one is made from the photo
 * itself at build time: anything that matches the backdrop becomes transparent.
 */

type Key =
  /** Backdrop color is read from the left and right edge of every row. */
  | { mode: 'edges'; near: number; far: number }
  /** Backdrop is a bright, blown-out sky: anything lighter than `far` goes. */
  | { mode: 'bright'; near: number; far: number }
  /** A flat horizon: everything above the line goes. */
  | { mode: 'horizon' };

export type Cutout = {
  src: string;
  width: number;
  key: Key;
  /** Below this height (0 to 1) the photo is left whole. */
  solidBelow?: number;
  /** Height of the blend into the solid part (0 to 1). */
  feather?: number;
};

export const cutouts: Record<string, Cutout> = {
  cover: {
    src: 'elementfield/90671422/los-angeles-portrait-photographer055-f099f95a.jpg',
    width: 1200,
    key: { mode: 'edges', near: 13, far: 30 },
  },
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Keep only the backdrop that is really open. Specks inside the subject are
 * filled, and anything more than a few pixels inside the outline is made solid.
 */
function solidInside(alpha: Float32Array, w: number, h: number, maxHole: number, reach: number) {
  const seen = new Uint8Array(w * h);
  const open = new Uint8Array(w * h);
  const stack: number[] = [];
  for (let start = 0; start < alpha.length; start++) {
    if (seen[start] || alpha[start] > 0.5) continue;
    const region: number[] = [];
    let touchesEdge = false;
    const visit = (i: number) => {
      if (seen[i] || alpha[i] > 0.5) return;
      seen[i] = 1;
      stack.push(i);
    };
    visit(start);
    while (stack.length) {
      const i = stack.pop()!;
      region.push(i);
      const x = i % w;
      const y = (i - x) / w;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) touchesEdge = true;
      if (x > 0) visit(i - 1);
      if (x < w - 1) visit(i + 1);
      if (y > 0) visit(i - w);
      if (y < h - 1) visit(i + w);
    }
    if (touchesEdge || region.length > maxHole) for (const i of region) open[i] = 1;
  }
  const nearOpen = grow(open, w, h, reach);
  for (let i = 0; i < alpha.length; i++) if (!nearOpen[i]) alpha[i] = 1;
}

/** Drop faint marks on the backdrop, such as shadows, that sit well clear of the subject. */
function clearOutside(alpha: Float32Array, w: number, h: number, reach: number) {
  const solid = new Uint8Array(w * h);
  for (let i = 0; i < alpha.length; i++) solid[i] = alpha[i] > 0.9 ? 1 : 0;
  const nearSolid = grow(solid, w, h, reach);
  for (let i = 0; i < alpha.length; i++) if (!nearSolid[i]) alpha[i] = 0;
}

/** Grow a mask by `reach` pixels, across then down. */
function grow(mask: Uint8Array, w: number, h: number, reach: number) {
  const across = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    let last = -1e9;
    for (let x = 0; x < w; x++) {
      if (mask[y * w + x]) last = x;
      if (x - last <= reach) across[y * w + x] = 1;
    }
    last = 1e9;
    for (let x = w - 1; x >= 0; x--) {
      if (mask[y * w + x]) last = x;
      if (last - x <= reach) across[y * w + x] = 1;
    }
  }
  const out = new Uint8Array(w * h);
  for (let x = 0; x < w; x++) {
    let last = -1e9;
    for (let y = 0; y < h; y++) {
      if (across[y * w + x]) last = y;
      if (y - last <= reach) out[y * w + x] = 1;
    }
    last = 1e9;
    for (let y = h - 1; y >= 0; y--) {
      if (across[y * w + x]) last = y;
      if (last - y <= reach) out[y * w + x] = 1;
    }
  }
  return out;
}

export async function makeCutout(spec: Cutout): Promise<Buffer> {
  const res = await fetch(CDN + spec.src);
  if (!res.ok) throw new Error(`Photo ${spec.src} answered ${res.status}`);
  const { data, info } = await sharp(Buffer.from(await res.arrayBuffer()))
    .resize({ width: spec.width, withoutEnlargement: true })
    .removeAlpha()
    .toColorspace('srgb')
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h } = info;
  const alpha = new Float32Array(w * h);
  const back = new Float32Array(w * h * 3);
  const band = Math.round(w * 0.04);
  const { key } = spec;

  // Edge colors per row, smoothed down the photo so noise does not make stripes.
  const edge = (x0: number) => {
    const rows = new Float32Array(h * 3);
    for (let y = 0; y < h; y++)
      for (let c = 0; c < 3; c++) {
        let sum = 0;
        for (let x = x0; x < x0 + band; x++) sum += data[(y * w + x) * 3 + c];
        rows[y * 3 + c] = sum / band;
      }
    const out = new Float32Array(h * 3);
    const r = Math.round(h * 0.01);
    for (let y = 0; y < h; y++)
      for (let c = 0; c < 3; c++) {
        let sum = 0;
        let n = 0;
        for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r); k++) {
          sum += rows[k * 3 + c];
          n++;
        }
        out[y * 3 + c] = sum / n;
      }
    return out;
  };
  const left = edge(0);
  const right = edge(w - band);

  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const p = i * 3;
      const t = x / (w - 1);
      const px = [data[p], data[p + 1], data[p + 2]];
      if (key.mode === 'horizon') {
        alpha[i] = 0;
        continue;
      }
      if (key.mode === 'bright') {
        const low = Math.min(px[0], px[1], px[2]);
        alpha[i] = 1 - smooth(key.far, key.near, low);
        back[p] = back[p + 1] = back[p + 2] = 250;
        continue;
      }
      let d = 0;
      const bg = [0, 0, 0];
      for (let c = 0; c < 3; c++) bg[c] = left[y * 3 + c] * (1 - t) + right[y * 3 + c] * t;
      // Compare color more than lightness, so soft light on the backdrop is not kept.
      const ly = 0.3 * px[0] + 0.59 * px[1] + 0.11 * px[2];
      const lb = 0.3 * bg[0] + 0.59 * bg[1] + 0.11 * bg[2];
      const dl = ly - lb;
      for (let c = 0; c < 3; c++) {
        const dc = px[c] - bg[c] - dl;
        d += dc * dc;
        back[p + c] = bg[c];
      }
      alpha[i] = smooth(key.near, key.far, Math.sqrt(d + 0.35 * dl * dl));
    }

  if (key.mode !== 'horizon') solidInside(alpha, w, h, w * h * 0.0004, Math.round(w * 0.0035));
  if (key.mode === 'edges') clearOutside(alpha, w, h, Math.round(w * 0.012));

  const line = (spec.solidBelow ?? 2) * h;
  const soft = Math.max(1, (spec.feather ?? 0) * h);
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    const floor = smooth(line - soft, line, y);
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const a = Math.max(alpha[i], floor);
      for (let c = 0; c < 3; c++) {
        const v = data[i * 3 + c];
        // Take the backdrop color out of soft edges such as hair.
        const clean = a > 0.02 && floor === 0 && key.mode !== 'horizon' ? (v - (1 - a) * back[i * 3 + c]) / a : v;
        out[i * 4 + c] = Math.min(255, Math.max(0, clean));
      }
      out[i * 4 + 3] = Math.round(a * 255);
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 80, alphaQuality: 90 }).toBuffer();
}
