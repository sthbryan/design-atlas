#!/usr/bin/env node
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const BRIEF = join(HERE, '..', 'references', 'juror.md');
const BANDS = JSON.parse(readFileSync(join(HERE, '..', 'references', 'signals.json'), 'utf8')).scale.bands;
const PREFS = join(process.env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'design-atlas', 'slop.json');
const MECHANICAL_WEIGHT = 0.4;

const HELP = `Usage: node scripts/jury.mjs <command> [options]

Layer two of design-atlas-slop. It does not call any model or service: it
prepares a folder a juror can judge blind, then combines the verdicts the
host's jurors wrote. Who the jurors are is up to the host (fresh subagents,
separate sessions, other tools) and the user's saved preference.

Commands:
  prepare <scan.json> [--purpose TEXT] [--out DIR]
      Copy the screenshots from a slop.mjs scan and write JUROR.md into a new
      folder. Prints {packet, images, brief}. The folder holds no code and no
      scan results, so jurors are not anchored on layer one.
  combine <packet-dir> <scan.json>
      Read every verdict-*.json in the folder, check each one, and print the
      final result: jury median, spread, agreement, mechanical score and the
      combined score (${MECHANICAL_WEIGHT * 100}% mechanical, ${100 - MECHANICAL_WEIGHT * 100}% jury).
  prefs [--set JSON]
      Show or save the user's jury preference at ${PREFS}, for example
      {"jurors": 3, "panel": ["fresh subagent", "fresh subagent with another model"]}.
      The text in panel is free; the host reads it.

Exit codes: 0 done, 2 bad arguments or files.`;

function die(code, message) {
  process.stderr.write(`jury: ${message}\n`);
  process.exit(code);
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    die(2, `cannot read ${path}: ${error.message}`);
  }
}

function option(args, name) {
  const i = args.indexOf(name);
  if (i < 0) return null;
  if (args[i + 1] === undefined) die(2, `${name} needs a value.`);
  return args[i + 1];
}

function prepare(args) {
  const scanPath = args.find((a) => !a.startsWith('--') && a !== option(args, '--purpose') && a !== option(args, '--out'));
  if (!scanPath) die(2, 'prepare needs the JSON written by slop.mjs.');
  const scan = readJson(scanPath);
  const out = option(args, '--out') || mkdtempSync(join(tmpdir(), 'slop-jury-'));
  mkdirSync(out, { recursive: true });
  if (readdirSync(out).some((f) => /^verdict-.*\.json$|^JUROR\.md$/.test(f))) die(2, `${out} already holds a jury packet; use a new folder so old verdicts are not counted.`);
  const images = [];
  for (const shot of scan.screenshots ?? []) {
    if (!shot.file || !existsSync(shot.file)) continue;
    const name = `${shot.name || `view-${images.length + 1}`}.png`;
    copyFileSync(shot.file, join(out, name));
    images.push(join(out, name));
  }
  if (!images.length) die(2, 'the scan lists no screenshots that still exist; run slop.mjs again with --out.');
  const purpose = option(args, '--purpose');
  const line = purpose ? `Context from the owner: ${purpose.replace(/\s+/g, ' ').trim().slice(0, 300).replace(/[.\s]+$/, '')}. Judge against that purpose.` : 'No context was given about the page purpose.';
  const brief = readFileSync(BRIEF, 'utf8').replace('PURPOSE_LINE', () => line);
  writeFileSync(join(out, 'JUROR.md'), brief);
  process.stdout.write(`${JSON.stringify({ packet: out, images, brief: join(out, 'JUROR.md') }, null, 2)}\n`);
}

const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const band = (score) => BANDS.find((b) => score >= b.min && score <= b.max)?.name ?? BANDS.at(-1).name;

function parseVerdict(path) {
  const raw = readFileSync(path, 'utf8');
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) return { file: basename(path), error: 'no JSON object' };
  let v;
  try {
    v = JSON.parse(match[0]);
  } catch (error) {
    return { file: basename(path), error: error.message };
  }
  const score = v.score;
  if (typeof score !== 'number' || !Number.isFinite(score) || score < 0 || score > 100) return { file: basename(path), error: 'score missing or outside 0 to 100' };
  return { file: basename(path), score: Math.round(score), axes: v.axes ?? {}, generic: v.generic ?? [], keep: v.keep ?? [], fixes: v.fixes ?? [] };
}

function combine(args) {
  const [dir, scanPath] = args;
  if (!dir || !scanPath) die(2, 'combine needs the packet folder and the scan JSON.');
  const scan = readJson(scanPath);
  if (!existsSync(dir)) die(2, `no packet folder at ${dir}.`);
  const files = readdirSync(dir).filter((f) => /^verdict-.*\.json$/.test(f)).map((f) => join(dir, f));
  const verdicts = files.map(parseVerdict);
  const valid = verdicts.filter((v) => !v.error);
  const result = { url: scan.url ?? null, mechanical: { score: scan.score, band: scan.band, signals: scan.signals?.length ?? 0 } };
  if (!valid.length) {
    Object.assign(result, { jurors: 0, rejected: verdicts.filter((v) => v.error), score: scan.score, band: scan.band, note: 'No valid verdicts; the score is the mechanical layer alone.' });
  } else {
    const scores = valid.map((v) => v.score);
    const jury = median(scores);
    const spread = Math.max(...scores) - Math.min(...scores);
    const axes = {};
    for (const key of ['typography', 'colour', 'layout', 'imagery', 'copy']) {
      const xs = valid.map((v) => Number(v.axes[key])).filter(Number.isFinite);
      if (xs.length) axes[key] = median(xs);
    }
    const score = Math.round(MECHANICAL_WEIGHT * scan.score + (1 - MECHANICAL_WEIGHT) * jury);
    Object.assign(result, {
      jurors: valid.length,
      rejected: verdicts.filter((v) => v.error),
      jury: { median: jury, scores, spread, agreement: spread <= 15 ? 'high' : spread <= 30 ? 'mixed' : 'low', axes },
      score,
      band: band(score),
      verdicts: valid,
      note: spread > 30 ? 'Jurors disagree strongly; read their evidence before acting on the number.' : null,
    });
  }
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

function prefs(args) {
  const raw = option(args, '--set');
  if (raw === null) {
    process.stdout.write(`${JSON.stringify({ file: PREFS, prefs: existsSync(PREFS) ? readJson(PREFS) : null }, null, 2)}\n`);
    return;
  }
  let value;
  try {
    value = JSON.parse(raw);
  } catch (error) {
    die(2, `--set needs JSON: ${error.message}`);
  }
  if (!Number.isInteger(value?.jurors) || value.jurors < 1 || value.jurors > 7) die(2, 'jurors must be an integer from 1 to 7.');
  mkdirSync(dirname(PREFS), { recursive: true });
  writeFileSync(PREFS, `${JSON.stringify({ ...value, saved: new Date().toISOString().slice(0, 10) }, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify({ file: PREFS, saved: true }, null, 2)}\n`);
}

const [command, ...rest] = process.argv.slice(2);
if (!command || command === '--help' || command === 'help') process.stdout.write(`${HELP}\n`);
else if (command === 'prepare') prepare(rest);
else if (command === 'combine') combine(rest);
else if (command === 'prefs') prefs(rest);
else die(2, `unknown command ${command}. Run --help.`);
