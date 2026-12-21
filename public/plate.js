// Home plate: Atkinson error-diffusion dither, one dot per device pixel, (ordered Bayer 8×8 on request) of a public-domain artwork into a transparent canvas,
// in one ink. Loaded as a module from the page head, so it draws before Vue hydrates; the
// AtlasHero component calls window.atlasPlate.mount() again after client-side navigation.
//
// Canvas data attributes: src, crop ("x y w h" fractions), focus ("x y"; focus-narrow below 60rem), style, cell (CSS px,
// or "device" for one dot per physical pixel; optional cell-light and cell-dark), sharpen (local contrast, 0–3), gamma,
// contrast, tone-light and tone-dark (lit | lines | shadow), fade ("top bottom left right" as
// fractions of the canvas, dithered rather than masked), dither (atkinson | bayer), reveal (ms)
// and spotlight.
//   lit     ink where the artwork is bright (marble on a dark plate)
//   lines   ink where it is dark (an engraving's lines)
//   shadow  a bright subject drawn in dark ink, its tones stretched to the subject's own range
//           so the marble's mid-tones keep their detail, and kept inside its silhouette
// Styles (data-style, ?style=, or sessionStorage atlas-plate-style from the preview switcher):
//   coarse  Atkinson in 2 px cells     fine    Atkinson, one dot per device pixel
//   line    the artwork's own tones, tinted, no dither
//   screen  parallel lines at 30° that swell with the tone, like a banknote engraving
//   dots    a 45° halftone, like a newspaper photograph
//   hatch   up to four crossed line directions, one more for each step of shadow
// data-pitch sets the distance between lines or dots in CSS px (default 4). An engraving that
// already has its own lines reads best as "line"; the screens suit photographs, chalk and wash.
// data-src-wide names a second crop, used when the canvas is wider than 1.3 to 1.
const STYLES = ['coarse', 'fine', 'line', 'screen', 'dots', 'hatch'];
function styleOf(d) {
  let s = new URLSearchParams(location.search).get('style');
  try { s = s || sessionStorage.getItem('atlas-plate-style'); } catch {}
  return STYLES.includes(s) ? s : STYLES.includes(d.style) ? d.style : 'fine';
}

const BAYER = (() => {
  let m = [[0]];
  while (m.length < 8) {
    const n = m.length;
    m = Array.from({ length: n * 2 }, (_, y) =>
      Array.from({ length: n * 2 }, (_, x) => 4 * m[y % n][x % n] + [[0, 2], [3, 1]][(y / n) | 0][(x / n) | 0]),
    );
  }
  return m.flat().map((v) => (v + 0.5) / 64);
})();

const images = new Map();
function load(src) {
  if (!images.has(src)) {
    images.set(src, new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => img.decode().then(() => resolve(img), () => resolve(img));
      img.onerror = reject;
      img.src = src;
    }));
  }
  return images.get(src);
}

// Resolve any CSS colour (including color-mix, which computes to color(srgb …)) to 0–255 RGB.
function rgb(value) {
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  probe.fillStyle = value;
  probe.fillRect(0, 0, 1, 1);
  return Array.from(probe.getImageData(0, 0, 1, 1).data.slice(0, 3));
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function blur(src, w, h, r) {
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    let acc = 0;
    for (let x = -r; x <= r; x++) acc += src[y * w + Math.min(w - 1, Math.max(0, x))];
    for (let x = 0; x < w; x++) {
      tmp[y * w + x] = acc / (2 * r + 1);
      acc += src[y * w + Math.min(w - 1, x + r + 1)] - src[y * w + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < w; x++) {
    let acc = 0;
    for (let y = -r; y <= r; y++) acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
    for (let y = 0; y < h; y++) {
      out[y * w + x] = acc / (2 * r + 1);
      acc += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x];
    }
  }
  return out;
}

function mountCanvas(canvas) {
  if (canvas.atlasDispose) return canvas.atlasDispose;
  const d = canvas.dataset;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ctx = canvas.getContext('2d');
  let ink = null;
  let frame = null;
  let w = 0;
  let h = 0;
  let raf = 0;
  let bias = 0;
  let pointer = null;
  let disposed = false;
  let revealed = false;
  let style = 'fine';
  let cell = 1;

  function sample(img) {
    const dark = root.classList.contains('dark');
    style = styleOf(d);
    const asked = (dark ? d.cellDark : d.cellLight) || d.cell || (style === 'coarse' ? '2' : 'device');
    // One dot per physical pixel keeps an engraving's hatching; the cap keeps a 4K screen's
    // redraws (reveal, spotlight) to a few million pixels.
    const area = canvas.clientWidth * canvas.clientHeight;
    cell = Math.max(asked === 'device' ? 1 / (devicePixelRatio || 1) : Number(asked), Math.sqrt(area / 3e6));
    w = Math.max(1, Math.round(canvas.clientWidth / cell));
    h = Math.max(1, Math.round(canvas.clientHeight / cell));
    canvas.width = w;
    canvas.height = h;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const o = off.getContext('2d', { willReadFrequently: true });
    const [cx, cy, cw, ch] = (d.crop || '0 0 1 1').split(' ').map(Number);
    const wide = d.srcWide && canvas.clientWidth > canvas.clientHeight * 1.3;
    const narrow = d.focusNarrow && matchMedia('(max-width: 59.999rem)').matches;
    const [fx, fy] = ((wide ? d.focusWide : narrow ? d.focusNarrow : d.focus) || '0.5 0.5').split(' ').map(Number);
    const sw = cw * img.naturalWidth;
    const sh = ch * img.naturalHeight;
    const scale = Math.max(w / sw, h / sh);
    o.drawImage(img, cx * img.naturalWidth, cy * img.naturalHeight, sw, sh, (w - sw * scale) * fx, (h - sh * scale) * fy, sw * scale, sh * scale);
    const px = o.getImageData(0, 0, w, h).data;
    const gamma = Number(d.gamma || 1);
    const contrast = Number(d.contrast || 1);
    const tone = (dark ? d.toneDark : d.toneLight) || 'lit';
    const raw = new Float32Array(w * h);
    const lit = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      raw[i] = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;
    }
    // data-sharpen lifts local contrast first, for tonal engravings whose fine stipple would
    // otherwise average out to one grey.
    const sharpen = Number(d.sharpen || 0);
    const soft = sharpen ? blur(raw, w, h, Math.max(1, Math.round(4 / cell))) : null;
    for (let i = 0; i < w * h; i++) {
      const v = sharpen ? Math.min(1, Math.max(0, raw[i] + sharpen * (raw[i] - soft[i]))) : raw[i];
      lit[i] = (Math.pow(v, gamma) - 0.5) * contrast + 0.5;
    }
    const subject = tone === 'shadow' ? blur(lit, w, h, Math.max(2, Math.round(Math.min(w, h) / 60))) : null;
    let lo = 0;
    let hi = 1;
    let tones = raw;
    if (subject) {
      // Local contrast: white marble on white paper loses its form, so lift the edges of the
      // features (eyes, curls, folds) before stretching the tones.
      // Two scales: the fine pass keeps curls and eyelids crisp, the coarse one the larger folds.
      const fine = blur(raw, w, h, 1);
      const soft = blur(raw, w, h, Math.max(2, Math.round(Math.min(w, h) / 80)));
      tones = raw.map((v, i) => v + 1.6 * (v - fine[i]) + 0.9 * (fine[i] - soft[i]));
      const inside = tones.filter((_, i) => subject[i] > 0.4).sort();
      if (inside.length > 64) {
        lo = inside[Math.floor(inside.length * 0.04)];
        hi = inside[Math.floor(inside.length * 0.985)];
      }
    }
    const [ft, fb, fl, fr] = (d.fade || '0 0 0 0').split(' ').map(Number);
    ink = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      const v = y / h;
      // Squared ramps keep the first rows of a fade empty instead of sprinkling stray dots.
      const ey = (ft ? smooth(0, ft, v) ** 2 : 1) * (fb ? smooth(0, fb, 1 - v) ** 2 : 1);
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const i = y * w + x;
        let value;
        if (tone === 'lines') value = 1 - lit[i];
        else if (tone === 'shadow') {
          const t = Math.min(1, Math.max(0, (tones[i] - lo) / (hi - lo)));
          // Near the silhouette, pixels as dark as the photograph's backdrop are backdrop, not
          // shadow: drop them so the outline dissolves into the page instead of drawing a rim,
          // while the curls (mid-grey marble between dark gaps) survive.
          const m = subject[i];
          const rim = m < 0.6 ? smooth(0.05, 0.2, raw[i]) + smooth(0.3, 0.6, m) * (1 - smooth(0.05, 0.2, raw[i])) : 1;
          value = smooth(0.12, 0.42, m) * rim * Math.pow(1 - t, 0.95);
        }
        else value = lit[i];
        ink[i] = value * ey * (fl ? smooth(0, fl, u) ** 2 : 1) * (fr ? smooth(0, fr, 1 - u) ** 2 : 1);
      }
    }
    frame = ctx.createImageData(w, h);
    const [r, g, b] = rgb(getComputedStyle(canvas).color);
    for (let i = 0; i < w * h * 4; i += 4) {
      frame.data[i] = r;
      frame.data[i + 1] = g;
      frame.data[i + 2] = b;
    }
  }

  // Atkinson error diffusion: passes 6/8 of each pixel's error to six neighbours and drops
  // the rest, which keeps fine edges crisp and leaves highlights clean.
  // ?dither=bayer (or data-dither) switches back to the ordered 8×8 pattern for comparison.
  const algo = new URLSearchParams(location.search).get('dither') || d.dither || 'atkinson';
  let err = null;

  function draw() {
    const data = frame.data;
    const radius = Math.max(w, h) * 0.18;
    const value = (i, x, y) => {
      let v = ink[i] + bias;
      if (pointer) {
        const k = Math.max(0, 1 - Math.hypot(x - pointer[0], y - pointer[1]) / radius);
        v += k * k * 0.3 * (ink[i] > 0.02 ? 1 : 0);
      }
      return v;
    };
    if (style === 'line') {
      for (let i = 0; i < w * h; i++) data[i * 4 + 3] = Math.min(1, Math.max(0, value(i, i % w, (i / w) | 0))) * 255;
    } else if (style === 'screen') {
      // Line pitch of 4 CSS px; each line's half-width is the tone, antialiased over one dot.
      const pitch = Number(d.pitch || 4) / cell;
      const ca = Math.cos(0.52);
      const sa = Math.sin(0.52);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const v = Math.min(1, value(i, x, y));
          const t = (y * ca - x * sa) / pitch;
          const dist = Math.abs(t - Math.floor(t) - 0.5) * 2;
          data[i * 4 + 3] = v > 0.03 ? Math.min(1, Math.max(0, (v - dist) * pitch * 0.5 + 0.5)) * 255 : 0;
        }
      }
    } else if (style === 'dots') {
      const pitch = Number(d.pitch || 4) / cell;
      const c = Math.SQRT1_2;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const v = Math.min(1, value(i, x, y));
          const a = ((x + y) * c) / pitch;
          const b = ((y - x) * c) / pitch;
          // A cosine spot: round dots in the lights, a checkerboard at half tone, round holes in the darks.
          const spot = 0.5 + 0.25 * (Math.cos(a * 2 * Math.PI) + Math.cos(b * 2 * Math.PI));
          data[i * 4 + 3] = v > 0.03 ? Math.min(1, Math.max(0, (v - 1 + spot) * pitch * 0.7 + 0.5)) * 255 : 0;
        }
      }
    } else if (style === 'hatch') {
      const pitch = Number(d.pitch || 4) / cell;
      const turns = [0.79, -0.79, 0, 1.57].map((t) => [Math.cos(t) / pitch, Math.sin(t) / pitch]);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const v = Math.min(1, value(i, x, y));
          let on = 0;
          for (let k = 0; k < 4; k++) {
            const tone = Math.min(0.62, (v - 0.08 - k * 0.2) * 1.7);
            if (tone <= 0) break;
            const t = y * turns[k][0] - x * turns[k][1];
            const dist = Math.abs(t - Math.floor(t) - 0.5) * 2;
            on = Math.max(on, Math.min(1, Math.max(0, (tone - dist) * pitch * 0.5 + 0.5)));
          }
          data[i * 4 + 3] = on * 255;
        }
      }
    } else if (algo === 'atkinson') {
      if (!err || err.length !== w * h) err = new Float32Array(w * h);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          err[i] = Math.max(0, value(i, x, y));
        }
      }
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const on = err[i] > 0.5;
          data[i * 4 + 3] = on ? 255 : 0;
          const e = (err[i] - (on ? 1 : 0)) / 8;
          if (x + 1 < w) err[i + 1] += e;
          if (x + 2 < w) err[i + 2] += e;
          if (y + 1 < h) {
            if (x > 0) err[i + w - 1] += e;
            err[i + w] += e;
            if (x + 1 < w) err[i + w + 1] += e;
          }
          if (y + 2 < h) err[i + 2 * w] += e;
        }
      }
    } else {
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          data[i * 4 + 3] = value(i, x, y) > BAYER[(y & 7) * 8 + (x & 7)] ? 255 : 0;
        }
      }
    }
    ctx.putImageData(frame, 0, 0);
  }

  function reveal() {
    const ms = Number(d.reveal || 0);
    canvas.dataset.ready = '';
    if (!ms || reduced.matches) {
      bias = 0;
      draw();
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / ms);
      bias = -Math.pow(1 - p, 3);
      draw();
      if (p < 1) raf = requestAnimationFrame(step);
    };
    bias = -1;
    draw();
    raf = requestAnimationFrame(step);
  }

  async function render() {
    const wide = d.srcWide && canvas.clientWidth > canvas.clientHeight * 1.3;
    const img = await load(wide ? d.srcWide : d.src).catch(() => null);
    if (disposed) return;
    if (!img) canvas.dispatchEvent(new Event('plate-drawn'));
    if (!img || !canvas.clientWidth) return;
    cancelAnimationFrame(raf);
    sample(img);
    if (revealed) {
      bias = 0;
      draw();
    } else {
      revealed = true;
      reveal();
    }
    // Also sent when the image fails, so nobody waits for a drawing that won't come.
    canvas.dispatchEvent(new Event('plate-drawn'));
  }

  let timer = 0;
  const resize = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(render, revealed ? 120 : 0);
  });
  resize.observe(canvas);
  const theme = new MutationObserver(() => revealed && render());
  theme.observe(root, { attributes: true, attributeFilter: ['class'] });

  const host = canvas.parentElement;
  const move = (event) => {
    if (event.pointerType !== 'mouse' || reduced.matches || !ink || bias !== 0) return;
    const rect = canvas.getBoundingClientRect();
    pointer = [((event.clientX - rect.left) / rect.width) * w, ((event.clientY - rect.top) / rect.height) * h];
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  };
  const leave = () => {
    if (!pointer) return;
    pointer = null;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  };
  if ('spotlight' in d) {
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
  }

  canvas.atlasDispose = () => {
    disposed = true;
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    resize.disconnect();
    theme.disconnect();
    host.removeEventListener('pointermove', move);
    host.removeEventListener('pointerleave', leave);
    delete canvas.atlasDispose;
  };
  return canvas.atlasDispose;
}

function mount() {
  const name = document.documentElement.dataset.plate;
  const canvas = document.querySelector(`[data-plate-name="${name}"] canvas`) || document.querySelector('.atlas-plate canvas');
  return canvas ? mountCanvas(canvas) : undefined;
}

// The preview switcher changes plate or style in place.
function remount() {
  for (const canvas of document.querySelectorAll('.atlas-plate canvas')) canvas.atlasDispose?.();
  return mount();
}

window.atlasPlate = { mount, remount, mountCanvas, styles: STYLES };
dispatchEvent(new Event('atlas-plate-ready'));
mount();
