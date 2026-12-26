#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readCopy } from './text.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const CATALOGUE = JSON.parse(readFileSync(join(HERE, '..', 'references', 'patterns.json'), 'utf8'));
const KINDS = Object.keys(CATALOGUE.limits);

const HELP = `Usage: node scripts/voice.mjs [file | -] [options]

Scores how much a piece of copy reads like unedited AI text, from 0 (a person
wrote it) to 100 (pure slop), and lists every tell with the line, the match
and a fix. Runs offline and calls no model.

Input: a file path, "-" for stdin, or --text "...". Markdown is fine; code,
URLs and quoted text are skipped. From HTML it reads only the visible words,
alt text, placeholders and aria labels; line numbers then count those lines.

Options:
  --text TEXT       Score this text instead of a file.
  --kind KIND       What the text is: ${KINDS.join(', ')}.
                    Short kinds (button, title, toast, tooltip, error, empty,
                    push) are also checked against length limits. Default prose.
  --lang en|es      Language of the rules. Default: detected. Other languages
                    get the counted checks only; the agent applies the rest.
  --before FILE     The original text. Adds the original score, the change,
                    and every number, name, date, URL or quote that was
                    dropped or added (facts.added must be empty).
                    facts.check lists new words that open a sentence or sit
                    in a heading, and facts.check_dropped the openers that are
                    gone: the capital hides whether each is a name, so read
                    them.
  --md              Print a readable table instead of JSON.
  --help            Show this help.

Exit codes: 0 done, 2 bad arguments or files.`;

function die(message) {
  process.stderr.write(`voice: ${message}\n`);
  process.exit(2);
}

function parseArgs(argv) {
  const opts = { kind: 'prose', md: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const value = () => {
      if (argv[i + 1] === undefined) die(`${a} needs a value.`);
      return argv[++i];
    };
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--text') opts.text = value();
    else if (a === '--kind') opts.kind = value();
    else if (a === '--lang') opts.lang = value().toLowerCase();
    else if (a === '--before') opts.before = value();
    else if (a === '--md') opts.md = true;
    else if (a.startsWith('--')) die(`unknown option ${a}. Run --help.`);
    else opts.file = a;
  }
  if (!KINDS.includes(opts.kind)) die(`--kind must be one of ${KINDS.join(', ')}.`);
  return opts;
}

function readInput(path) {
  try {
    return readCopy(path);
  } catch (error) {
    die(`cannot read ${path}: ${error.message}`);
  }
}

const L = '[\\p{L}\\p{N}_]';
const BOUNDARY = `(?:(?<!${L})(?=${L})|(?<=${L})(?!${L}))`;
const compile = (source) => new RegExp(source.replaceAll('\\b', BOUNDARY), 'giu');
const RULES = CATALOGUE.rules.map((r) => ({ ...r, re: { en: r.en && compile(r.en), es: r.es && compile(r.es) } }));
const COUNTED = Object.fromEntries(CATALOGUE.counted.map((c) => [c.id, c]));

function clean(text) {
  return text
    .replace(/^---\n[\s\S]*?\n---\n/, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/^\s*\|?[\s:|-]+\|[\s:|-]*$/gm, (m) => ' '.repeat(m.length))
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/`[^`\n]*`/g, (m) => ' '.repeat(m.length))
    .replace(/https?:\/\/\S+/g, (m) => ' '.repeat(m.length))
    .replace(/"[^"\n]{1,200}"|“[^”\n]{1,200}”|«[^»\n]{1,200}»/g, (m) => ' '.repeat(m.length));
}

const STOP = {
  en: ['the', 'and', 'of', 'to', 'is', 'for', 'with', 'you', 'that', 'your', 'it', 'on', 'are', 'this', 'in'],
  es: ['el', 'la', 'de', 'que', 'y', 'los', 'las', 'para', 'con', 'una', 'es', 'tu', 'por', 'del', 'en'],
};

function detectLang(text) {
  const words = text.toLowerCase().match(/\p{L}+/gu) ?? [];
  const count = (list) => words.filter((w) => list.includes(w)).length;
  const en = count(STOP.en);
  const es = count(STOP.es) + (/[ñ¿¡áéíóú]/i.test(text) ? 3 : 0);
  if (!en && !es) return 'en';
  return es > en ? 'es' : 'en';
}

const words = (s) => s.match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu) ?? [];
const sentences = (s) =>
  s
    .split(/\n|\||(?<=[.!?…])\s+/u)
    .map((x) => x.replace(/^\s*([-*•]|\d+\.|#+)\s*/, '').trim())
    .filter((x) => words(x).length > 0);

function analyse(raw, { kind, lang }) {
  const text = clean(raw);
  const language = lang || detectLang(text);
  const lines = text.split('\n');
  const hits = [];
  const add = (id, title, weight, fix, line, match) => hits.push({ id, title, weight, line, match: match.trim().slice(0, 80), fix });

  lines.forEach((line, i) => {
    for (const rule of RULES) {
      const re = rule.re[language];
      if (!re) continue;
      for (const m of line.matchAll(re)) {
        const before = line.slice(0, m.index).trimEnd();
        const name = /^\p{Lu}/u.test(m[0]) && before && !/[.!?:#>*\-•(]$/u.test(before);
        if (!name) add(rule.id, rule.title, rule.weight, rule.fix, i + 1, m[0]);
      }
    }
    const c = COUNTED;
    for (const m of line.matchAll(/!+/g)) if (!/!\[/.test(line.slice(m.index, m.index + 2))) add('exclamation', c.exclamation.title, c.exclamation.weight, c.exclamation.fix, i + 1, line.slice(Math.max(0, m.index - 30), m.index + 1));
    if (!/^\s*[-*•]\s+\[[^\]]+\]\([^)]*\)\s*—/.test(line)) for (const m of line.matchAll(/\s?—\s?/g)) add('em-dash', c['em-dash'].title, c['em-dash'].weight, c['em-dash'].fix, i + 1, line.slice(Math.max(0, m.index - 25), m.index + 25));
    for (const m of line.matchAll(/(?![©®™\u2190-\u21FF\u2934\u2935\u2B05-\u2B07](?!\uFE0F))\p{Extended_Pictographic}/gu)) add('emoji', c.emoji.title, c.emoji.weight, c.emoji.fix, i + 1, m[0]);
    if (language === 'es') {
      const heading = line.replace(/^\s*#+\s*/, '').trim();
      const ws = heading.split(/\s+/).filter(Boolean);
      if (ws.length >= 3 && ws.length <= 10 && !/[.!?]$/.test(heading)) {
        const caps = ws.slice(1).filter((w) => w.length > 3 && /^\p{Lu}\p{Ll}/u.test(w)).length;
        if (caps >= 2) add('title-case-es', c['title-case-es'].title, c['title-case-es'].weight, c['title-case-es'].fix, i + 1, heading);
      }
    }
  });

  const bullets = lines.filter((l) => /^\s*[-*•]\s+/.test(l));
  const boldLead = bullets.filter((l) => /^\s*[-*•]\s+\*\*[^*]+\*\*/.test(l));
  if (bullets.length >= 3 && boldLead.length / bullets.length >= 0.75) {
    add('bold-lead', COUNTED['bold-lead'].title, COUNTED['bold-lead'].weight, COUNTED['bold-lead'].fix, lines.indexOf(boldLead[0]) + 1, boldLead[0]);
  }

  const sents = sentences(text);
  const lengths = sents.map((s) => words(s).length);
  const total = words(text).length;
  const limits = CATALOGUE.limits[kind];
  const maxSentence = limits.max_sentence_words ?? null;
  if (maxSentence) {
    sents.forEach((s, i) => {
      if (lengths[i] > maxSentence) {
        const line = lines.findIndex((l) => l.includes(s.slice(0, 30))) + 1;
        add('long-sentence', COUNTED['long-sentence'].title, COUNTED['long-sentence'].weight, `${COUNTED['long-sentence'].fix} (${lengths[i]} words, limit ${maxSentence})`, line || 1, s);
      }
    });
  }
  const mean = lengths.length ? lengths.reduce((a, b) => a + b, 0) / lengths.length : 0;
  const sd = lengths.length ? Math.sqrt(lengths.reduce((a, b) => a + (b - mean) ** 2, 0) / lengths.length) : 0;
  const cv = mean ? sd / mean : 0;
  if (lengths.length >= 6 && cv < 0.25) add('flat-rhythm', COUNTED['flat-rhythm'].title, COUNTED['flat-rhythm'].weight, COUNTED['flat-rhythm'].fix, 1, `${lengths.length} sentences, ${mean.toFixed(1)} words each on average, spread ${sd.toFixed(1)}`);

  const over = [];
  if (limits.max_words && total > limits.max_words) over.push(`${total} words, limit ${limits.max_words}`);
  if (limits.max_chars && raw.trim().length > limits.max_chars) over.push(`${raw.trim().length} characters, limit ${limits.max_chars}`);
  if (limits.max_sentences && sents.length > limits.max_sentences) over.push(`${sents.length} sentences, limit ${limits.max_sentences}`);
  if (over.length) add('too-long', COUNTED['too-long'].title, COUNTED['too-long'].weight, `${COUNTED['too-long'].fix} (${over.join('; ')})`, 1, raw.trim().slice(0, 80));

  const points = hits.reduce((a, h) => a + (h.weight < 2 ? h.weight / 2 : h.weight), 0);
  const per100 = (points / Math.max(total, 25)) * 100;
  const score = Math.min(100, Math.round(100 * (1 - Math.exp(-per100 / 12))));
  const band = CATALOGUE.scale.bands.find((b) => score >= b.min && score <= b.max);
  const counts = {};
  for (const h of hits) counts[h.id] = (counts[h.id] ?? 0) + 1;
  return {
    score,
    band: band.name,
    meaning: band.meaning,
    kind,
    lang: language,
    rules: STOP[language] ? 'full' : 'counted only',
    stats: { words: total, sentences: sents.length, mean_sentence_words: +mean.toFixed(1), sentence_spread: +sd.toFixed(1) },
    counts,
    hits: hits.sort((a, b) => a.line - b.line || b.weight - a.weight),
    verdict: score < 20 && !hits.some((h) => h.weight >= 3) ? 'leave' : 'edit',
  };
}

const UNIT = '(?:seconds?|minutes?|hours?|days?|weeks?|months?|years?|segundos?|minutos?|horas?|d[ií]as?|semanas?|mes(?:es)?|años?)(?!\\p{L})';
const FACT_PATTERNS = [
  new RegExp(`\\d[\\d.,]*[\\s-]?${UNIT}`, 'giu'),
  /(?:[$€£¥]\s?)?\d[\d.,:/]*\s?(?:%|[kKmM]\b|USD|EUR|ms|s\b|h\b|GB|MB)?/g,
  /https?:\/\/[^\s)\]>\"'”»]+|[\w.+-]+@[\w-]+\.[\w.]+/g,
  /"[^"\n]{1,200}"|“[^”\n]{1,200}”|«[^»\n]{1,200}»/g,
];

const UNIT_FACT = new RegExp(`^\\d[\\d.,]*[\\s-]?${UNIT}$`, 'iu');
const properName = (token) => {
  const w = token.replace(/^[^\p{L}]+|[^\p{L}\p{N}]+$/gu, '').replace(/['’]s$/u, '');
  return /^\p{Lu}[\p{L}\p{N}]+$/u.test(w) ? w : null;
};

function facts(text) {
  const found = new Set();
  for (const re of FACT_PATTERNS) for (const m of text.matchAll(re)) found.add(m[0].trim().replace(/[.,:]+$/, ''));
  for (const f of [...found]) if (UNIT_FACT.test(f)) found.delete(f.match(/^\d[\d.,]*/)[0]);
  for (const line of text.replace(/\*\*|__/g, '').split('\n')) {
    if (/^\s*#/.test(line)) continue;
    const tokens = line.replace(/^\s*([-*•]|\d+\.)\s+/, '').split(/(?<=[.!?:;—])\s+/).flatMap((s) => s.trim().split(/\s+/).slice(1));
    for (const t of tokens) {
      const w = properName(t);
      if (w) found.add(w);
    }
  }
  return [...found].filter((f) => f && /[\p{L}\p{N}]/u.test(f));
}

function compareFacts(before, after) {
  const a = facts(before);
  const b = facts(after);
  const norm = (s) => (UNIT_FACT.test(s) ? s.toLowerCase().replace(/[\s-]+/g, '').replace(/(?:(mes)(?:es)?|s)$/, '$1') : s.toLowerCase().replace(/\s+/g, ''));
  const bare = (s, known) => UNIT_FACT.test(s) && known.has(s.match(/^\d[\d.,]*/)[0]);
  const inAfter = new Set(b.map(norm));
  const inBefore = new Set(a.map(norm));
  const words = (s) => s.match(/[\p{L}\p{N}]+/gu) ?? [];
  const wordsBefore = new Set(words(before).map(norm));
  const wordsAfter = new Set(words(after).map(norm));
  const openers = (s) => s.split(/(?<=[.!?:;—])\s+|\n/).map((x) => words(x)[0]).filter((w) => w && /^\p{Lu}[\p{L}\p{N}]{2,}$/u.test(w));
  const headings = after.split('\n').filter((l) => /^\s*#/.test(l)).flatMap((l) => l.split(/\s+/).map(properName)).filter(Boolean);
  const starts = [...openers(after), ...headings];
  const known = new Set([...STOP.en, ...STOP.es]);
  return {
    dropped: a.filter((x) => !inAfter.has(norm(x)) && !wordsAfter.has(norm(x)) && !bare(x, inAfter)),
    added: b.filter((x) => !inBefore.has(norm(x)) && !wordsBefore.has(norm(x)) && !bare(x, inBefore)),
    check: [...new Set(starts)].filter((w) => !wordsBefore.has(norm(w)) && !b.includes(w)),
    check_dropped: [...new Set(openers(before))].filter((w) => !wordsAfter.has(norm(w)) && !a.includes(w) && !known.has(norm(w))),
  };
}

function markdown(r) {
  const out = [];
  if (r.before) out.push(`Before ${r.before.score} (${r.before.band}) → after ${r.score} (${r.band}), change ${r.change >= 0 ? '+' : ''}${r.change}.`);
  else out.push(`Score ${r.score} (${r.band}). ${r.meaning}`);
  out.push(`Kind ${r.kind}, language ${r.lang}, ${r.stats.words} words, ${r.stats.sentences} sentences. Verdict: ${r.verdict}.`, '');
  if (r.hits.length) {
    out.push('| Line | Tell | Match | Fix |', '|---|---|---|---|');
    for (const h of r.hits) out.push(`| ${h.line} | ${h.id} | ${h.match.replace(/\|/g, '\\|')} | ${h.fix} |`);
  } else out.push('No tells found.');
  if (r.facts) {
    out.push('', `Facts dropped: ${r.facts.dropped.join(', ') || 'none'}`, `Facts added: ${r.facts.added.join(', ') || 'none'}`, `Sentence openers to check for new names: ${r.facts.check.join(', ') || 'none'}`, `Sentence openers that are gone: ${r.facts.check_dropped.join(', ') || 'none'}`);
  }
  return out.join('\n');
}

const opts = parseArgs(process.argv.slice(2));
if (opts.help) {
  process.stdout.write(`${HELP}\n`);
  process.exit(0);
}
const text = opts.text ?? (opts.file ? readInput(opts.file) : null);
if (text === null) die('give a file, "-" for stdin, or --text. Run --help.');
const result = analyse(text, opts);
if (opts.before) {
  const original = readInput(opts.before);
  const before = analyse(original, { ...opts, lang: opts.lang || result.lang });
  result.before = { score: before.score, band: before.band, counts: before.counts };
  result.change = result.score - before.score;
  result.facts = compareFacts(original, text);
  result.facts_ok = result.facts.added.length === 0;
}
process.stdout.write(opts.md ? `${markdown(result)}\n` : `${JSON.stringify(result, null, 2)}\n`);
