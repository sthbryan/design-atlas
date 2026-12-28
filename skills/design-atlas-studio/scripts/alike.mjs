#!/usr/bin/env node
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join } from 'node:path';

const LOG = join(process.env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'design-atlas', 'directions.md');
const RECENT = 8;
const STREAK = 3;
const ALIKE = 4;
const ACCENT_AREA = 1500;
const NEUTRAL = ['light neutral', 'grey', 'dark neutral', 'image'];
const AXES = ['ground', 'accent', 'type', 'corners', 'depth'];

const HELP = `Usage: node scripts/alike.mjs <facts.json>... [options]

Says whether mockups look like each other, like the recent past or like a
known default. Each file is the output of \`shot.mjs <url> --facts\`, one per
version, all captured at the same width. It reads five things from the widest
capture: ground, accent, type weight, corners and depth. It can't see
composition, pictures or taste: a clean result doesn't mean a good design.

Reports:
  pairs      versions that share ${ALIKE} or more of the five
  common     with three or more versions, a value that all of them share
  past       logged designs that share ${ALIKE} or more with a version
  streaks    a value this version has in common with the last ${STREAK} logged designs,
             or a coloured ground that any one of them already used
  defaults   a known default look that the version matches

Options:
  --same-look          versions of a product whose look is fixed: skip every
                       comparison and print the looks only
  --chosen AXIS,AXIS   axes the user decided, such as depth when they asked for a
                       flat look: not compared between versions or with the log
  --log FILE           log of past directions (default ${LOG})
  --record "SECTOR"    add the look of one file to the log and stop; creates
                       the log, so ask the user the first time
  --signature TEXT     what the design is remembered by, for --record
  --help               show this text

Output JSON: looks, pairs, common, past, streaks, defaults, log.
Exit codes: 0 nothing to answer, 1 something to answer, 2 bad arguments.`;

function die(message) {
  process.stderr.write(`alike: ${message}\n`);
  process.exit(2);
}

const HUES = [[8, 'pink'], [48, 'red'], [75, 'orange'], [112, 'yellow'], [172, 'green'], [215, 'teal'], [275, 'blue'], [320, 'purple'], [360, 'pink']];

function oklch(hexColour) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hexColour.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(a, bb), h: ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360 };
}

const hue = ({ h }) => HUES.find(([end]) => h < end)?.[1] ?? 'pink';

function groundOf(colour) {
  if (colour === 'image') return 'image';
  const v = oklch(colour);
  if (v.l > 0.9) return v.c > 0.012 && v.h > 50 && v.h < 115 ? 'cream' : 'light neutral';
  if (v.l < 0.4) return v.c < 0.025 ? 'dark neutral' : `dark ${hue(v)}`;
  if (v.c < 0.03) return 'grey';
  return `${v.c < 0.08 && v.l > 0.7 ? 'pale' : 'strong'} ${hue(v)}`;
}

function cornersOf(facts) {
  const total = (map) => Object.values(map ?? {}).reduce((a, b) => a + b, 0);
  const map = total(facts.control_radii) >= 2 ? facts.control_radii : facts.radii;
  const n = total(map);
  if (!n) return 'no boxes';
  const share = (...keys) => keys.reduce((a, k) => a + (map[k] ?? 0), 0) / n;
  if (share('0', '1-5') >= 0.7) return 'square';
  if (share('pill') >= 0.5) return 'round';
  if (share('12-19', '20+') >= 0.5) return 'large radius';
  if (share('6-11') >= 0.5) return 'medium radius';
  return 'mixed';
}

function lookOf(facts) {
  const top = facts.first_screen?.[0]?.colour ?? facts.page_background;
  const ground = groundOf(top);
  const colours = [...(facts.first_screen ?? []), ...(facts.background_colours ?? []).filter((x) => x.area === undefined || x.area >= ACCENT_AREA)].map((x) => x.colour).concat(facts.text_colours ?? []);
  const accent = colours.find((c) => c !== top && c !== 'image' && oklch(c).c > 0.09);
  const weight = facts.largest_text?.weight ?? 400;
  return {
    ground,
    accent: accent ? hue(oklch(accent)) : 'none',
    type: weight >= 650 ? 'heavy' : weight <= 350 ? 'light' : 'regular',
    corners: cornersOf(facts),
    depth: facts.boxes && (facts.raised_boxes ?? facts.shadowed_boxes) / facts.boxes >= 0.25 ? 'shadows' : 'flat',
  };
}

const DEFAULTS = [
  ['flat poster: square corners, no shadow, heavy headline', (l) => ['square', 'no boxes'].includes(l.corners) && l.depth === 'flat' && l.type === 'heavy'],
  ['one flat strong colour as the ground', (l) => /^strong /.test(l.ground) && l.depth === 'flat'],
  ['near-black with one warm or acid accent', (l) => l.ground === 'dark neutral' && ['orange', 'red', 'green', 'yellow'].includes(l.accent)],
  ['cream page with a warm accent', (l) => l.ground === 'cream' && ['orange', 'red'].includes(l.accent)],
  ['soft cards: rounded corners with shadows', (l) => ['medium radius', 'large radius', 'round'].includes(l.corners) && l.depth === 'shadows'],
  ['white page with a blue or purple accent', (l) => l.ground === 'light neutral' && ['blue', 'purple'].includes(l.accent) && l.corners !== 'square'],
];

function readLog(file) {
  if (!existsSync(file)) return [];
  return readFileSync(file, 'utf8').split('\n').map((line) => {
    const cells = line.split('|').map((c) => c.trim());
    if (cells.length < 7 || !/^\d{4}-\d{2}-\d{2}$/.test(cells[0])) return null;
    const [date, sector, ...values] = cells;
    return { date, sector, look: Object.fromEntries(AXES.map((axis, i) => [axis, values[i]])) };
  }).filter(Boolean);
}

const argv = process.argv.slice(2);
if (argv.includes('--help')) {
  process.stdout.write(`${HELP}\n`);
  process.exit(0);
}
const opts = { log: LOG, record: null, signature: '' };
const files = [];
let sameLook = false;
for (let i = 0; i < argv.length; i += 1) {
  const arg = argv[i];
  if (arg === '--same-look') sameLook = true;
  else if (['--log', '--record', '--signature', '--chosen'].includes(arg)) {
    const value = argv[i + 1];
    if (!value || value.startsWith('--')) die(`${arg} needs a value.`);
    opts[arg.slice(2)] = value.replace(/[|\n]/g, ' ').trim();
    i += 1;
  } else if (arg.startsWith('--')) die(`unknown option ${arg}. Run --help.`);
  else files.push(arg);
}
if (!files.length) die('give at least one facts file. Run --help.');
if (opts.record && files.length > 1) die('--record takes one file, the chosen version.');

const looks = files.map((file) => {
  let shots;
  try {
    shots = JSON.parse(readFileSync(file, 'utf8')).screenshots;
  } catch (error) {
    die(`${file}: ${error.message}`);
  }
  const shot = [...(shots ?? [])].sort((a, b) => b.width - a.width)[0];
  if (!shot?.facts || shot.facts.error) die(`${file} has no facts; capture it with shot.mjs --facts.`);
  return { version: basename(file, '.json'), ...lookOf(shot.facts) };
});

if (opts.record) {
  const row = [new Date().toLocaleDateString('sv-SE'), opts.record, ...AXES.map((axis) => looks[0][axis]), opts.signature];
  mkdirSync(dirname(opts.log), { recursive: true });
  if (!existsSync(opts.log)) appendFileSync(opts.log, `# Past directions\n\ndate | sector and surface | ${AXES.join(' | ')} | signature\n\n`);
  appendFileSync(opts.log, `${row.join(' | ')}\n`);
  process.stdout.write(`${JSON.stringify({ recorded: row.join(' | '), log: opts.log }, null, 2)}\n`);
  process.exit(0);
}

const chosen = (opts.chosen ?? '').split(',').map((axis) => axis.trim()).filter(Boolean);
for (const axis of chosen) if (!AXES.includes(axis)) die(`unknown axis ${axis} in --chosen. Use ${AXES.join(', ')}.`);
const open = AXES.filter((axis) => !chosen.includes(axis));
const alike = Math.min(ALIKE, Math.max(3, open.length - 1));
const shared = (a, b) => open.filter((axis) => a[axis] === b[axis]);
const past = readLog(opts.log);
const recent = past.slice(-RECENT);
const last = past.slice(-STREAK);
const result = { looks, pairs: [], common: [], past: [], streaks: [], defaults: [], log: past.length ? opts.log : null };
if (!sameLook) {
  if (looks.length >= 3) {
    for (const axis of open) if (looks.every((look) => look[axis] === looks[0][axis])) result.common.push({ [axis]: looks[0][axis], versions: looks.length });
  }
  looks.forEach((look, i) => {
    for (const other of looks.slice(i + 1)) {
      const same = shared(look, other);
      if (same.length >= alike) result.pairs.push({ versions: [look.version, other.version], same });
    }
    for (const entry of recent) {
      const same = shared(look, entry.look);
      if (same.length >= alike) result.past.push({ version: look.version, design: `${entry.date} ${entry.sector}`, same });
    }
    for (const axis of open) {
      if (last.length === STREAK && last.every((entry) => entry.look[axis] === look[axis])) result.streaks.push({ version: look.version, [axis]: look[axis], last: STREAK });
    }
    const sameGround = chosen.includes('ground') || NEUTRAL.includes(look.ground) ? null : last.findLast((entry) => entry.look.ground === look.ground);
    if (sameGround && !result.streaks.some((s) => s.version === look.version && s.ground)) result.streaks.push({ version: look.version, ground: look.ground, design: `${sameGround.date} ${sameGround.sector}` });
    for (const [name, matches] of DEFAULTS) if (matches(look)) result.defaults.push({ version: look.version, look: name });
  });
}
process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
process.exit(['pairs', 'common', 'past', 'streaks', 'defaults'].some((key) => result[key].length) ? 1 : 0);
