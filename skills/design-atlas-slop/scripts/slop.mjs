#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const CATALOGUE = JSON.parse(readFileSync(join(HERE, '..', 'references', 'signals.json'), 'utf8'));
const LISTS = CATALOGUE.lists;

const HELP = `Usage: node scripts/slop.mjs <url> [options]

Layer one of design-atlas-slop. Opens the page with a local headless browser
(through scripts/shot.mjs), takes a desktop and a phone screenshot, records
design facts from the rendered page and scores the signals in
references/signals.json. Nothing is sent to any service.

Options:
  --local            allow localhost, 127.0.0.1 and file:// (your own preview)
  --wait MS          settle time after load, passed to shot.mjs (default 2500)
  --out DIR          keep the screenshots in DIR
  --md               print a Markdown report instead of JSON
  --from FILE        score a saved shot.mjs --facts JSON instead of opening a page
  --peers DIR        saved shot.mjs --facts JSON files of at least three pages
                     in the same category; a signal that fires on half of them
                     or more is that category's convention, is marked
                     convention: true and counts half
  --chosen ID,ID     signals for a look the owner asked for, in their own words;
                     each one is still listed, marked chosen: true, and adds
                     no points
  --compare FILE     compare with an earlier slop.mjs JSON of the same page and
                     add a delta: score change, signals fixed, new and remaining
  --help             show this text

Output JSON: url, score (0 to 100, higher is more generic), band, points,
signals [{id, category, severity, title, evidence, fix}], categories,
screenshots [{name, file}], summary, and incomplete {viewports, note} when a
viewport has missing or cut-short facts. With --chosen also chosen {signals,
score_if_counted}. notices [{id, title, evidence, fix}] lists looks that good and
generic pages share: they add no points, so ask the owner if they chose them. With --compare also delta
{before, after, change, fixed, added, remaining}.

Exit codes: 0 scored, 2 bad arguments, 3 to 4 capture failed or has no usable facts.`;

function die(code, message) {
  process.stderr.write(`slop: ${message}\n`);
  process.exit(code);
}

function parseArgs(argv) {
  const opts = { url: null, local: false, wait: '2500', out: null, md: false, from: null, compare: null, peers: null, chosen: null, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help') opts.help = true;
    else if (arg === '--local') opts.local = true;
    else if (arg === '--md') opts.md = true;
    else if (arg === '--wait' || arg === '--out' || arg === '--from' || arg === '--compare' || arg === '--peers' || arg === '--chosen') {
      const value = argv[i + 1];
      if (value === undefined) die(2, `${arg} needs a value.`);
      opts[arg.slice(2)] = value;
      i += 1;
    } else if (arg.startsWith('--')) die(2, `unknown option ${arg}. Run --help.`);
    else if (opts.url) die(2, 'only one URL per run.');
    else opts.url = arg;
  }
  if (!opts.help && !opts.url && !opts.from) die(2, 'a URL is required. Run --help.');
  return opts;
}

function capture(opts) {
  if (opts.from) {
    try { return JSON.parse(readFileSync(opts.from, 'utf8')); } catch (error) { die(2, `cannot read ${opts.from}: ${error.message}`); }
  }
  const args = [join(HERE, 'shot.mjs'), opts.url, '--both', '--full', '--facts', '--wait', opts.wait];
  if (opts.local) args.push('--local');
  if (opts.out) args.push('--out', opts.out);
  const res = spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 240000 });
  if (res.status !== 0) die(res.status || 4, (res.stderr || 'capture failed').trim());
  return JSON.parse(res.stdout);
}

function oklabToRgb(L, a, b) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const k = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * k, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * k, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * k];
  return lin.map((v) => {
    const c = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.max(v, 0) ** (1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, c)) * 255);
  });
}

function rgb(value) {
  const text = String(value || '');
  const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(text);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  const lab = /oklab\(\s*([\d.]+)(%?)\s+(-?[\d.]+)\s+(-?[\d.]+)/.exec(text);
  if (lab) return oklabToRgb(Number(lab[1]) / (lab[2] ? 100 : 1), Number(lab[3]), Number(lab[4]));
  const lch = /oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+(-?[\d.]+)/.exec(text);
  if (lch) {
    const h = (Number(lch[4]) * Math.PI) / 180;
    return oklabToRgb(Number(lch[1]) / (lch[2] ? 100 : 1), Number(lch[3]) * Math.cos(h), Number(lch[3]) * Math.sin(h));
  }
  const h = /^#?([0-9a-f]{6})$/i.exec(text);
  if (h) return [0, 2, 4].map((i) => parseInt(h[1].slice(i, i + 2), 16));
  return null;
}

function hsl([r, g, b]) {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = max === R ? ((G - B) / d) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  h *= 60;
  if (h < 0) h += 360;
  return { h, s, l };
}

function chroma(channels) {
  const [r, g, b] = channels.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return Math.hypot(1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s);
}

const hueGap = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));
const nearBlack = (f) => {
  const page = rgb(f.page_background);
  return Boolean(page) && hsl(page).l <= 0.12;
};
const near = (a, b) => a && b && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 18;
const coloursIn = (text) => (String(text).match(/(?:rgba?|oklch|oklab)\([^)]+\)|#[0-9a-f]{6}\b/gi) || []).map(rgb).filter(Boolean);
const lower = (list) => list.map((s) => String(s).toLowerCase());

function count(texts, words) {
  const hits = [];
  for (const text of texts) {
    const t = text.toLowerCase();
    for (const w of words) if (t.includes(w)) hits.push({ word: w, text });
  }
  return hits;
}

const DETECTORS = {
  'default-font': (f) => {
    const body = f.fonts?.[0];
    const head = (f.heading_fonts?.[0] || body?.family || '').toLowerCase();
    if (!body || body.share < 0.6) return null;
    const fam = body.family.toLowerCase();
    if (!LISTS.default_fonts.includes(fam) || !LISTS.default_fonts.includes(head)) return null;
    return `${body.family} is the first font declared for ${Math.round(body.share * 100)}% of the text, and for the headings it is ${f.heading_fonts?.[0] || body.family}`;
  },
  'gradient-text': (f) => (f.gradient_text?.length ? `${f.gradient_text.length} element(s) with gradient text, e.g. ${f.gradient_text[0].selector}` : null),
  'editorial-default-pairing': (f) => {
    const fams = (f.fonts || []).map((x) => ({ fam: x.family.toLowerCase(), share: x.share }));
    const display = (f.heading_fonts || []).map((x) => x.toLowerCase()).find((x) => LISTS.display_defaults.includes(x));
    const body = fams.find((x) => x.share >= 0.4 && (LISTS.body_defaults.includes(x.fam) || LISTS.default_fonts.includes(x.fam)));
    const mono = fams.find((x) => LISTS.mono_defaults.includes(x.fam) && x.share >= 0.03 && x.share <= 0.3);
    if (!display || !body) return null;
    return display + ' headings over ' + body.fam + (mono ? ' with ' + mono.fam + ' labels' : '');
  },
  'violet-blue-gradient': (f) => {
    for (const g of [...(f.gradients || []), ...(f.gradient_text || [])]) {
      const hues = coloursIn(g.value).map(hsl).filter((c) => c.s > 0.35 && c.l > 0.2 && c.l < 0.85).map((c) => c.h);
      const violet = hues.some((h) => h >= 255 && h <= 300);
      const blueOrPink = hues.some((h) => (h >= 190 && h < 255) || (h > 300 && h <= 340));
      if (violet && blueOrPink && (g.area ?? 0) > 20000) return `${g.value.slice(0, 90)} on ${g.selector}`;
    }
    return null;
  },
  'stock-accent': (f) => {
    const stock = LISTS.stock_accents.map(rgb);
    const used = [...(f.background_colours || []).map((b) => b.colour), ...(f.text_colours || [])].map(rgb);
    const hit = used.find((c) => stock.some((s) => near(c, s)));
    return hit ? `rgb(${hit.join(', ')}) matches a framework default accent` : null;
  },
  'mixed-greys': (f) => {
    const cols = [...(f.background_colours || []).map((b) => b.colour), ...(f.text_colours || [])].map(rgb).filter(Boolean)
      .filter((c) => chroma(c) >= 0.006 && chroma(c) <= 0.035).map(hsl).filter((c) => c.l > 0.08 && c.l < 0.95);
    const warm = cols.some((c) => c.h >= 20 && c.h <= 70);
    const cool = cols.some((c) => c.h >= 190 && c.h <= 250);
    return warm && cool ? 'warm and cool tinted greys used side by side' : null;
  },
  'eyebrow-everywhere': (f) => (f.eyebrows >= 6 ? `${f.eyebrows} small uppercase labels sit above headings` : null),
  'neon-on-dark': (f) => {
    if (!nearBlack(f)) return null;
    const neon = (f.text_colours || []).map(rgb).filter(Boolean).map(hsl).filter((c) => c.s > 0.6 && c.l > 0.45 && ((c.h >= 170 && c.h <= 200) || (c.h >= 70 && c.h <= 100)));
    return neon.length ? 'near-black page with cyan or lime text accents' : null;
  },
  'dark-acid-accent': (f, seen) => {
    if (seen?.has('neon-on-dark')) return null;
    if (!nearBlack(f)) return null;
    const all = [...(f.background_colours || []).map((b) => b.colour), ...(f.text_colours || [])].map(rgb).filter(Boolean).map(hsl);
    const chromatic = all.filter((c) => c.s > 0.45 && c.l > 0.3 && c.l < 0.75);
    const acid = chromatic.filter((c) => c.s > 0.7 && ((c.h >= 70 && c.h <= 105) || (c.h >= 5 && c.h <= 40)));
    if (!acid.length) return null;
    return chromatic.every((c) => hueGap(c.h, acid[0].h) <= 25) ? 'near-black page with a single acid green, orange or vermilion accent' : null;
  },
  'warm-editorial-palette': (f) => {
    const cols = [...(f.background_colours || []).map((b) => b.colour), ...(f.text_colours || [])].map(rgb).filter(Boolean).map(hsl);
    const cream = cols.some((c) => c.h >= 25 && c.h <= 55 && c.s >= 0.15 && c.s <= 0.7 && c.l >= 0.8 && c.l <= 0.96);
    const rust = cols.some((c) => c.h >= 8 && c.h <= 28 && c.s >= 0.45 && c.l >= 0.3 && c.l <= 0.55);
    return cream && rust ? 'cream surfaces with a terracotta or rust accent' : null;
  },
  'centred-hero-two-ctas': (f) => (f.hero?.centred && f.hero.cta_count >= 2 ? `centred h1 "${f.hero.h1.slice(0, 60)}" with ${f.hero.cta_count} buttons: ${f.hero.ctas.join(' / ')}` : null),
  'pill-above-h1': (f) => (f.hero?.pill_above ? `pill "${f.hero.pill_above}" above the h1` : null),
  'equal-icon-cards': (f) => (f.card_rows?.length ? `${f.card_rows.length} row(s) of equal icon cards, e.g. ${f.card_rows[0].titles.slice(0, 3).join(' / ')}` : null),
  'stock-sections': (f) => {
    const heads = (f.headings || []).map((h) => h.toLowerCase());
    const buttons = lower(f.buttons || []);
    const parts = [];
    if (heads.some((h) => /\b(in|en) (three|four|five|3|4|5|tres|cuatro|cinco) (simple |easy |sencillos |simples )?(steps|pasos)\b|how it works|cómo funciona/.test(h))) parts.push('numbered steps');
    const tiers = buttons.filter((b) => /^(choose|select|pick|get|elige|escoge)\b/.test(b));
    if (tiers.length >= 3) parts.push(tiers.length + ' price tiers');
    if (/ready to|¿listo|listo para/.test(heads.join(' '))) parts.push('a "ready to" closing banner');
    return parts.length >= 2 ? parts.join(', ') : null;
  },
  'rounded-everything': (f) => {
    const r = f.radii || {};
    const round = (r['12-19'] || 0) + (r['20+'] || 0) + (r.pill || 0);
    return f.boxes >= 8 && round / f.boxes > 0.6 ? `${round} of ${f.boxes} boxes have 12px or more radius` : null;
  },
  'shadow-everywhere': (f) => (f.boxes >= 8 && f.shadowed_boxes / f.boxes > 0.5 ? `${f.shadowed_boxes} of ${f.boxes} boxes have a shadow` : null),
  'square-and-flat': (f) => {
    const square = (f.radii?.['0'] || 0) + (f.radii?.['1-5'] || 0);
    const raised = f.raised_boxes ?? f.shadowed_boxes ?? 0;
    return f.boxes >= 8 && square / f.boxes >= 0.7 && raised / f.boxes <= 0.05 ? `${square} of ${f.boxes} boxes have square corners and ${raised} have a shadow` : null;
  },
  'glass-everywhere': (f) => (f.backdrop_blur >= 6 ? `${f.backdrop_blur} elements use backdrop-filter` : null),
  'em-dash-density': (f) => {
    if (!f.visible_chars) return null;
    const per = (f.em_dashes / f.visible_chars) * 1000;
    return f.em_dashes >= 3 && per >= 0.5 ? `${f.em_dashes} em dashes in ${f.visible_chars} characters (${per.toFixed(1)} per 1000)` : null;
  },
  'title-case-headings': (f) => {
    const small = new Set(['a', 'an', 'the', 'and', 'or', 'but', 'of', 'to', 'in', 'on', 'for', 'with', 'at', 'by', 'from', 'as', 'is', 'vs']);
    const tc = (f.headings || []).filter((h) => {
      const words = h.replace(/[^\p{L}\s'-]/gu, ' ').split(/\s+/).filter((w) => w.length > 1);
      const content = words.filter((w, i) => i > 0 && !small.has(w.toLowerCase()));
      return content.length >= 3 && content.every((w) => /^\p{Lu}/u.test(w)) && !words.every((w) => w === w.toUpperCase());
    });
    return tc.length >= 3 ? tc.length + ' headings in Title Case, e.g. "' + tc[0].slice(0, 60) + '"' : null;
  },
  buzzwords: (f) => {
    const hits = count([...(f.headings || []), ...(f.paragraphs || []), ...(f.buttons || [])], LISTS.buzzwords);
    const formula = [...(f.headings || [])].find((h) => /\bwhere\b.{2,40}\bmeets\b|\bdonde\b.{2,40}\bse encuentra/i.test(h));
    if (formula) hits.push({ word: '"where X meets Y"', text: formula });
    const words = [...new Set(hits.map((h) => h.word))];
    return words.length >= 2 ? `${words.length} generator words: ${words.slice(0, 6).join(', ')}` : null;
  },
  'generic-cta': (f) => {
    const buttons = lower(f.buttons || []).map((b) => b.replace(/[→›»>]+/g, '').trim());
    const hits = buttons.filter((b) => LISTS.generic_ctas.includes(b));
    return hits.length >= 2 ? `${hits.length} empty calls to action: ${[...new Set(hits)].join(', ')}` : null;
  },
  staccato: (f) => {
    const re = /^(?:[\p{L}'’-]+(?:\s[\p{L}'’-]+)?[.!]\s+){2,}[\p{L}'’-]+(?:\s[\p{L}'’-]+)?[.!]$/u;
    const hits = [...(f.headings || []), ...(f.paragraphs || [])].filter((t) => re.test(t.trim()));
    return hits.length ? `"${hits[0]}"` : null;
  },
  'not-x-but-y': (f) => {
    const re = /\b(not (just|only|merely)\b.{1,60}\bbut\b|it'?s not\b.{1,40}[.,]\s*it'?s\b|no es\b.{1,40}\.\s*es\b|no solo\b.{1,60}\bsino\b)/i;
    const hit = [...(f.headings || []), ...(f.paragraphs || [])].find((t) => re.test(t));
    return hit ? `"${hit.slice(0, 100)}"` : null;
  },
  'round-stats': (f) => {
    const re = /(\b\d{1,3}(?:[,.]0{3})+\+|\b\d+0{2,}\+|\b\d+[kKmM]\+|\b99[.,]9+%|\b10x\b)/;
    const hits = [...(f.headings || []), ...(f.paragraphs || [])].filter((t) => re.test(t));
    return hits.length >= 3 ? `${hits.length} round figures, e.g. "${hits[0].slice(0, 60)}"` : null;
  },
  leftovers: (f) => {
    const found = [...(f.leftovers || [])];
    const text = lower([...(f.headings || []), ...(f.paragraphs || [])]).join(' ');
    for (const w of LISTS.leftovers) if (text.includes(w)) found.push(w);
    return found.length ? `found: ${[...new Set(found.map((s) => s.toLowerCase()))].join(', ')}` : null;
  },
  'emoji-icons': (f) => (f.emoji_icons?.length >= 3 ? `${f.emoji_icons.length} emoji used as icons: ${f.emoji_icons.slice(0, 6).map((e) => e.text).join(' ')}` : null),
  'stock-icon-set': (f, found) => (f.icon_sets?.includes('lucide') && found.has('equal-icon-cards') ? 'Lucide icons on templated feature cards' : null),
  'default-metadata': (f) => {
    if (!f.meta) return null;
    const found = [];
    const title = String(f.title || '').trim().toLowerCase();
    if (!title) found.push('no title');
    else if (LISTS.default_titles.includes(title)) found.push(`title "${f.title}"`);
    const desc = String(f.meta?.description || '').toLowerCase();
    if (desc && LISTS.default_descriptions.some((d) => desc.includes(d))) found.push(`description "${f.meta.description.slice(0, 60)}"`);
    const icon = String(f.meta?.favicon || '').toLowerCase();
    if (icon && LISTS.default_favicons.some((d) => icon.includes(d))) found.push(`favicon ${f.meta.favicon}`);
    return found.length ? found.join(', ') : null;
  },
  'missing-social-card': (f) => (f.meta && !f.meta.og_image ? 'no og:image or twitter:image' : null),
  'dead-links': (f) => (f.dead_links >= 3 ? `${f.dead_links} visible links go to "#" or nowhere, e.g. ${f.dead_link_samples.slice(0, 3).join(' / ')}` : null),
  'fake-proof': (f) => {
    const placeholder = /client name|customer name|your name|john doe|jane doe|lorem|^\p{Lu}\p{Ll}+ \p{Lu}\.$|^(ceo|cto|founder|co-founder|manager|marketing manager|designer|developer|happy customer|verified (buyer|customer|client))(,| at| @)?\s*(company|startup|acme|techcorp|inc\.?)?$|^★+$/iu;
    const anon = (f.testimonials || []).filter((t) => placeholder.test((t.attribution || '').trim()));
    const parts = [];
    if (anon.length >= 2) parts.push(`${anon.length} testimonials signed with a placeholder, e.g. "${anon[0].attribution}"`);
    if (f.five_star_marks >= 3) parts.push(`${f.five_star_marks} five-star marks`);
    return parts.length ? parts.join('; ') : null;
  },
  'scroll-reveal-everywhere': (f) => {
    const marked = Math.max(f.scroll_reveals || 0, f.hidden_below_fold || 0);
    if (marked >= 8) return `${marked} elements wait to fade or slide in on scroll`;
    return f.settled_reveals >= 20 ? `${f.settled_reveals} elements were faded and slid in by script` : null;
  },
  'placeholder-images': (f) => {
    const hits = Object.entries(f.image_hosts || {}).filter(([h]) => LISTS.placeholder_image_hosts.some((p) => h === p || h.endsWith(`.${p}`)));
    return hits.length ? hits.map(([h, n]) => `${n} from ${h}`).join(', ') : null;
  },
  'stock-photos': (f) => {
    const n = Object.entries(f.image_hosts || {}).filter(([h]) => LISTS.stock_image_hosts.includes(h)).reduce((a, [, c]) => a + c, 0);
    return n >= 2 ? `${n} images from free stock libraries` : null;
  },
  'generated-imagery': (f) => (f.generated_images >= 1 ? `${f.generated_images} image(s) named or described as AI generated` : null),
  'transition-all': (f) => (f.transition_all >= 5 ? `${f.transition_all} elements transition all properties` : null),
  'infinite-motion': (f) => (f.infinite_animations >= 3 ? `${f.infinite_animations} endless animations` : null),
};

function band(score) {
  return CATALOGUE.scale.bands.find((b) => score >= b.min && score <= b.max) ?? CATALOGUE.scale.bands.at(-1);
}

const scoreOf = (points) => Math.round(100 * (1 - Math.exp(-points / 16)));

export function scoreShots(shots, peerShots = [], chosenIds = []) {
  const peerHits = new Map();
  for (const peer of peerShots) for (const sig of scoreShots(peer).signals) peerHits.set(sig.id, (peerHits.get(sig.id) || 0) + 1);
  const convention = new Set(peerShots.length >= 3 ? [...peerHits].filter(([, n]) => n * 2 >= peerShots.length).map(([id]) => id) : []);
  const found = new Map();
  for (const shot of shots.screenshots ?? []) {
    const facts = shot.facts;
    if (!facts || facts.error) continue;
    const seen = new Set(found.keys());
    for (const signal of CATALOGUE.signals) {
      if (found.has(signal.id)) continue;
      const evidence = DETECTORS[signal.id]?.(facts, seen);
      if (evidence) {
        found.set(signal.id, { ...signal, viewport: shot.name, evidence });
        seen.add(signal.id);
      }
    }
  }
  if (found.has('neon-on-dark')) found.delete('dark-acid-accent');
  const notices = [...found.values()].filter((s) => s.scored === false && !chosenIds.includes(s.id));
  const signals = [...found.values()].filter((s) => s.scored !== false || chosenIds.includes(s.id)).map((s) => ({ ...s, ...(convention.has(s.id) ? { convention: true } : {}), ...(chosenIds.includes(s.id) ? { chosen: true } : {}) })).sort((a, b) => b.severity - a.severity);
  const sum = (list) => list.reduce((n, s) => n + (s.convention ? s.severity / 2 : s.severity), 0);
  const counted = signals.filter((s) => !s.chosen);
  const points = sum(counted);
  const total = CATALOGUE.signals.filter((s) => s.scored !== false).length;
  const score = scoreOf(points);
  const categories = {};
  for (const s of counted) categories[s.category] = (categories[s.category] || 0) + s.severity;
  const b = band(score);
  const own = counted.filter((s) => !s.convention);
  const spread = new Set(own.map((s) => s.category)).size;
  const confidence = own.length >= 6 && spread >= 3 ? 'high' : own.length >= 3 && spread >= 2 ? 'medium' : 'low';
  return {
    url: shots.url ?? null,
    layer: 'deterministic',
    catalogue_version: CATALOGUE.version,
    score,
    band: b.name,
    band_meaning: b.meaning,
    points,
    confidence,
    confidence_meaning: confidence === 'low' ? !signals.length ? 'no mechanical tells; the scan cannot see everything, so confirm on screen' : 'few tells of its own, or all in one category: could be chance or a deliberate choice; confirm on screen before calling the page generic' : confidence === 'medium' ? 'a few tells across categories: likely a pattern, still confirm each on screen' : 'many tells across several categories: a clear cluster',
    signals: signals.map(({ id, category, severity, title, evidence, fix, viewport, convention: conv, chosen }) => ({ id, category, severity, title, evidence, fix, viewport, ...(conv ? { convention: true } : {}), ...(chosen ? { chosen: true } : {}) })),
    ...(chosenIds.length ? { chosen: { signals: chosenIds, score_if_counted: scoreOf(sum(signals.filter((s) => s.scored !== false))) } } : {}),
    ...(notices.length ? { notices: notices.map(({ id, title, evidence, fix, viewport }) => ({ id, title, evidence, fix, viewport })) } : {}),
    ...(peerShots.length ? { peers: { count: peerShots.length, convention: [...convention] } } : {}),
    categories,
    screenshots: (shots.screenshots ?? []).map((s) => ({ name: s.name, file: s.file, width: s.width })),
    summary: `${score}/100 (${b.name}) from ${counted.length} of ${total} signals${signals.length > counted.length ? `, ${signals.length - counted.length} more chosen by the owner` : ''}. Mechanical layer only: run the jury for judgement.`,
  };
}

function markdown(r) {
  const lines = [`# Slop scan: ${r.url ?? 'saved capture'}`, '', `**${r.score}/100, ${r.band}.** ${r.band_meaning}`, '', `Mechanical layer, catalogue ${r.catalogue_version}. Higher means more generic.`, '', ...(r.confidence ? [`Confidence: ${r.confidence}, ${r.confidence_meaning}.`, ''] : [])];
  if (!r.signals.length) lines.push('No mechanical signals found. The jury decides the rest.');
  else {
    lines.push('| Severity | Signal | Evidence | Fix |', '|---|---|---|---|');
    for (const s of r.signals) lines.push(`| ${s.severity}${s.chosen ? ' (chosen, not counted)' : s.convention ? ' (convention, half)' : ''} | ${s.title} | ${s.evidence.replace(/\|/g, '/')} | ${s.fix} |`);
  }
  for (const n of r.notices ?? []) lines.push('', `Not scored, ask the owner: ${n.title}. ${n.evidence}. ${n.fix}`);
  if (r.delta) lines.push('', `Before ${r.delta.before}, after ${r.delta.after} (${r.delta.change >= 0 ? '+' : ''}${r.delta.change}). Fixed: ${r.delta.fixed.join(', ') || 'none'}. New: ${r.delta.added.join(', ') || 'none'}.`);
  lines.push('', 'Screenshots:', ...r.screenshots.map((s) => `- ${s.name}: ${s.file}`));
  return `${lines.join('\n')}\n`;
}

if (process.argv[1] && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1])) {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    process.stdout.write(`${HELP}\n`);
    process.exit(0);
  }
  const chosen = (opts.chosen ?? '').split(',').map((id) => id.trim()).filter(Boolean);
  for (const id of chosen) if (!CATALOGUE.signals.some((s) => s.id === id)) die(2, `unknown signal ${id} in --chosen. Use the ids in references/signals.json.`);
  let peers = [];
  if (opts.peers) {
    let files;
    try { files = readdirSync(opts.peers).filter((f) => f.endsWith('.json')); } catch (error) { die(2, `cannot read ${opts.peers}: ${error.message}`); }
    peers = files.map((f) => { try { return JSON.parse(readFileSync(join(opts.peers, f), 'utf8')); } catch { return null; } }).filter((p) => p?.screenshots?.some((s) => s.facts && !s.facts.error) && !p.screenshots.some((s) => s.blocked));
    if (peers.length < 3) die(2, `--peers needs at least three readable shot.mjs --facts captures; found ${peers.length}.`);
  }
  const shots = capture(opts);
  const blocked = (shots.screenshots ?? []).filter((s) => s.blocked);
  shots.screenshots = (shots.screenshots ?? []).filter((s) => !s.blocked);
  if (blocked.length && !shots.screenshots.length) die(4, `this is a block or error page, not the site: ${blocked[0].blocked}. Nothing was scored.`);
  const usable = shots.screenshots.filter((s) => s.facts && !s.facts.error);
  if (!usable.length) die(4, `no viewport has usable facts: ${shots.screenshots?.map((s) => s.facts?.error).filter(Boolean).join('; ') || 'capture with shot.mjs --facts'}.`);
  const result = scoreShots(shots, peers, chosen);
  const partial = [...blocked, ...shots.screenshots.filter((s) => !s.facts || s.facts.error || s.facts.truncated)].map((s) => s.name);
  if (partial.length) result.incomplete = { viewports: partial, note: 'facts are missing or cut short here, so signals can be missed and the score can read low' };
  if (opts.compare) {
    let before;
    try { before = JSON.parse(readFileSync(opts.compare, 'utf8')); } catch (error) { die(2, `cannot read ${opts.compare}: ${error.message}`); }
    const was = new Set((before.signals ?? []).map((s) => s.id));
    const now = new Set(result.signals.map((s) => s.id));
    result.delta = {
      before: before.score,
      after: result.score,
      change: result.score - (before.score ?? 0),
      fixed: [...was].filter((id) => !now.has(id)),
      added: [...now].filter((id) => !was.has(id)),
      remaining: [...now].filter((id) => was.has(id)),
    };
  }
  process.stdout.write(opts.md ? markdown(result) : `${JSON.stringify(result, null, 2)}\n`);
}
