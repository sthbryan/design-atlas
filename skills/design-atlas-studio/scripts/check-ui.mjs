#!/usr/bin/env node
import { lstatSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join } from 'node:path';

const USAGE = 'node scripts/check-ui.mjs <file-or-dir>... [--baseline FILE] [--write-baseline FILE] [--design DESIGN.md] [--help]';
const KINDS = {
  '.css': 'css', '.scss': 'css',
  '.html': 'markup', '.htm': 'markup', '.vue': 'markup', '.svelte': 'markup', '.astro': 'markup',
  '.js': 'code', '.jsx': 'code', '.ts': 'code', '.tsx': 'code',
  '.md': 'md', '.mdx': 'md',
};
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'vendor']);
const MIN_REASON = 10;
const STYLE = ['css', 'markup', 'code'];
const UI = ['markup', 'code'];
const COPY = ['markup', 'code', 'md'];

const EMO = '(?:\\p{Emoji_Presentation}|\\p{Extended_Pictographic}\\uFE0F)';
const TW = '(?<![\\w-])(?:[\\w-]+:)*';
const END = '(?![\\w-])';

function re(source, flags = 'g') {
  return new RegExp(source, flags.includes('g') ? flags : flags + 'g');
}

function lineText(ctx, index) {
  const n = ctx.lineOf(index);
  return ctx.lines[n - 1] ?? '';
}

function nearLines(ctx, index, after = 1) {
  const n = ctx.lineOf(index);
  return ctx.lines.slice(n - 1, n + after).join('\n');
}

function block(ctx, index) {
  const open = ctx.text.lastIndexOf('{', index);
  const close = ctx.text.lastIndexOf('}', index);
  if (open < 0 || close > open) return { selector: '', body: lineText(ctx, index) };
  const before = Math.max(ctx.text.lastIndexOf('}', open), ctx.text.lastIndexOf(';', open), ctx.text.lastIndexOf('{', open - 1));
  const end = ctx.text.indexOf('}', index);
  return { selector: ctx.text.slice(before + 1, open), body: ctx.text.slice(open, end < 0 ? ctx.text.length : end) };
}

function tagEnd(text, start) {
  let quote = null;
  let depth = 0;
  const limit = Math.min(text.length, start + 3000);
  for (let i = start + 1; i < limit; i++) {
    const c = text[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'" || c === '`') quote = c;
    else if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (c === '>' && depth <= 0) return i + 1;
  }
  return limit;
}

function tags(ctx, names) {
  const out = [];
  for (const m of ctx.text.matchAll(re(`<(?:${names})(?=[\\s/>])`))) out.push({ index: m.index, tag: ctx.text.slice(m.index, tagEnd(ctx.text, m.index)) });
  return out;
}

const CLASS_CALL = /\b(?:cn|cva|clsx|cx|classNames|twMerge|tv)\(/g;

function classScope(ctx, index) {
  const from = Math.max(0, index - 3000);
  const before = ctx.text.slice(from, index);
  const tag = [...before.matchAll(/<[A-Za-z]/g)].at(-1);
  if (tag) {
    const end = tagEnd(ctx.text, from + tag.index);
    if (end > index) return ctx.text.slice(from + tag.index, end);
  }
  const call = [...before.matchAll(CLASS_CALL)].at(-1);
  if (call) {
    let depth = 0;
    let quote = null;
    for (let i = from + call.index + call[0].length - 1; i < ctx.text.length; i++) {
      const c = ctx.text[i];
      if (quote) { if (c === quote) quote = null; continue; }
      if (c === '"' || c === "'" || c === '`') quote = c;
      else if (c === '(') depth++;
      else if (c === ')' && --depth === 0) {
        if (i > index) return ctx.text.slice(from + call.index, i);
        break;
      }
    }
  }
  return lineText(ctx, index);
}

function boundValues(text, names) {
  const out = new Set();
  const add = (kind, value) => {
    const literal = value.match(/^\s*(["'])([^"'`]*)\1\s*$/);
    out.add(literal ? `text:${literal[2]}` : `${kind}:${value.trim()}`);
  };
  for (const m of text.matchAll(re(`\\s(:|v-bind:)?(?:${names})\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{\\s*(\`[^\`]*\`|[^{}]*)\\s*\\})`))) {
    if (m[4] !== undefined) add('code', m[4]);
    else add(m[1] ? 'code' : 'text', m[2] ?? m[3]);
  }
  return out;
}

function matches(pattern, unless) {
  return (ctx) => {
    const out = [];
    for (const m of ctx.text.matchAll(pattern)) {
      if (!unless || !unless(ctx, m)) out.push({ index: m.index });
    }
    return out;
  };
}

function hexKey(hex) {
  let h = hex.toLowerCase();
  if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
  return '#' + h.slice(0, 6);
}

const toHex = (rgb) => '#' + rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('');

function numbers(body) {
  return body.replace(/_/g, ' ').split('/')[0].split(/[\s,]+/).filter(Boolean);
}

function hslToRgb(h, s, l) {
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  return [0, 8, 4].map((n) => 255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
}

function oklchToRgb(L, C, H) {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return lin.map((v) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055));
}

function colourKey(fn, body) {
  const parts = numbers(body);
  const num = (v, scale) => (v.endsWith('%') ? (parseFloat(v) / 100) * scale : parseFloat(v));
  if (parts.length < 3 || parts.slice(0, 3).some((v) => Number.isNaN(parseFloat(v)))) return null;
  if (fn.startsWith('rgb')) return toHex(parts.slice(0, 3).map((v) => num(v, 255)));
  if (fn.startsWith('hsl')) return toHex(hslToRgb(parseFloat(parts[0]), num(parts[1].endsWith('%') ? parts[1] : parts[1] + '%', 1), num(parts[2].endsWith('%') ? parts[2] : parts[2] + '%', 1)));
  if (fn === 'oklch') return toHex(oklchToRgb(num(parts[0], 1), num(parts[1], 0.4), parseFloat(parts[2])));
  return `${fn}(${parts.join(' ')})`;
}

const HEX = /(?<![\w&#.$-])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g;
const COLOUR_FN = /\b(rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(\s*([^()]*)\)/gi;

function colours(text, strict) {
  const out = [];
  for (const m of text.matchAll(HEX)) {
    if (strict) {
      const start = text.lastIndexOf('\n', m.index) + 1;
      const prefix = text.slice(start, m.index);
      const rest = text.slice(m.index + m[0].length, m.index + m[0].length + 40);
      if (!/[:=(\[,]/.test(prefix) || /^\s*[{,]/.test(rest) || /(?:href|xlink:href|to)\s*=\s*\{?\s*["'`]?$|url\(\s*["']?$/.test(prefix)) continue;
    }
    out.push({ index: m.index, literal: m[0], key: hexKey(m[1]) });
  }
  for (const m of text.matchAll(COLOUR_FN)) {
    const key = colourKey(m[1].toLowerCase(), m[2]);
    if (key) out.push({ index: m.index, literal: m[0], key });
  }
  return out;
}

const GENERIC_FONTS = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-sans-serif', 'ui-serif', 'ui-monospace', 'ui-rounded', 'emoji', 'math', 'fangsong', 'inherit', 'initial', 'unset', 'revert', 'revert-layer', '-apple-system', 'blinkmacsystemfont']);

function fonts(text) {
  const out = [];
  const add = (index, value) => {
    const first = value.split(',')[0].trim().replace(/^["'`]|["'`]$/g, '').replace(/_/g, ' ').trim();
    if (first && !first.startsWith('var(') && !first.startsWith('$') && !first.startsWith('{') && !GENERIC_FONTS.has(first.toLowerCase())) out.push({ index, name: first });
  };
  for (const m of text.matchAll(/(?<![\w-])(?:font-family|--font-(?!(?:weight|size|style|stretch|feature|variation)(?![a-z]))(?:(?!--)[\w-])+)\s*:\s*([^;{}\n]+)/g)) add(m.index, m[1]);
  for (const m of text.matchAll(/\bfontFamily\s*:\s*(["'`])([^"'`]+)\1/g)) add(m.index, m[2]);
  for (const m of text.matchAll(/(?<![\w-])font-\[([^\]]+)\]/g)) if (!/^\d|^(?:length|number):/.test(m[1])) add(m.index, m[1]);
  return out;
}

const namesFont = (text, name) => re(`(?<![\\p{L}\\p{N}])${name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u').test(text);

const ICON_SETS = [
  [/^lucide/, 'lucide'], [/^@heroicons\//, 'heroicons'], [/^react-icons\/(\w+)/, null], [/^(?:@phosphor-icons\/|phosphor-)/, 'phosphor'],
  [/^@tabler\/icons/, 'tabler'], [/^@radix-ui\/react-icons/, 'radix'], [/^(?:react-feather|feather-icons)/, 'feather'],
  [/^@fortawesome\//, 'fontawesome'], [/^@mui\/icons-material/, 'material'], [/^iconoir/, 'iconoir'], [/^@iconify\//, 'iconify'],
];

const RULES = [
  {
    id: 'placeholder-link', severity: 'blocking', waivable: false, kinds: UI,
    what: 'A link to "#" or javascript:void(0) that goes nowhere',
    message: 'Link points at "#" or javascript:; give it a real destination, use a <button> for an action, or remove it',
    find: matches(/(?<![.\w$-])href\s*=\s*(?:\{\s*)?(["'`])(?:#|javascript:\s*(?:void\s*\(?0\)?;?)?)\1/gi),
  },
  {
    id: 'dead-handler', severity: 'blocking', waivable: false, kinds: UI,
    what: 'A click or submit handler that does nothing',
    message: 'Handler is empty; wire the real action or remove the control and report the gap',
    find: matches(/(?:\bonClick|\bonclick|\bonSubmit|\bonsubmit|(?:@click|@submit|\bv-on:click|\bon:click)(?:[.|]prevent(?:Default)?)?)\s*=\s*(?:\{\s*(?:\(\s*\w*\s*\)|\w+)\s*=>\s*(?:\{\s*\}|null|undefined)\s*\}|(["'])\s*\1|(["'])\s*(?:javascript:)?void\(0\);?\s*\2|\{\s*(?:undefined|null)\s*\})/g),
  },
  {
    id: 'focus-reset', severity: 'blocking', waivable: false, kinds: STYLE,
    what: 'outline: none, outline: 0 or Tailwind outline-none or outline-hidden with no visible focus replacement',
    message: 'Focus outline removed with no focus-visible replacement; keyboard users lose their place',
    find(ctx) {
      const out = [];
      const globalRing = /:focus-visible[^{]*\{[^}]*(?:outline\s*:(?!\s*(?:none|0(?:px)?\s*(?:[;}]|!)))|box-shadow\s*:(?!\s*none)|border(?!-radius)[\w-]*\s*:)/.test(ctx.text);
      for (const m of ctx.text.matchAll(/(?<![\w-])outline\s*:\s*["']?(?:none|0(?:px)?)\b(?!\.)/gi)) {
        const { selector, body } = block(ctx, m.index);
        if (/:not\(\s*:focus-visible\s*\)/.test(selector) || globalRing) continue;
        if (/focus/.test(selector) && /box-shadow|border(?:-color)?\s*:/.test(body)) continue;
        out.push({ index: m.index });
      }
      for (const m of ctx.text.matchAll(re(`${TW}outline-(?:none|hidden)${END}`))) {
        if (!/(?:focus-visible|focus|focus-within):(?:ring|outline-(?!none|hidden)|shadow|border)/.test(classScope(ctx, m.index))) out.push({ index: m.index });
      }
      return out;
    },
  },
  {
    id: 'clickable-div', severity: 'blocking', waivable: false, kinds: UI,
    what: 'A div or span with a click handler and no role, or a link with a click handler and no href',
    message: 'Clickable div, span or link without href is not reachable by keyboard or announced as a control; use <button> or <a href>',
    find: (ctx) => [...tags(ctx, 'div|span'), ...tags(ctx, 'a').filter(({ tag }) => !/[\s:.\[](?:href|routerLink|to)\b|\{\s*(?:\.\.\.|href\s*\})/.test(tag))]
      .filter(({ tag }) => /\s(?:onClick|onclick|@click|v-on:click|on:click|\(click\))(?:[.|]\w+)*\s*=(?!\s*(["'])\s*\1)/.test(tag) && !/\srole\s*=/.test(tag))
      .map(({ index }) => ({ index })),
  },
  {
    id: 'zoom-blocked', severity: 'blocking', waivable: false, kinds: UI,
    what: 'A viewport meta tag or Next.js viewport export that blocks pinch zoom',
    message: 'user-scalable=no or maximum-scale=1 stops people zooming; remove it',
    find: matches(/user-scalable\s*=\s*(?:no|0)\b|maximum-scale\s*=\s*1(?:\.0*)?(?![\d.])|\buserScalable\s*:\s*false\b|\bmaximumScale\s*:\s*1(?:\.0*)?(?![\d.])/gi, (ctx, m) => m[0].includes(':') && !/\bviewport\b/i.test(ctx.text)),
  },
  {
    id: 'img-alt', severity: 'blocking', waivable: false, kinds: UI,
    what: 'An <img> with no alt attribute',
    message: 'Image has no alt attribute; describe it, or use alt="" if it is decorative',
    find: (ctx) => tags(ctx, 'img')
      .filter(({ tag }) => !/[\s:]alt(?:\s*=|[\s/>])/.test(tag) && !/\{\s*(?:\.\.\.|alt\s*\})/.test(tag))
      .map(({ index }) => ({ index })),
  },
  {
    id: 'placeholder-only-label', severity: 'blocking', waivable: false, kinds: UI,
    what: 'An input or textarea whose only label is its placeholder',
    message: 'Field has a placeholder but no associated label; add a visible <label for> or wrap it in <label>',
    find(ctx) {
      const out = [];
      const labelled = boundValues(ctx.text, 'for|htmlFor');
      for (const { index, tag } of tags(ctx, 'input|textarea')) {
        if (!/\splaceholder\s*=/.test(tag) || /\s(?::|v-bind:)?aria-label(?:ledby)?\s*=|\{\s*\.\.\./.test(tag)) continue;
        if (/\stype\s*=\s*["'](?:hidden|submit|button|checkbox|radio|reset|image)["']/.test(tag)) continue;
        const ids = boundValues(tag, 'id');
        if (/\s\{\s*id\s*\}/.test(tag)) ids.add('code:id');
        if ([...ids].some((id) => labelled.has(id))) continue;
        if (ctx.text.lastIndexOf('<label', index) > ctx.text.lastIndexOf('</label', index)) continue;
        out.push({ index });
      }
      return out;
    },
  },
  {
    id: 'loose-label', severity: 'blocking', waivable: false, kinds: UI,
    what: 'A <label> that has no for or htmlFor and wraps no field',
    message: 'Label is not tied to a field, so its name is never announced; add for/htmlFor with the field id, or wrap the field',
    find: (ctx) => tags(ctx, 'label')
      .filter(({ index, tag }) => {
        if (/[\s:.\[](?:for|htmlFor)\b|\{\s*(?:\.\.\.|htmlFor\s*\})/.test(tag)) return false;
        const end = ctx.text.indexOf('</label', index);
        const inside = end < 0 ? '' : ctx.text.slice(index + tag.length, end);
        return end >= 0 && !/<(?:input|select|textarea|button|meter|output|progress|slot|[A-Z]|[a-z]+-)|\{[^}]*(?:children|input|field|control|slot)|\{@render|\{%|\{\{/.test(inside);
      })
      .map(({ index }) => ({ index })),
  },
  {
    id: 'unsourced-proof', severity: 'blocking', waivable: false, kinds: COPY,
    what: 'A social-proof number or rating ("Trusted by 10,000+", "4.9 stars") with no visible source',
    message: 'Proof claim needs a real source or a visible placeholder label; never invent it',
    find: matches(/\btrusted by\s+(?:over\s+)?\d[\d,.]*\s*[kKmM]?\+?|\b\d[\d,.]*\s*[kKmM]?\+\s+(?:happy\s+|satisfied\s+)?(?:customers|users|teams|companies|developers|businesses|clients)\b|\b[1-5]\.\d\s*(?:\/\s*5|out of 5|stars?)\b|★{4,}/gi),
  },
  {
    id: 'guilt-decline', severity: 'blocking', waivable: false, kinds: COPY,
    what: 'A way to say no that shames the person ("No thanks, I prefer to pay more")',
    message: 'The way to refuse shames the person for refusing; write "No thanks"',
    find: matches(/\bno[,.]?\s*(?:thanks|thank you)?[,.:]?\s+I(?:['\u2019]d rather| would rather| prefer| love| like| hate|['\u2019]ll| don['\u2019]t (?:like|care about|want)(?: to)?)(?: to)?\s+(?:pay(?:ing)?\s+(?:the\s+)?(?:full|more|extra)|miss(?:ing)?\s+out|los(?:e|ing)\s+(?:money|sales|customers)|sav(?:e|ing)\s+(?:money|time|[$€£\d])|wast(?:e|ing)|overpay(?:ing)?|full price|discounts?|deals|more (?:sales|customers|traffic)|grow(?:ing)?)\b|\bno,?\s*(?:gracias)?[,.:]?\s+(?:prefiero (?:pagar (?:más|de más|el precio completo)|perder|seguir perdiendo)|no (?:quiero|me (?:gusta|interesa)) (?:ahorrar|mejorar|crecer|vender))/gi),
  },
  {
    id: 'placeholder-copy', severity: 'blocking', waivable: false, kinds: COPY,
    what: 'Lorem ipsum or stock placeholder names left in the UI',
    message: 'Placeholder copy left in; use real content or a clearly labelled placeholder',
    find: matches(/\blorem ipsum\b|\bdolor sit amet\b|\b(?:John|Jane) Doe\b/gi),
  },
  {
    id: 'transition-all', severity: 'important', waivable: true, kinds: STYLE,
    what: 'transition: all or Tailwind transition-all',
    message: 'Animating "all" also animates layout and colour you did not mean to; name the properties',
    find: matches(re(`\\btransition(?:-property)?\\s*:\\s*["']?all\\b|${TW}transition-all${END}`)),
  },
  {
    id: 'scale-zero-entrance', severity: 'important', waivable: true, kinds: STYLE,
    what: 'An element that grows from scale(0) or scale-0',
    message: 'Entrance from scale 0 looks like it appears from nowhere; start near 0.95 with opacity',
    find: matches(re(`\\bscale\\(\\s*0(?:\\.0+)?\\s*(?:,\\s*0(?:\\.0+)?\\s*)?\\)|${TW}scale-0(?![\\w.-])|\\bscale\\s*:\\s*0(?![.\\d])`)),
  },
  {
    id: 'overshoot-easing', severity: 'important', waivable: true, kinds: STYLE,
    what: 'A cubic-bezier (or a Motion ease array) with a value above 1 or below 0',
    message: 'Overshooting curve makes UI bounce; use an ease-out curve without overshoot',
    find(ctx) {
      const out = [];
      const pattern = /cubic-bezier\(\s*([-\d.]+)[\s,_]+([-\d.]+)[\s,_]+([-\d.]+)[\s,_]+([-\d.]+)\s*\)|\bease\s*:\s*\[\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\]/g;
      for (const m of ctx.text.matchAll(pattern)) {
        const values = m.slice(1).filter((v) => v !== undefined).map(Number);
        if (values.some((v) => v > 1 || v < 0)) out.push({ index: m.index });
      }
      return out;
    },
  },
  {
    id: 'infinite-animation', severity: 'important', waivable: true, kinds: STYLE,
    what: 'An infinite animation, animate-pulse, animate-ping or animate-bounce outside a loading state',
    message: 'Endless motion should mark a real live or loading state; otherwise remove it',
    find: matches(re(`\\banimation(?:-iteration-count)?\\s*:[^;{}\\n]*\\binfinite\\b|${TW}animate-(?:pulse|ping|bounce)${END}|\\brepeat\\s*:\\s*Infinity\\b`), (ctx, m) => /spin|rotat|load|skeleton|shimmer|progress|aria-busy|placeholder/i.test(lineText(ctx, m.index))),
  },
  {
    id: 'motion-no-reduced', severity: 'important', waivable: true, kinds: STYLE, scope: 'file',
    what: 'Keyframe animation in a project with no prefers-reduced-motion handling anywhere in the scanned files',
    message: 'Animation has no reduced-motion path in the scanned files; add a prefers-reduced-motion or motion-safe variant',
    find(ctx) {
      if (ctx.project.reducedMotion) return [];
      const m = ctx.text.match(/@keyframes\s|(?<![\w-])(?:[\w-]+:)*animate-(?!spin|none)[\w-]+|\banimation\s*:(?!\s*none)/);
      return m ? [{ index: m.index }] : [];
    },
  },
  {
    id: 'gradient-text', severity: 'important', waivable: true, kinds: STYLE,
    what: 'Text filled with a background (background-clip: text, bg-clip-text)',
    message: 'Gradient-filled text reads as generated; use solid ink and size or weight for emphasis',
    find: matches(re(`(?:-webkit-)?background-clip\\s*:\\s*["']?text\\b|${TW}bg-clip-text${END}|text-fill-color\\s*:\\s*["']?transparent|\\b(?:Webkit)?BackgroundClip\\s*:\\s*["']text`, 'gi')),
  },
  {
    id: 'stock-gradient', severity: 'important', waivable: true, kinds: STYLE,
    what: 'Stock violet, indigo, purple or fuchsia gradient stops',
    message: 'Stock violet or indigo gradient is a default look; pick surfaces and one accent from the direction',
    find: matches(re(`${TW}(?:from|via|to)-(?:violet|indigo|purple|fuchsia)-\\d{2,3}(?:\\/\\d+)?${END}|(?:linear|radial|conic)-gradient\\([^;{}]*\\b(?:violet|indigo|purple|fuchsia|magenta)\\b`)),
  },
  {
    id: 'stock-indigo', severity: 'important', waivable: true, kinds: STYLE,
    what: 'Tailwind stock indigo or violet used as the brand colour',
    message: 'Default indigo or violet accent; choose the accent from the product direction and name it as a token',
    find: matches(re(`${TW}(?:bg|text|border|ring|fill|stroke|outline|accent|decoration|caret|divide|shadow)-(?:indigo|violet)-\\d{2,3}(?:\\/\\d+)?${END}|#(?:6366f1|4f46e5|4338ca|818cf8|8b5cf6|7c3aed|6d28d9|a78bfa)(?![\\w-])`, 'gi')),
  },
  {
    id: 'side-stripe', severity: 'important', waivable: true, kinds: STYLE,
    what: 'A decorative coloured stripe on one side of a card or alert',
    message: 'One-sided stripe is decoration; use a full border, a tint, or an icon with a label',
    find: matches(re(`${TW}border-(?:l|s)-(?:2|4|8|\\[\\d+px\\])${END}|\\bborder-(?:left|inline-start)\\s*:\\s*(?:[2-9]|\\d{2,})(?:\\.\\d+)?px\\s+(?:solid|double)|\\bborder-(?:left|inline-start)-width\\s*:\\s*(?:[2-9]|\\d{2,})px`),
      (ctx, m) => /blockquote|timeline/i.test(lineText(ctx, m.index)) || /blockquote/i.test(block(ctx, m.index).selector)),
  },
  {
    id: 'backdrop-no-webkit', severity: 'important', waivable: true, kinds: STYLE,
    what: 'backdrop-filter written without its -webkit- twin',
    message: 'Safari still needs -webkit-backdrop-filter; add it next to backdrop-filter, with an opaque fallback',
    find(ctx) {
      const out = [];
      for (const m of ctx.text.matchAll(/(?<![\w-])backdrop-filter\s*:|\bbackdropFilter\s*:/g)) {
        const body = block(ctx, m.index).body + '\n' + nearLines(ctx, Math.max(0, m.index - 200), 8);
        if (!/-webkit-backdrop-filter\s*:|WebkitBackdropFilter\s*:/.test(body)) out.push({ index: m.index });
      }
      return out;
    },
  },
  {
    id: 'viewport-height', severity: 'important', waivable: true, kinds: STYLE,
    what: '100vh or h-screen on a full-height section',
    message: '100vh hides content under mobile browser bars; use 100svh for sections, 100dvh for app shells',
    find: matches(re(`(?<![\\w.-])100vh\\b|${TW}(?:min-|max-)?h-screen${END}`), (ctx, m) => /\b\d+[sdl]vh\b|h-[sdl]vh|-screen-[sdl]vh/.test(nearLines(ctx, m.index, 2))),
  },
  {
    id: 'emoji-icon', severity: 'important', waivable: true, kinds: UI,
    what: 'An emoji used as an icon, bullet or label decoration in markup',
    message: 'Emoji used as an icon; use the project icon set or plain text',
    find: matches(re(`>\\s*${EMO}|${EMO}\\s*</|\\b(?:icon|emoji)\\s*[:=]\\s*\\{?\\s*["'\`]\\s*${EMO}|["'\`]\\s*${EMO}\\s*\\S|\\S\\s${EMO}\\s*["'\`]`, 'gu')),
  },
  {
    id: 'sparkle-icon', severity: 'polish', waivable: true, kinds: UI,
    what: 'A sparkle or magic wand icon marking an AI feature',
    message: 'Sparkle icon says "AI", not what happens; name the action, or use an icon that shows the result',
    find: matches(re(`<(?:\\w+\\.)?(?:[A-Z][a-z]{1,2})?(?:Sparkles?|MagicWand|Wand(?:Sparkles|2)?)(?:Icon)?(?=[\\s/>])|\\b(?:icon|name)\\s*[:=]\\s*\\{?\\s*(?:(?:Sparkles?|MagicWand|WandSparkles)(?:Icon)?\\b|["'](?:[\\w-]+:)?(?:sparkles?|magic-wand|wand-sparkles)["'])|\\bauto_awesome\\b`)),
  },
  {
    id: 'generic-claim', severity: 'important', waivable: true, kinds: COPY,
    what: 'Buzzword marketing copy (supercharge, seamless, unlock, revolutionise, next-level)',
    message: 'Buzzword copy says nothing specific; name the task and the object in plain words',
    find: matches(/\b(?:unlock (?:seamless|the (?:power|full potential))|seamless(?:ly)? (?:integrat\w*|experience|workflow|collaboration)|(?<!\b(?:tile|loop|repeat|join)s? )seamlessly|revolutioni[sz]e (?:your|the way)|supercharge (?:your|the)|next-level|game[- ]chang(?:er|ing)|elevate your|effortless(?:ly)? \w+|cutting-edge|best-in-class|unleash (?:your|the)|it'?s not just [^.<>"\n]{1,60}, it'?s)\b/gi),
  },
  {
    id: 'prechecked-consent', severity: 'important', waivable: true, kinds: UI,
    what: 'A checkbox or switch for marketing, data sharing or a paid extra that starts ticked',
    message: 'Consent or a paid extra is ticked in advance; start it empty, or give the reason if it shows a choice the person already saved',
    find: (ctx) => tags(ctx, 'input|Checkbox|Switch').filter(({ index, tag }) => {
      if (!/\s(?:default)?checked(?=\s*\/?>|\s+[\w:@.-]|\s*=\s*(?:["'](?:checked|true|)["']|\{\s*true\s*\}))/i.test(tag)) return false;
      if (/^<input/.test(tag) && !/\stype\s*=\s*\{?\s*["']checkbox["']/.test(tag)) return false;
      if (/\sdisabled(?=[\s/>=])/.test(tag)) return false;
      const opened = ctx.text.lastIndexOf('<label', index);
      const from = opened > ctx.text.lastIndexOf('</label', index) ? opened : index;
      const after = index + tag.length;
      const next = ctx.text.slice(after, after + 400).search(/<(?:input|Checkbox|Switch|button)\b|<\/(?:li|fieldset|form|tr)>/);
      const near = ctx.text.slice(from, after + (next < 0 ? 400 : next));
      return /newsletter|marketing|promotion|special offers|offers and|offers by|offers from|partners|third part(?:y|ies)|share my|personali[sz]ed ads|insurance|protection plan|donat(?:e|ion)|bolet[i\u00ed]n|publicidad|promociones|ofertas|terceros|seguro de|donaci[o\u00f3]n/i.test(near);
    }).map(({ index }) => ({ index })),
  },
  {
    id: 'disabled-submit', severity: 'important', waivable: true, kinds: UI,
    what: 'A submit button disabled by validation state',
    message: 'Disabled submit hides why the form cannot be sent; keep it enabled and show errors on submit',
    find: (ctx) => tags(ctx, 'button')
      .filter(({ tag }) => /\stype\s*=\s*["']submit["']/.test(tag) && /\s:?disabled\s*=\s*["{]/.test(tag) && !/loading|submitting|pending|busy|saving|sending|isFetching/i.test(tag))
      .map(({ index }) => ({ index })),
  },
  {
    id: 'light-small-text', severity: 'important', waivable: true, kinds: STYLE,
    what: 'Weight 100 to 300 on text below 18px',
    message: 'Light weight at a small size is hard to read; use 400 or heavier below 18px',
    find(ctx) {
      const out = [];
      for (const m of ctx.text.matchAll(re(`${TW}font-(?:thin|extralight|light)${END}`))) {
        if (/(?<![\w-])text-(?:xs|sm|base)(?![\w-])/.test(lineText(ctx, m.index))) out.push({ index: m.index });
      }
      for (const m of ctx.text.matchAll(/\bfont-weight\s*:\s*[123]00\b/g)) {
        const size = block(ctx, m.index).body.match(/\bfont-size\s*:\s*([\d.]+)(px|rem)\b/);
        if (size && Number(size[1]) * (size[2] === 'px' ? 1 : 16) < 18) out.push({ index: m.index });
      }
      return out;
    },
  },
  {
    id: 'mixed-icon-sets', severity: 'important', waivable: true, kinds: UI, scope: 'file',
    what: 'Icons imported from two or more icon libraries in one file',
    message: 'Two icon libraries on one surface; use the project icon set only',
    find(ctx) {
      const seen = new Map();
      for (const m of ctx.text.matchAll(/\bfrom\s+["']([^"']+)["']|\bimport\s+["']([^"']+)["']/g)) {
        const spec = m[1] ?? m[2];
        for (const [pattern, name] of ICON_SETS) {
          const hit = spec.match(pattern);
          if (hit) { const family = name ?? `react-icons/${hit[1]}`; if (!seen.has(family)) seen.set(family, m.index); break; }
        }
      }
      return seen.size > 1 ? [{ index: [...seen.values()][1] }] : [];
    },
  },
  {
    id: 'assertive-live', severity: 'important', waivable: true, kinds: UI,
    what: 'aria-live="assertive"',
    message: 'Assertive live regions interrupt the screen reader; use polite unless this is an urgent error',
    find: matches(/\baria-live\s*=\s*\{?\s*["']assertive["']/g),
  },
  {
    id: 'off-system-colour', severity: 'important', waivable: true, kinds: STYLE, needsDesign: true,
    what: 'With --design: a colour literal that DESIGN.md does not declare',
    message: 'Colour is not declared in DESIGN.md; use a role token or add the colour to the system',
    find(ctx) {
      return colours(ctx.text, true).filter((c) => !ctx.project.design.colours.has(c.key)).map((c) => ({ index: c.index, message: `${c.literal} is not declared in DESIGN.md; use a role token or add it to the system` }));
    },
  },
  {
    id: 'off-system-font', severity: 'important', waivable: true, kinds: STYLE, needsDesign: true,
    what: 'With --design: a font family that DESIGN.md does not name',
    message: 'Font family is not named in DESIGN.md; use the system typeface or add it to the system',
    find(ctx) {
      return fonts(ctx.text).filter((f) => !namesFont(ctx.project.design.text, f.name)).map((f) => ({ index: f.index, message: `Font "${f.name}" is not named in DESIGN.md; use the system typeface or add it to the system` }));
    },
  },
  {
    id: 'ease-in', severity: 'polish', waivable: true, kinds: STYLE,
    what: 'ease-in (not ease-in-out) on UI motion',
    message: 'ease-in starts slowly and feels sluggish on UI; use an ease-out curve',
    find: matches(/(?<![\w-])(?:[\w-]+:)*ease-in(?![\w-])|\beaseIn\b(?!Out)/g),
  },
  {
    id: 'hover-scale', severity: 'polish', waivable: true, kinds: STYLE,
    what: 'Scale on hover (hover:scale-*, :hover { transform: scale() }, whileHover scale)',
    message: 'Hover scale is entertainment when it is on many controls; keep at most one kind of element that scales',
    find: matches(/(?<![\w-])(?:[\w-]+:)*[\w-]*hover:scale-(?!100(?![\d]))[\d[]|:hover[^{}]*\{[^}]*\bscale\(\s*(?!1(?:\.0+)?\s*\))|\bwhileHover\s*=\s*\{\{[^}]*\bscale\b/g),
  },
  {
    id: 'eyebrow-overuse', severity: 'polish', waivable: true, kinds: UI, scope: 'file',
    what: 'More than one small uppercase tracked label (eyebrow) in one file',
    message: 'More than one eyebrow label on a page; keep one at most and let headings carry the rest',
    find(ctx) {
      const hits = [];
      for (const m of ctx.text.matchAll(/(?<![\w-])uppercase(?![\w-])/g)) {
        if (/(?<![\w-])tracking-(?:wide|wider|widest|\[[\d.]+(?:em|px|rem)\])(?![\w-])/.test(lineText(ctx, m.index))) hits.push({ index: m.index });
      }
      for (const m of ctx.text.matchAll(/\btext-transform\s*:\s*uppercase\b/g)) {
        if (/letter-spacing\s*:/.test(block(ctx, m.index).body)) hits.push({ index: m.index });
      }
      return hits.sort((a, b) => a.index - b.index).slice(1);
    },
  },
  {
    id: 'generic-table-headers', severity: 'polish', waivable: true, kinds: UI, scope: 'file',
    what: 'A table with the stock Name, Status, Date and Actions columns',
    message: 'Stock Name, Status, Date, Actions columns; name columns after what this data is and what people decide from it',
    find(ctx) {
      const at = ['Name', 'Status', 'Date', 'Actions'].map((word) => ctx.text.search(re(`(?:>\\s*|["'\`])${word}(?:\\s*<|["'\`])`, '')));
      return at.every((i) => i >= 0) ? [{ index: Math.min(...at) }] : [];
    },
  },
  {
    id: 'glass-glow-cap', severity: 'polish', waivable: true, kinds: STYLE, scope: 'file',
    what: 'Glass blur or glow shadow on more than two elements in one file',
    message: 'Glass or glow on more than two elements; keep it for the one or two surfaces that float',
    find(ctx) {
      const hits = [...ctx.text.matchAll(re(`${TW}backdrop-blur(?:-[\\w[\\]]+)?${END}|(?<![\\w-])backdrop-filter\\s*:[^;{}]*blur|\\bbox-shadow\\s*:\\s*0(?:px)?\\s+0(?:px)?\\s+(?:[1-9]\\d+)px|${TW}(?:drop-)?shadow-\\[0_0_[1-9]\\d+px`))];
      return hits.slice(2).map((m) => ({ index: m.index }));
    },
  },
  {
    id: 'em-dash-copy', severity: 'polish', waivable: true, kinds: COPY,
    what: 'An em dash (U+2014) in UI copy',
    message: 'Em dash in copy; use a comma, a colon, parentheses or two sentences',
    find: matches(/\u2014/g),
  },
  {
    id: 'money-precision', severity: 'polish', waivable: true, kinds: COPY,
    what: 'A currency amount with four or more decimals ("$0.4200")',
    message: 'Money uses the currency\'s standard precision; keep extra decimals only for unit rates the product bills that way',
    find: matches(/(?:[$€£]\s?\d[\d,]*\.\d{4,}\b|\b\d[\d,]*\.\d{4,}\s?(?:USD|EUR|GBP)\b)/g),
  },
  {
    id: 'staccato-copy', severity: 'polish', waivable: true, kinds: UI,
    what: 'Slogan copy shaped "X. No Y." as a whole string or text node',
    message: '"X. No Y." slogan rhythm reads as generated; say the actual benefit in one sentence',
    find: matches(/(?:>|["'`])\s*[A-Z][a-z]+(?: [a-z]+){0,4}\.\s+No [a-z]+(?: [a-z]+){0,3}\.\s*(?=<|["'`])/g),
  },
  {
    id: 'debug-leftover', severity: 'polish', waivable: true, kinds: UI,
    what: 'console.log, console.debug or a debugger statement',
    message: 'Leftover debugging; remove it before shipping',
    find: matches(/\bconsole\.(?:log|debug)\s*\(|^[ \t]*debugger\s*;?[ \t]*$/gm),
  },
  {
    id: 'colour-literal', severity: 'polish', waivable: true, kinds: UI, skipWithDesign: true,
    what: 'Without --design: a hex, rgb, hsl or oklch literal in component code (jsx, tsx, vue, svelte, astro; style blocks excluded)',
    message: 'Colour literal in a component bypasses role tokens; use or add a token',
    find(ctx) {
      if (!ctx.component) return [];
      const styles = [...ctx.text.matchAll(/<style\b[\s\S]*?<\/style>/g)].map((m) => [m.index, m.index + m[0].length]);
      return colours(ctx.text, true).filter((c) => {
        if (styles.some(([a, b]) => c.index > a && c.index < b)) return false;
        const line = lineText(ctx, c.index);
        return !/<(?:path|svg|circle|rect|stop|g|line|polygon|ellipse)\b|\b(?:fill|stroke|stop-color)\s*=|theme-color|--[\w-]+\s*:/.test(line);
      }).map((c) => ({ index: c.index }));
    },
  },
  {
    id: 'text-justify', severity: 'polish', waivable: true, kinds: STYLE,
    what: 'Justified body text',
    message: 'Justified text makes uneven gaps on the web; start-align it',
    find: matches(re(`\\btext-align\\s*:\\s*["']?justify\\b|${TW}text-justify${END}`)),
  },
];

const RULE_BY_ID = new Map(RULES.map((r) => [r.id, r]));

function stripComments(raw, kind, ext) {
  const out = raw.split('');
  const comments = [];
  const html = kind === 'markup' || kind === 'md';
  const blockComments = kind !== 'md' || ext === '.mdx';
  const lineComments = kind === 'code' || kind === 'markup' || ext === '.scss';
  const blank = (from, to) => { for (let i = from; i < to; i++) if (out[i] !== '\n') out[i] = ' '; };
  let quote = null;
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    if (c === '\n') { quote = null; continue; }
    if (quote) {
      if (c === '\\') i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (kind !== 'md' && (c === '"' || c === '`' || (c === "'" && !/[\p{L}\p{N}]/u.test(raw[i - 1] ?? '')))) { quote = c; continue; }
    let end = -1;
    if (html && raw.startsWith('<!--', i)) { const close = raw.indexOf('-->', i + 4); if (close >= 0) end = close + 3; }
    else if (blockComments && raw.startsWith('/*', i)) { const close = raw.indexOf('*/', i + 2); if (close >= 0) end = close + 2; }
    else if (lineComments && raw.startsWith('//', i) && (i === 0 || /[\s;{}(),]/.test(raw[i - 1]))) {
      const close = raw.indexOf('\n', i);
      end = close < 0 ? raw.length : close;
    }
    if (end >= 0) { comments.push({ start: i, text: raw.slice(i, end) }); blank(i, end); i = end - 1; }
  }
  let text = out.join('');
  if (kind === 'md') {
    text = text.replace(/^(\s*)(```|~~~)[^\n]*\n[\s\S]*?^\s*\2[^\n]*$/gm, (m) => m.replace(/[^\n]/g, ' '));
    text = text.replace(/`[^`\n]+`/g, (m) => ' '.repeat(m.length));
  }
  return { text, comments };
}

function lineIndex(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i++) if (text[i] === '\n') starts.push(i + 1);
  return (index) => {
    let lo = 0;
    let hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= index) lo = mid; else hi = mid - 1;
    }
    return lo + 1;
  };
}

function directives(comments, lineOf) {
  const out = [];
  for (const c of comments) {
    for (const m of c.text.matchAll(/design-atlas-ignore\s+([a-z0-9-]+(?:\s*,\s*[a-z0-9-]+)*)\s*(?::\s*([\s\S]*))?/g)) {
      const reason = (m[2] ?? '').replace(/\s*(?:\*\/\s*\}?|-->)\s*$/, '').replace(/\s+/g, ' ').trim();
      for (const rule of m[1].split(/\s*,\s*/)) out.push({ line: lineOf(c.start + m.index), rule, reason });
    }
  }
  return out;
}

function isMinified(name, raw) {
  if (/\.min\.[a-z]+$/i.test(name)) return true;
  const lines = raw.split('\n');
  return raw.length > 5000 && lines.length <= 5 && lines.some((l) => l.length > 2000);
}

function walk(path, files, explicit) {
  const stat = explicit ? statSync(path) : lstatSync(path);
  if (stat.isSymbolicLink()) return;
  if (stat.isDirectory()) {
    const name = basename(path);
    if (!explicit && (SKIP_DIRS.has(name) || (name === 'cache' && basename(join(path, '..')) === '.vitepress'))) return;
    for (const entry of readdirSync(path).sort()) walk(join(path, entry), files, false);
    return;
  }
  const kind = KINDS[extname(path).toLowerCase()];
  if (kind && (explicit || !/\.min\.[a-z]+$/i.test(path))) files.push({ file: path.split('\\').join('/'), kind, ext: extname(path).toLowerCase() });
}

function parseArgs(argv) {
  const opts = { paths: [], help: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') opts.help = true;
    else if (['--baseline', '--write-baseline', '--design'].includes(arg)) {
      const value = argv[++i];
      if (!value || value.startsWith('--')) throw new Error(`${arg} needs a file path`);
      opts[arg.slice(2).replace(/-(\w)/g, (_, c) => c.toUpperCase())] = value;
    } else if (arg.startsWith('--')) throw new Error(`unknown option ${arg}`);
    else opts.paths.push(arg);
  }
  return opts;
}

function help() {
  return {
    usage: USAGE,
    scans: Object.keys(KINDS),
    skips: [...SKIP_DIRS, '.vitepress/cache', '*.min.*'],
    output: '{ candidates: [{file,line,rule,severity,message}], ignored: [{file,line,rule,reason}], refused_ignores: [{file,line,rule,reason,why}], summary: {files, candidates, by_rule}, baseline?: {increased, decreased} }',
    ignore: `Put "design-atlas-ignore <rule-id>: <reason>" in a comment on the line or the line above. The reason needs at least ${MIN_REASON} characters. Rules with waivable false cannot be ignored.`,
    baseline: '--write-baseline FILE saves per-file per-rule counts and exits 0. --baseline FILE exits 1 only when a count goes up.',
    design: '--design DESIGN.md flags colour literals and first font families not declared in that file (off-system-colour, off-system-font). Hex case, 3 and 6 digit forms, rgb(), hsl() and oklch() are compared as sRGB hex; alpha is ignored. These are candidates, not proof.',
    exit_codes: { 0: 'no candidates (or no baseline increase)', 1: 'candidates found, or a baseline count went up', 2: 'usage or read error' },
    note: 'Every hit is a candidate. Confirm it in the code and on the rendered screen before fixing.',
    rules: RULES.map(({ id, severity, waivable, what }) => ({ id, severity, waivable, what })),
  };
}

function loadDesign(path) {
  const text = readFileSync(path, 'utf8');
  return { colours: new Set(colours(text, false).map((c) => c.key)), text: text.toLowerCase() };
}

function main() {
  let opts;
  const fail = (error) => { console.log(JSON.stringify({ error, usage: USAGE }, null, 2)); process.exitCode = 2; };
  try { opts = parseArgs(process.argv.slice(2)); } catch (error) { return fail(error.message); }
  if (opts.help) { console.log(JSON.stringify(help(), null, 2)); return; }
  if (!opts.paths.length) return fail('give at least one file or folder');

  const files = [];
  const sources = [];
  const project = { reducedMotion: false, design: null };
  try {
    if (opts.design) project.design = loadDesign(opts.design);
    for (const path of opts.paths) walk(path, files, true);
    for (const f of files) {
      const raw = readFileSync(f.file, 'utf8');
      if (isMinified(f.file, raw)) continue;
      const { text, comments } = stripComments(raw, f.kind, f.ext);
      if (/prefers-reduced-motion|(?<![\w-])motion-(?:safe|reduce):|useReducedMotion|reducedMotion/.test(text)) project.reducedMotion = true;
      sources.push({ ...f, text, comments });
    }
  } catch (error) {
    return fail(error.message);
  }

  if (!sources.length) return fail(`no files to scan in ${opts.paths.join(', ')}`);

  const candidates = [];
  const ignored = [];
  const refused = [];
  for (const src of sources) {
    const lineOf = lineIndex(src.text);
    const ctx = { ...src, lines: src.text.split('\n'), lineOf, project, component: ['.jsx', '.tsx', '.vue', '.svelte', '.astro'].includes(src.ext) };
    const marks = directives(src.comments, lineOf);
    for (const d of marks) if (!RULE_BY_ID.has(d.rule)) refused.push({ file: src.file, line: d.line, rule: d.rule, reason: d.reason, why: 'unknown rule id' });
    for (const rule of RULES) {
      if (!rule.kinds.includes(src.kind)) continue;
      if (rule.needsDesign && !project.design) continue;
      if (rule.skipWithDesign && project.design) continue;
      const seen = new Set();
      for (const hit of rule.find(ctx)) {
        const line = hit.line ?? lineOf(hit.index);
        const message = hit.message ?? rule.message;
        const key = `${line}\u0000${message}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const mark = marks.find((d) => d.rule === rule.id && (d.line === line || d.line === line - 1));
        if (mark) {
          if (!rule.waivable) { refused.push({ file: src.file, line, rule: rule.id, reason: mark.reason, why: 'rule is not waivable (accessibility or honesty)' }); }
          else if (mark.reason.length < MIN_REASON) { refused.push({ file: src.file, line, rule: rule.id, reason: mark.reason, why: `reason shorter than ${MIN_REASON} characters` }); }
          else { ignored.push({ file: src.file, line, rule: rule.id, reason: mark.reason }); continue; }
        }
        candidates.push({ file: src.file, line, rule: rule.id, severity: rule.severity, message });
      }
    }
  }
  candidates.sort((a, b) => (a.file < b.file ? -1 : a.file > b.file ? 1 : a.line - b.line || (a.rule < b.rule ? -1 : 1)));

  const counts = {};
  const byRule = {};
  for (const c of candidates) {
    counts[c.file] ??= {};
    counts[c.file][c.rule] = (counts[c.file][c.rule] ?? 0) + 1;
    byRule[c.rule] = (byRule[c.rule] ?? 0) + 1;
  }
  const result = { candidates, ignored, refused_ignores: refused, summary: { files: sources.length, candidates: candidates.length, by_rule: byRule } };

  let exit = candidates.length ? 1 : 0;
  try {
    if (opts.baseline) {
      const before = JSON.parse(readFileSync(opts.baseline, 'utf8')).counts ?? {};
      const increased = [];
      const decreased = [];
      for (const file of new Set([...Object.keys(before), ...Object.keys(counts)])) {
        for (const rule of new Set([...Object.keys(before[file] ?? {}), ...Object.keys(counts[file] ?? {})])) {
          const was = before[file]?.[rule] ?? 0;
          const now = counts[file]?.[rule] ?? 0;
          if (now > was) increased.push({ file, rule, before: was, after: now });
          else if (now < was) decreased.push({ file, rule, before: was, after: now });
        }
      }
      result.baseline = { increased, decreased };
      exit = increased.length ? 1 : 0;
    }
    if (opts.writeBaseline) {
      writeFileSync(opts.writeBaseline, JSON.stringify({ tool: 'design-atlas check-ui', counts }, null, 2) + '\n');
      result.baseline_written = opts.writeBaseline;
      exit = 0;
    }
  } catch (error) {
    return fail(error.message);
  }
  console.log(JSON.stringify(result, null, 2));
  process.exitCode = exit;
}

main();
