#!/usr/bin/env node
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readCopy } from './text.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const BRIEF = join(HERE, '..', 'references', 'juror.md');
const BANDS = JSON.parse(readFileSync(join(HERE, '..', 'references', 'patterns.json'), 'utf8')).scale.bands;
const PREFS = join(process.env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'design-atlas', 'voice.json');
const MECHANICAL_WEIGHT = 0.4;
const AXES = ['plain', 'specific', 'respect', 'tone', 'meaning'];

const HELP = `Usage: node scripts/jury.mjs <command> [options]

Optional second layer of design-atlas-voice, for long or high-stakes copy.
It calls no model or service: it writes a folder a juror can judge blind,
then combines the verdicts the host's jurors wrote.

Commands:
  prepare <after-file> [--before FILE] [--purpose TEXT] [--out DIR]
      Write the text(s) and JUROR.md into a new folder. With --before, the two
      versions are saved as A and B in random order, so jurors cannot tell
      which is the rewrite. Prints {packet, texts, brief, key}; the key file
      sits outside the packet so jurors never see it.
  combine <packet-dir> <scan.json> [--key FILE]
      Read every verdict-*.json, check it, and print the final result: jury
      median, spread, win rate of the rewrite, the mechanical score from
      voice.mjs (scan.json) and the combined score
      (${MECHANICAL_WEIGHT * 100}% mechanical, ${100 - MECHANICAL_WEIGHT * 100}% jury).
  prefs [--set JSON]
      Show or save the jury preference at ${PREFS}, for example
      {"jurors": 3, "panel": ["fresh subagent", "fresh subagent, other model"]}.

Exit codes: 0 done, 2 bad arguments or files.`;

function die(message) {
  process.stderr.write(`jury: ${message}\n`);
  process.exit(2);
}

function read(path, load = (p) => readFileSync(p, 'utf8')) {
  try {
    return load(path);
  } catch (error) {
    die(`cannot read ${path}: ${error.message}`);
  }
}

const copyOf = (path) => read(path, readCopy);

function option(args, name) {
  const i = args.indexOf(name);
  if (i < 0) return null;
  if (args[i + 1] === undefined) die(`${name} needs a value.`);
  return args[i + 1];
}

function prepare(args) {
  const values = new Set(['--before', '--purpose', '--out'].map((n) => option(args, n)));
  const afterPath = args.find((a) => !a.startsWith('--') && !values.has(a));
  if (!afterPath) die('prepare needs the text file to judge.');
  const out = option(args, '--out') || mkdtempSync(join(tmpdir(), 'voice-jury-'));
  mkdirSync(out, { recursive: true });
  if (readdirSync(out).some((f) => /^verdict-.*\.json$|^JUROR\.md$/.test(f))) die(`${out} already holds a jury packet; use a new folder so old verdicts are not counted.`);
  const beforePath = option(args, '--before');
  const texts = [];
  let key = null;
  if (beforePath) {
    const swap = Math.random() < 0.5;
    const [a, b] = swap ? [copyOf(afterPath), copyOf(beforePath)] : [copyOf(beforePath), copyOf(afterPath)];
    writeFileSync(join(out, 'A.txt'), a);
    writeFileSync(join(out, 'B.txt'), b);
    texts.push(join(out, 'A.txt'), join(out, 'B.txt'));
    key = { rewrite: swap ? 'A' : 'B' };
  } else {
    writeFileSync(join(out, 'A.txt'), copyOf(afterPath));
    texts.push(join(out, 'A.txt'));
  }
  const purpose = option(args, '--purpose');
  const line = purpose ? `Context from the owner: ${purpose.replace(/\s+/g, ' ').trim().slice(0, 300).replace(/[.\s]+$/, '')}. Judge against that purpose.` : 'No context was given about who reads this text.';
  writeFileSync(join(out, 'JUROR.md'), read(BRIEF).replace('PURPOSE_LINE', () => line));
  let keyFile = null;
  if (key) {
    keyFile = join(mkdtempSync(join(tmpdir(), 'voice-key-')), 'key.json');
    writeFileSync(keyFile, JSON.stringify(key));
  }
  process.stdout.write(`${JSON.stringify({ packet: out, texts, brief: join(out, 'JUROR.md'), key: keyFile }, null, 2)}\n`);
}

const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const band = (score) => BANDS.find((b) => score >= b.min && score <= b.max)?.name ?? BANDS.at(-1).name;
const validScore = (x) => typeof x === 'number' && x >= 0 && x <= 100;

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
  const texts = v.texts ?? { A: v };
  if (!texts.A || !validScore(texts.A.score)) return { file: basename(path), error: 'texts.A.score missing or outside 0 to 100' };
  if (texts.B && !validScore(texts.B.score)) return { file: basename(path), error: 'texts.B.score outside 0 to 100' };
  return { file: basename(path), texts, prefer: v.prefer ?? null, meaning_changed: v.meaning_changed ?? [], fixes: v.fixes ?? [] };
}

function combine(args) {
  const keyFile = option(args, '--key');
  const [dir, scanPath] = args.filter((a) => a !== '--key' && a !== keyFile);
  if (!dir || !scanPath) die('combine needs the packet folder and the voice.mjs JSON.');
  let scan;
  try {
    scan = JSON.parse(read(scanPath));
  } catch (error) {
    die(`cannot parse ${scanPath}: ${error.message}`);
  }
  if (!keyFile && existsSync(join(dir, 'B.txt'))) die('this packet has two texts; pass --key with the key file prepare printed.');
  const key = keyFile ? JSON.parse(read(keyFile)) : null;
  const rewrite = key?.rewrite ?? 'A';
  const original = key ? (rewrite === 'A' ? 'B' : 'A') : null;
  if (!existsSync(dir)) die(`no packet folder at ${dir}.`);
  const verdicts = readdirSync(dir).filter((f) => /^verdict-.*\.json$/.test(f)).map((f) => parseVerdict(join(dir, f)));
  const valid = verdicts.filter((v) => !v.error && v.texts[rewrite]);
  const result = { mechanical: { score: scan.score, band: scan.band, before: scan.before?.score ?? null }, facts_ok: scan.facts_ok ?? null };
  if (!valid.length) {
    Object.assign(result, { jurors: 0, rejected: verdicts.filter((v) => v.error), score: scan.score, band: scan.band, note: 'No valid verdicts; the score is the mechanical layer alone.' });
  } else {
    const scores = valid.map((v) => Math.round(Number(v.texts[rewrite].score)));
    const jury = median(scores);
    const spread = Math.max(...scores) - Math.min(...scores);
    const axes = {};
    for (const a of AXES) {
      const xs = valid.map((v) => Number(v.texts[rewrite].axes?.[a])).filter(Number.isFinite);
      if (xs.length) axes[a] = median(xs);
    }
    const score = Math.round(MECHANICAL_WEIGHT * scan.score + (1 - MECHANICAL_WEIGHT) * jury);
    const out = { median: jury, scores, spread, agreement: spread <= 15 ? 'high' : spread <= 30 ? 'mixed' : 'low', axes };
    if (original) {
      const before = valid.map((v) => Number(v.texts[original]?.score)).filter(Number.isFinite);
      if (before.length) out.original_median = median(before);
      const votes = valid.map((v) => v.prefer).filter((p) => p === 'A' || p === 'B');
      if (votes.length) out.rewrite_preferred = `${votes.filter((p) => p === rewrite).length} of ${votes.length}`;
    }
    const meaning = valid.flatMap((v) => v.meaning_changed);
    Object.assign(result, {
      jurors: valid.length,
      rejected: verdicts.filter((v) => v.error),
      jury: out,
      rewrite_is: key ? rewrite : null,
      score,
      band: band(score),
      meaning_changed: meaning,
      fixes: valid.flatMap((v) => v.fixes),
      note: spread > 30 ? 'Jurors disagree strongly; read their reasons before acting on the number.' : meaning.length ? 'Jurors flagged changed meaning; check each one against the original before shipping.' : null,
    });
  }
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

function prefs(args) {
  const raw = option(args, '--set');
  if (raw === null) {
    process.stdout.write(`${JSON.stringify({ file: PREFS, prefs: existsSync(PREFS) ? JSON.parse(read(PREFS)) : null }, null, 2)}\n`);
    return;
  }
  let value;
  try {
    value = JSON.parse(raw);
  } catch (error) {
    die(`--set needs JSON: ${error.message}`);
  }
  if (!Number.isInteger(value?.jurors) || value.jurors < 1 || value.jurors > 7) die('jurors must be an integer from 1 to 7.');
  mkdirSync(dirname(PREFS), { recursive: true });
  writeFileSync(PREFS, `${JSON.stringify({ ...value, saved: new Date().toISOString().slice(0, 10) }, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify({ file: PREFS, saved: true }, null, 2)}\n`);
}

const [command, ...rest] = process.argv.slice(2);
if (!command || command === '--help' || command === 'help') process.stdout.write(`${HELP}\n`);
else if (command === 'prepare') prepare(rest);
else if (command === 'combine') combine(rest);
else if (command === 'prefs') prefs(rest);
else die(`unknown command ${command}. Run --help.`);
