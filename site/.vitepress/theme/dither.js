// Ordered (Bayer 8×8) dither of an image into a transparent canvas, one ink colour.
// The canvas stays invisible until its first frame is drawn, so a slow image never
// shows an empty plate. Options come from data attributes on the canvas:
// src, invert (ink the dark lines of a print), crop ("x y w h" as fractions), focus ("x y"), cell (CSS px), gamma, contrast,
// quiet ("from to": fade the ink in from the left, or from the top on tall canvases),
// reveal (ms) and spotlight (brighten the plate around a mouse pointer).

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

function inkColor(canvas) {
  const [r, g, b] = getComputedStyle(canvas).color.match(/[\d.]+/g).map(Number);
  return [r, g, b];
}

export function mountDither(canvas) {
  const d = canvas.dataset;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ctx = canvas.getContext('2d');
  let lum = null;
  let frame = null;
  let w = 0;
  let h = 0;
  let raf = 0;
  let bias = 0;
  let pointer = null;
  let disposed = false;
  let revealed = false;

  function sample(img) {
    const cell = Number(d.cell || 3);
    w = Math.max(1, Math.round(canvas.clientWidth / cell));
    h = Math.max(1, Math.round(canvas.clientHeight / cell));
    canvas.width = w;
    canvas.height = h;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const o = off.getContext('2d', { willReadFrequently: true });
    const [cx, cy, cw, ch] = (d.crop || '0 0 1 1').split(' ').map(Number);
    const [fx, fy] = (d.focus || '0.5 0.5').split(' ').map(Number);
    const sw = cw * img.naturalWidth;
    const sh = ch * img.naturalHeight;
    const scale = Math.max(w / sw, h / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    o.drawImage(img, cx * img.naturalWidth, cy * img.naturalHeight, sw, sh, (w - dw) * fx, (h - dh) * fy, dw, dh);
    const px = o.getImageData(0, 0, w, h).data;
    const gamma = Number(d.gamma || 1);
    const contrast = Number(d.contrast || 1);
    const invert = 'invert' in d;
    const [qa, qb] = (d.quiet || '0 0').split(' ').map(Number);
    const tall = h > w * 1.05;
    lum = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        let v = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;
        v = (Math.pow(v, gamma) - 0.5) * contrast + 0.5;
        if (invert) v = 1 - v;
        if (qb > qa) {
          const k = Math.min(1, Math.max(0, ((tall ? y / h : x / w) - qa) / (qb - qa)));
          v *= k * k * (3 - 2 * k);
        }
        lum[i] = v;
      }
    }
    frame = ctx.createImageData(w, h);
    const [r, g, b] = inkColor(canvas);
    for (let i = 0; i < w * h; i++) frame.data.set([r, g, b], i * 4);
  }

  function draw() {
    const data = frame.data;
    const radius = Math.max(w, h) * 0.18;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        let v = lum[i] + bias;
        if (pointer) {
          const k = Math.max(0, 1 - Math.hypot(x - pointer[0], y - pointer[1]) / radius);
          v += k * k * 0.3;
        }
        data[i * 4 + 3] = v > BAYER[(y & 7) * 8 + (x & 7)] ? 255 : 0;
      }
    }
    ctx.putImageData(frame, 0, 0);
  }

  function show() {
    canvas.dataset.ready = '';
  }

  function reveal() {
    const ms = Number(d.reveal || 0);
    if (!ms || reduced.matches) {
      bias = 0;
      draw();
      show();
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
    show();
    raf = requestAnimationFrame(step);
  }

  async function render() {
    const img = await load(d.src).catch(() => null);
    if (!img || disposed || !canvas.clientWidth) return;
    cancelAnimationFrame(raf);
    sample(img);
    if (revealed) {
      bias = 0;
      draw();
    } else {
      revealed = true;
      reveal();
    }
  }

  let timer = 0;
  const resize = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(render, revealed ? 120 : 0);
  });
  resize.observe(canvas);
  const theme = new MutationObserver(() => revealed && render());
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  const host = canvas.parentElement;
  const move = (event) => {
    if (event.pointerType !== 'mouse' || reduced.matches || !lum || bias !== 0) return;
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

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    resize.disconnect();
    theme.disconnect();
    host.removeEventListener('pointermove', move);
    host.removeEventListener('pointerleave', leave);
  };
}
