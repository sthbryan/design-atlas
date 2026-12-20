#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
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
  --help             show this text

Output JSON: url, score (0 to 100, higher is more generic), band, points,
signals [{id, category, severity, title, evidence, fix}], categories,
screenshots [{name, file}], summary.

Exit codes: 0 scored, 2 bad arguments, 3 to 4 capture failed (from shot.mjs).`;

function die(code, message) {
  process.stderr.write(`slop: ${message}\n`);
  process.exit(code);
}

function parseArgs(argv) {
  const opts = { url: null, local: false, wait: '2500', out: null, md: false, from: null, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help') opts.help = true;
    else if (arg === '--local') opts.local = true;
    else if (arg === '--md') opts.md = true;
    else if (arg === '--wait' || arg === '--out' || arg === '--from') {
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
  if (opts.from) return JSON.parse(readFileSync(opts.from, 'utf8'));
  const args = [join(HERE, 'shot.mjs'), opts.url, '--both', '--full', '--facts', '--wait', opts.wait];
  if (opts.local) args.push('--local');
  if (opts.out) args.push('--out', opts.out);
  const res = spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 240000 });
  if (res.status !== 0) die(res.status || 4, (res.stderr || 'capture failed').trim());
  return JSON.parse(res.stdout);
}

function rgb(value) {
  const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(value || '');
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  const h = /^#?([0-9a-f]{6})$/i.exec(value || '');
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

const near = (a, b) => a && b && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 18;
const coloursIn = (text) => (String(text).match(/rgba?\([^)]+\)|#[0-9a-f]{6}\b/gi) || []).map(rgb).filter(Boolean);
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
    return `${body.family} sets ${Math.round(body.share * 100)}% of the text and the headings use ${f.heading_fonts?.[0] || body.family}`;
  },
  'gradient-text': (f) => (f.gradient_text?.length ? `${f.gradient_text.length} element(s) with gradient text, e.g. ${f.gradient_text[0].selector}` : null),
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
  'neon-on-dark': (f) => {
    const page = rgb(f.background_colours?.[0]?.colour);
    if (!page || hsl(page).l > 0.12) return null;
    const neon = (f.text_colours || []).map(rgb).filter(Boolean).map(hsl).filter((c) => c.s > 0.6 && c.l > 0.45 && ((c.h >= 170 && c.h <= 200) || (c.h >= 70 && c.h <= 100)));
    return neon.length ? 'near-black page with cyan or lime text accents' : null;
  },
  'centred-hero-two-ctas': (f) => (f.hero?.centred && f.hero.cta_count >= 2 ? `centred h1 "${f.hero.h1.slice(0, 60)}" with ${f.hero.cta_count} buttons: ${f.hero.ctas.join(' / ')}` : null),
  'pill-above-h1': (f) => (f.hero?.pill_above ? `pill "${f.hero.pill_above}" above the h1` : null),
  'equal-icon-cards': (f) => (f.card_rows?.length ? `${f.card_rows.length} row(s) of equal icon cards, e.g. ${f.card_rows[0].titles.slice(0, 3).join(' / ')}` : null),
  'rounded-everything': (f) => {
    const r = f.radii || {};
    const round = (r['12-19'] || 0) + (r['20+'] || 0) + (r.pill || 0);
    return f.boxes >= 8 && round / f.boxes > 0.6 ? `${round} of ${f.boxes} boxes have 12px or more radius` : null;
  },
  'shadow-everywhere': (f) => (f.boxes >= 8 && f.shadowed_boxes / f.boxes > 0.5 ? `${f.shadowed_boxes} of ${f.boxes} boxes have a shadow` : null),
  'glass-everywhere': (f) => (f.backdrop_blur >= 6 ? `${f.backdrop_blur} elements use backdrop-filter` : null),
  'em-dash-density': (f) => {
    if (!f.visible_chars) return null;
    const per = (f.em_dashes / f.visible_chars) * 1000;
    return f.em_dashes >= 3 && per >= 0.5 ? `${f.em_dashes} em dashes in ${f.visible_chars} characters (${per.toFixed(1)} per 1000)` : null;
  },
  buzzwords: (f) => {
    const hits = count([...(f.headings || []), ...(f.paragraphs || []), ...(f.buttons || [])], LISTS.buzzwords);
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
  'transition-all': (f) => (f.transition_all >= 5 ? `${f.transition_all} elements transition all properties` : null),
  'infinite-motion': (f) => (f.infinite_animations >= 3 ? `${f.infinite_animations} endless animations` : null),
};

function band(score) {
  return CATALOGUE.scale.bands.find((b) => score >= b.min && score <= b.max) ?? CATALOGUE.scale.bands.at(-1);
}

export function scoreShots(shots) {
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
  const signals = [...found.values()].sort((a, b) => b.severity - a.severity);
  const points = signals.reduce((n, s) => n + s.severity, 0);
  const score = Math.round(100 * (1 - Math.exp(-points / 16)));
  const categories = {};
  for (const s of signals) categories[s.category] = (categories[s.category] || 0) + s.severity;
  const b = band(score);
  return {
    url: shots.url ?? null,
    layer: 'deterministic',
    catalogue_version: CATALOGUE.version,
    score,
    band: b.name,
    band_meaning: b.meaning,
    points,
    signals: signals.map(({ id, category, severity, title, evidence, fix, viewport }) => ({ id, category, severity, title, evidence, fix, viewport })),
    categories,
    screenshots: (shots.screenshots ?? []).map((s) => ({ name: s.name, file: s.file, width: s.width })),
    summary: `${score}/100 (${b.name}) from ${signals.length} of ${CATALOGUE.signals.length} signals. Mechanical layer only: run the jury for judgement.`,
  };
}

function markdown(r) {
  const lines = [`# Slop scan: ${r.url ?? 'saved capture'}`, '', `**${r.score}/100, ${r.band}.** ${r.band_meaning}`, '', `Mechanical layer, catalogue ${r.catalogue_version}. Higher means more generic.`, ''];
  if (!r.signals.length) lines.push('No mechanical signals found. The jury decides the rest.');
  else {
    lines.push('| Severity | Signal | Evidence | Fix |', '|---|---|---|---|');
    for (const s of r.signals) lines.push(`| ${s.severity} | ${s.title} | ${s.evidence.replace(/\|/g, '/')} | ${s.fix} |`);
  }
  lines.push('', 'Screenshots:', ...r.screenshots.map((s) => `- ${s.name}: ${s.file}`));
  return `${lines.join('\n')}\n`;
}

if (process.argv[1] && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1])) {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    process.stdout.write(`${HELP}\n`);
    process.exit(0);
  }
  const result = scoreShots(capture(opts));
  process.stdout.write(opts.md ? markdown(result) : `${JSON.stringify(result, null, 2)}\n`);
}
