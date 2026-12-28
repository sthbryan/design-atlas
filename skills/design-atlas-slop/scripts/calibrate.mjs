#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scoreShots } from './slop.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SET = join(HERE, '..', 'references', 'calibration-set.json');

const HELP = `Usage: node scripts/calibrate.mjs --out DIR [options]

Re-runs the calibration in references/calibration.md. Captures every page in
references/calibration-set.json with shot.mjs --facts (or reuses captures
already in DIR), scores each one and reports, per signal, how many designed
pages and how many builder pages it fired on.

Options:
  --out DIR          where captures are kept; existing ones are reused
  --set FILE         another set file with the same shape
  --refresh          capture again even when DIR already has a page
  --jobs N           captures at a time (default 4)
  --help             show this text

Output JSON: sets {name: {pages, captured, failed [{url, error}], mean, high_confidence}},
signals [{id, designed, builder, designed_rate, builder_rate, precision}], pages [{set, url, score,
confidence, signals}]. Rates are hits divided by the pages captured in that role; precision is the
builder rate divided by both rates, so set sizes do not skew it. A signal under
0.5 fires on designed pages at least as often as on builder pages.

Exit codes: 0 done, 2 bad arguments.`;

function die(code, message) {
  process.stderr.write(`calibrate: ${message}\n`);
  process.exit(code);
}

const opts = { out: null, set: SET, refresh: false, jobs: 4 };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 1) {
  const arg = argv[i];
  if (arg === '--help') {
    process.stdout.write(`${HELP}\n`);
    process.exit(0);
  } else if (arg === '--refresh') opts.refresh = true;
  else if (arg === '--out' || arg === '--set' || arg === '--jobs') {
    const value = argv[i + 1];
    if (value === undefined) die(2, `${arg} needs a value.`);
    opts[arg.slice(2)] = arg === '--jobs' ? Number(value) : value;
    i += 1;
  } else die(2, `unknown argument ${arg}. Run --help.`);
}
if (!opts.out) die(2, '--out DIR is required.');
if (!Number.isInteger(opts.jobs) || opts.jobs < 1 || opts.jobs > 8) die(2, '--jobs must be 1 to 8.');

let set;
try { set = JSON.parse(readFileSync(opts.set, 'utf8')); } catch (error) { die(2, `cannot read ${opts.set}: ${error.message}`); }
const groups = Object.entries(set.sets || {});
if (!groups.length) die(2, 'the set file has no sets.');

const slug = (url) => url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '').toLowerCase().slice(0, 80) + '-' + createHash('sha256').update(url).digest('hex').slice(0, 8);
const errors = new Map();

function captureOne(url, file) {
  rmSync(file, { force: true });
  return new Promise((done) => {
    const child = spawn(process.execPath, [join(HERE, 'shot.mjs'), url, '--both', '--full', '--facts', '--out', join(dirname(file), 'png')], { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    let err = '';
    let hard;
    const timer = setTimeout(() => {
      err += ' stopped after 240 s';
      child.kill('SIGTERM');
      hard = setTimeout(() => child.kill('SIGKILL'), 5000);
    }, 240000);
    child.stderr.on('data', (d) => { err = (err + d).slice(-500); });
    child.stdout.on('data', (d) => { out += d; });
    child.on('close', (code) => {
      clearTimeout(timer);
      clearTimeout(hard);
      if (code === 0 && out.trim()) writeFileSync(file, out);
      else errors.set(url, err.trim() || `exit ${code}`);
      done();
    });
  });
}

const jobs = [];
for (const [name, group] of groups) {
  const dir = join(opts.out, name);
  mkdirSync(dir, { recursive: true });
  for (const url of group.pages || []) jobs.push({ name, url, file: join(dir, `${slug(url)}.json`) });
}
const pending = jobs.filter((j) => opts.refresh || !existsSync(j.file));
for (let i = 0; i < pending.length; i += opts.jobs) {
  await Promise.all(pending.slice(i, i + opts.jobs).map((j) => captureOne(j.url, j.file)));
  process.stderr.write(`captured ${Math.min(i + opts.jobs, pending.length)} of ${pending.length}\n`);
}

const pages = [];
const sets = {};
const hits = new Map();
for (const [name, group] of groups) {
  const role = group.role === 'builder' ? 'builder' : 'designed';
  const rows = jobs.filter((j) => j.name === name).map((j) => {
    let shots = null;
    try { shots = JSON.parse(readFileSync(j.file, 'utf8')); } catch { return { set: name, url: j.url, failed: true }; }
    if (shots.screenshots?.some((s) => s.blocked) || !shots.screenshots?.some((s) => s.facts && !s.facts.error)) return { set: name, url: j.url, failed: true };
    const r = scoreShots(shots);
    for (const s of [...r.signals, ...(r.notices ?? [])]) {
      const h = hits.get(s.id) || { designed: 0, builder: 0 };
      h[role] += 1;
      hits.set(s.id, h);
    }
    return { set: name, url: j.url, score: r.score, confidence: r.confidence, signals: r.signals.map((s) => s.id) };
  });
  const ok = rows.filter((r) => !r.failed);
  sets[name] = {
    role,
    pages: rows.length,
    captured: ok.length,
    failed: rows.filter((r) => r.failed).map((r) => ({ url: r.url, error: errors.get(r.url) ?? 'no usable facts in the capture' })),
    mean: ok.length ? Math.round(ok.reduce((n, r) => n + r.score, 0) / ok.length) : null,
    high_confidence: ok.filter((r) => r.confidence === 'high').length,
  };
  pages.push(...rows);
}
const size = { designed: 0, builder: 0 };
for (const v of Object.values(sets)) size[v.role] += v.captured;
const rate = (n, role) => (size[role] ? n / size[role] : 0);
const signals = [...hits].map(([id, h]) => {
  const d = rate(h.designed, 'designed');
  const b = rate(h.builder, 'builder');
  return { id, ...h, designed_rate: Math.round(d * 100) / 100, builder_rate: Math.round(b * 100) / 100, precision: Math.round((b / (b + d)) * 100) / 100 };
})
  .sort((a, b) => a.precision - b.precision || b.designed - a.designed);
process.stdout.write(`${JSON.stringify({ sets, signals, pages }, null, 2)}\n`);
