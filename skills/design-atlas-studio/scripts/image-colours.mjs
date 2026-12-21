import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

const SIGNATURE = '89504e470d0a1a0a';
const CHANNELS = { 0: 1, 2: 3, 4: 2, 6: 4 };

function decodePng(path) {
  const buf = readFileSync(path);
  if (buf.subarray(0, 8).toString('hex') !== SIGNATURE) throw new Error('extract reads PNG files only; export the image as PNG first.');
  let width = 0;
  let height = 0;
  let depth = 0;
  let type = 0;
  let interlace = 0;
  let palette = null;
  let alpha = null;
  const data = [];
  for (let at = 8; at < buf.length;) {
    const length = buf.readUInt32BE(at);
    const kind = buf.toString('ascii', at + 4, at + 8);
    const body = buf.subarray(at + 8, at + 8 + length);
    if (kind === 'IHDR') {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      depth = body[8];
      type = body[9];
      interlace = body[12];
    } else if (kind === 'PLTE') palette = body;
    else if (kind === 'tRNS') alpha = body;
    else if (kind === 'IDAT') data.push(body);
    else if (kind === 'IEND') break;
    at += 12 + length;
  }
  if (depth !== 8 || interlace !== 0 || !(type in CHANNELS || type === 3)) {
    throw new Error('extract supports 8-bit, non-interlaced PNG (greyscale, RGB, RGBA or indexed); re-export the image.');
  }
  if (type === 3 && !palette) throw new Error('indexed PNG has no palette.');
  const bpp = type === 3 ? 1 : CHANNELS[type];
  const raw = inflateSync(Buffer.concat(data));
  const stride = width * bpp;
  const out = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const filter = raw[y * (stride + 1)];
    const row = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const cur = out.subarray(y * stride, (y + 1) * stride);
    const prev = y ? out.subarray((y - 1) * stride, y * stride) : Buffer.alloc(stride);
    for (let x = 0; x < stride; x += 1) {
      const a = x >= bpp ? cur[x - bpp] : 0;
      const b = prev[x];
      const c = x >= bpp ? prev[x - bpp] : 0;
      let v = row[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[x] = v & 255;
    }
  }
  const pixel = (i) => {
    const o = i * bpp;
    if (type === 3) return [palette[out[o] * 3], palette[out[o] * 3 + 1], palette[out[o] * 3 + 2], alpha?.[out[o]] ?? 255];
    if (type === 0) return [out[o], out[o], out[o], 255];
    if (type === 4) return [out[o], out[o], out[o], out[o + 1]];
    return [out[o], out[o + 1], out[o + 2], type === 6 ? out[o + 3] : 255];
  };
  return { width, height, pixel };
}

const toLinear = (c) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

function oklab([r, g, b]) {
  const [lr, lg, lb] = [r, g, b].map(toLinear);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

const hex = (rgb) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const distance = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;

export function extractColours(path, count = 6) {
  const { width, height, pixel } = decodePng(path);
  const total = width * height;
  const step = Math.max(1, Math.floor(Math.sqrt(total / 40000)));
  const samples = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const p = pixel(y * width + x);
      if (p[3] < 128) continue;
      samples.push({ rgb: p.slice(0, 3), lab: oklab(p) });
    }
  }
  if (!samples.length) throw new Error('the image has no opaque pixels.');
  const centres = [samples[0].lab];
  while (centres.length < Math.min(count, samples.length)) {
    let best = samples[0];
    let far = -1;
    for (const s of samples) {
      const d = Math.min(...centres.map((c) => distance(s.lab, c)));
      if (d > far) {
        far = d;
        best = s;
      }
    }
    if (far <= 0) break;
    centres.push(best.lab);
  }
  let groups = [];
  for (let round = 0; round < 12; round += 1) {
    groups = centres.map(() => ({ n: 0, lab: [0, 0, 0], rgb: [0, 0, 0] }));
    for (const s of samples) {
      let k = 0;
      let d = Infinity;
      centres.forEach((c, i) => {
        const e = distance(s.lab, c);
        if (e < d) {
          d = e;
          k = i;
        }
      });
      const g = groups[k];
      g.n += 1;
      for (let i = 0; i < 3; i += 1) {
        g.lab[i] += s.lab[i];
        g.rgb[i] += s.rgb[i];
      }
    }
    groups.forEach((g, i) => {
      if (g.n) centres[i] = g.lab.map((v) => v / g.n);
    });
  }
  const colours = groups.filter((g) => g.n).map((g) => {
    const [L, a, b] = g.lab.map((v) => v / g.n);
    return {
      hex: hex(g.rgb.map((v) => v / g.n)),
      share: Math.round((g.n / samples.length) * 1000) / 10,
      lightness: Math.round(L * 1000) / 1000,
      chroma: Math.round(Math.hypot(a, b) * 1000) / 1000,
    };
  }).sort((x, y) => y.share - x.share);
  const seeds = colours
    .filter((c) => c.chroma >= 0.04 && c.share >= 2 && c.lightness > 0.25 && c.lightness < 0.85)
    .sort((x, y) => y.chroma * Math.sqrt(y.share) - x.chroma * Math.sqrt(x.share))
    .map((c) => c.hex);
  return { width, height, colours, seeds, ...(seeds.length ? {} : { note: 'no area is both coloured and mid-light; the image is near neutral, so take the accent from another source the product owns' }) };
}
