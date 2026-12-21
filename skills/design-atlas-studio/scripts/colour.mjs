export function normalise(value) {
  if (!/^#?(?:[a-f0-9]{3}|[a-f0-9]{6})$/i.test(value)) {
    throw new Error('Use three or six hex digits for opaque sRGB colours.');
  }
  const digits = value.replace(/^#/, '').toLowerCase();
  return '#' + (digits.length === 3 ? digits.replace(/./g, '$&$&') : digits);
}

function channels(hex) {
  return hex.slice(1).match(/../g).map(x => parseInt(x, 16));
}

function luminance(hex) {
  const [r, g, b] = channels(hex).map(byte => {
    const c = byte / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(fg, bg) {
  const a = luminance(fg);
  const b = luminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function audit(fg, bg) {
  const ratio = contrast(fg, bg);
  return { fg, bg, ratio, normalTextAA: ratio >= 4.5, largeTextAA: ratio >= 3, nonTextAA: ratio >= 3 };
}

function mix(from, to, fraction) {
  const end = channels(to);
  return '#' + channels(from).map((start, i) =>
    Math.round(start + (end[i] - start) * fraction).toString(16).padStart(2, '0')
  ).join('');
}

export function theme(seed, dark, second) {
  const ink = dark ? '#ffffff' : '#000000';
  const paper = dark ? '#000000' : '#ffffff';
  const ground = mix(dark ? '#111111' : '#f6f6f6', seed, 0.025);
  const surface = dark ? mix('#222222', seed, 0.035) : paper;
  function fit(start, minimum) {
    for (let step = 0; step <= 100; step++) {
      const candidate = mix(start, ink, step / 100);
      if ([ground, surface].every(bg => contrast(candidate, bg) >= minimum)) return candidate;
    }
    throw new Error('No suitable colour found for both backgrounds.');
  }
  const accent = fit(seed, 4.6);
  const tokens = {
    ground, surface, accent,
    'on-accent': paper,
    text: mix(ink, ground, 0.12),
    'text-muted': fit(ground, 4.6),
    'border-strong': fit(ground, 3.1),
  };
  if (second) tokens.secondary = fit(second, 4.6);
  const pairs = [['on-accent', 'accent']];
  for (const bg of ['ground', 'surface']) {
    for (const fg of ['text', 'text-muted', 'accent', ...(second ? ['secondary'] : []), 'border-strong']) pairs.push([fg, bg]);
  }
  const checks = pairs.map(([fg, bg]) => {
    const ratio = contrast(tokens[fg], tokens[bg]);
    const minimum = fg === 'border-strong' ? 3 : 4.5;
    return { fg, bg, ratio, minimum, pass: ratio >= minimum };
  });
  return { tokens, checks };
}
