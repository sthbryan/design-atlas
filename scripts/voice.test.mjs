import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKILL = join(ROOT, 'skills/design-atlas-voice');
const fixture = (name) => join(SKILL, 'evals', name);
const run = (script, args) => spawnSync(process.execPath, [join(SKILL, 'scripts', script), ...args], { encoding: 'utf8' });
const scan = (args) => {
  const res = run('voice.mjs', args);
  assert.equal(res.status, 0, res.stderr);
  return JSON.parse(res.stdout);
};

test('every rule compiles for English and Spanish and carries a fix', () => {
  const catalogue = JSON.parse(readFileSync(join(SKILL, 'references/patterns.json'), 'utf8'));
  for (const r of catalogue.rules) {
    assert.ok(r.fix && r.title && r.weight > 0, `incomplete rule ${r.id}`);
    for (const lang of ['en', 'es']) assert.doesNotThrow(() => new RegExp(r[lang], 'giu'), `${r.id}.${lang}`);
  }
  for (const c of catalogue.counted) assert.ok(c.fix && c.title && c.weight > 0, `incomplete check ${c.id}`);
});

test('AI drafts score high and human copy scores low, in both languages', () => {
  const aiEn = scan([fixture('fixture-ai-en.md'), '--kind', 'marketing']);
  const aiEs = scan([fixture('fixture-ai-es.md'), '--kind', 'marketing']);
  assert.ok(aiEn.score >= 60, `ai-en ${aiEn.score}`);
  assert.ok(aiEs.score >= 60, `ai-es ${aiEs.score}`);
  assert.equal(aiEs.lang, 'es');
  for (const id of ['puffery', 'excitement', 'binary-contrast', 'em-dash', 'exclamation', 'bold-lead']) assert.ok(aiEn.counts[id], `ai-en missing ${id}`);
  for (const id of ['title-case-es', 'ai-vocabulary', 'condescension', 'binary-contrast']) assert.ok(aiEs.counts[id], `ai-es missing ${id}`);
  for (const name of ['fixture-human-en.md', 'fixture-human-es.md']) {
    const r = scan([fixture(name), '--kind', 'marketing']);
    assert.ok(r.score < 20, `${name} ${r.score}`);
    assert.equal(r.verdict, 'leave');
  }
});

test('short kinds are held to their length limits', () => {
  const long = scan(['--text', 'Please click here to successfully save all of your changes', '--kind', 'button']);
  assert.ok(long.counts['too-long'] && long.counts['ui-filler'] >= 3);
  const ok = scan(['--text', 'Save changes', '--kind', 'button']);
  assert.equal(ok.score, 0);
});

test('--before reports dropped and added facts', () => {
  const dir = mkdtempSync(join(tmpdir(), 'voice-'));
  const before = join(dir, 'before.md');
  const after = join(dir, 'after.md');
  writeFileSync(before, 'Ledger costs $12 a month and syncs with Stripe. Cancel within 30 days for a refund.');
  writeFileSync(after, 'Ledger costs $15 a month and syncs with Stripe and Xero.');
  const r = scan([after, '--before', before]);
  assert.ok(r.facts.dropped.includes('$12') && r.facts.dropped.includes('30 days'));
  assert.ok(r.facts.added.includes('$15') && r.facts.added.includes('Xero'));
  assert.equal(r.facts_ok, false);
  assert.ok(Number.isFinite(r.change));
});

test('code, URLs and quotes are not scored', () => {
  const r = scan(['--text', 'Run `seamless --robust` or read https://example.com/unlock-powerful-crucial. He said "we are thrilled to unlock this".']);
  assert.equal(r.hits.length, 0);
});

test('brand names, HTML comments and linked list separators are not tells', () => {
  const r = scan(['--text', 'We compared Streamline with Figma.\n<!-- atlas:sources:start -->\n- [Footer Design](../sites/footer-design.md) — footers by look.']);
  assert.equal(r.hits.length, 0, JSON.stringify(r.hits));
});

test('jury prepare hides which text is the rewrite and combine reads the key', () => {
  const dir = mkdtempSync(join(tmpdir(), 'voice-jury-'));
  const packet = join(dir, 'packet');
  const prep = run('jury.mjs', ['prepare', fixture('fixture-human-en.md'), '--before', fixture('fixture-ai-en.md'), '--purpose', 'team leads comparing tools', '--out', packet]);
  assert.equal(prep.status, 0, prep.stderr);
  const { key } = JSON.parse(prep.stdout);
  assert.deepEqual(readdirSync(packet).sort(), ['A.txt', 'B.txt', 'JUROR.md']);
  assert.match(readFileSync(join(packet, 'JUROR.md'), 'utf8'), /team leads comparing tools/);
  const rewrite = JSON.parse(readFileSync(key, 'utf8')).rewrite;
  const original = rewrite === 'A' ? 'B' : 'A';
  const verdict = (r, o) => JSON.stringify({ texts: { [rewrite]: { score: r, axes: { plain: 5 } }, [original]: { score: o } }, prefer: rewrite });
  writeFileSync(join(packet, 'verdict-1.json'), verdict(10, 90));
  writeFileSync(join(packet, 'verdict-2.json'), `Sure:\n${verdict(20, 80)}`);
  writeFileSync(join(packet, 'verdict-3.json'), '{"texts": {"A": {"score": 140}}}');
  const scanFile = join(dir, 'scan.json');
  writeFileSync(scanFile, run('voice.mjs', [fixture('fixture-human-en.md'), '--before', fixture('fixture-ai-en.md')]).stdout);
  const res = run('jury.mjs', ['combine', packet, scanFile, '--key', key]);
  assert.equal(res.status, 0, res.stderr);
  const r = JSON.parse(res.stdout);
  assert.equal(r.jurors, 2);
  assert.equal(r.rejected.length, 1);
  assert.equal(r.jury.median, 15);
  assert.equal(r.jury.rewrite_preferred, '2 of 2');
  assert.equal(r.score, Math.round(0.4 * r.mechanical.score + 0.6 * 15));
});

test('unnamed experts and studies count as borrowed authority in both languages', () => {
  const dir = mkdtempSync(join(tmpdir(), 'voice-authority-'));
  try {
    const en = join(dir, 'en.md');
    const es = join(dir, 'es.md');
    writeFileSync(en, 'Experts say the new export saves an hour a week. Studies show teams like it.\n');
    writeFileSync(es, 'Los expertos coinciden en que la nueva exportación ahorra una hora a la semana. Según expertos, funciona.\n');
    assert.ok(scan([en]).counts['borrowed-authority'] >= 2);
    assert.ok(scan([es, '--lang', 'es']).counts['borrowed-authority'] >= 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a new name that opens a sentence is listed to check and a moved name is not dropped', () => {
  const dir = mkdtempSync(join(tmpdir(), 'voice-openers-'));
  const before = join(dir, 'before.md');
  const after = join(dir, 'after.md');
  writeFileSync(before, 'We handle refunds. The export goes to Xero every night.');
  writeFileSync(after, 'Stripe handles refunds. Xero gets the export every night.');
  const r = scan([after, '--before', before]);
  assert.deepEqual(r.facts.check, ['Stripe']);
  assert.ok(!r.facts.dropped.includes('Xero'));
});

test('combine rejects a null score and a two-text packet without its key', () => {
  const dir = mkdtempSync(join(tmpdir(), 'voice-key-missing-'));
  const scanFile = join(dir, 'scan.json');
  writeFileSync(scanFile, JSON.stringify({ score: 40, band: 'x' }));
  writeFileSync(join(dir, 'A.txt'), 'a');
  writeFileSync(join(dir, 'verdict-1.json'), '{"texts":{"A":{"score":null}}}');
  const r = JSON.parse(run('jury.mjs', ['combine', dir, scanFile]).stdout);
  assert.equal(r.jurors, 0);
  assert.equal(r.score, 40);
  writeFileSync(join(dir, 'B.txt'), 'b');
  assert.equal(run('jury.mjs', ['combine', dir, scanFile]).status, 2);
});

test('facts cover units, possessives, headings and lost openers, and ignore Markdown link syntax', () => {
  const dir = mkdtempSync(join(tmpdir(), 'voice-facts-'));
  const compare = (before, after) => {
    writeFileSync(join(dir, 'b.md'), before);
    writeFileSync(join(dir, 'a.md'), after);
    return scan([join(dir, 'a.md'), '--before', join(dir, 'b.md')]);
  };
  const units = compare('Refunds take 30 days. The trial lasts 2 weeks.', 'Refunds take 30 hours. The trial lasts 2 months.');
  assert.deepEqual(units.facts.added, ['30 hours', '2 months']);
  assert.deepEqual(units.facts.dropped, ['30 days', '2 weeks']);
  assert.equal(compare('A 30-day trial. Tres meses, 3 meses.', 'A trial of 30 days. Son 3 mes.').facts_ok, true);
  assert.deepEqual(compare('It syncs nightly.', "It reads Xero's export nightly.").facts.added, ['Xero']);
  assert.ok(compare('It syncs nightly.', '# Now with Xero\n\nIt syncs nightly.').facts.check.includes('Xero'));
  assert.deepEqual(compare('It syncs. Acme covers the fee.', 'It syncs. We cover the fee.').facts.check_dropped, ['Acme']);
  assert.equal(compare('Read https://example.com/docs for more.', 'Read [the docs](https://example.com/docs) for more.').facts_ok, true);
});

test('legal marks, arrows and Windows line endings are not tells', () => {
  assert.deepEqual(scan(['--text', '© 2026 Ledger. Ledger™ and Stripe® are trademarks. Open the docs ↗']).hits, []);
  assert.equal(scan(['--text', 'Shipped 🚀']).counts.emoji, 1);
  const file = join(mkdtempSync(join(tmpdir(), 'voice-crlf-')), 'a.md');
  writeFileSync(file, '---\r\ntitle: seamless powerful\r\n---\r\nInvoices go out on the first.\r\n');
  assert.deepEqual(scan([file]).hits, []);
});

test('a jury packet is never reused, and the purpose is copied as written', () => {
  const dir = mkdtempSync(join(tmpdir(), 'voice-packet-'));
  writeFileSync(join(dir, 'a.md'), 'Invoices go out on the first.');
  const packet = join(dir, 'packet');
  assert.equal(run('jury.mjs', ['prepare', join(dir, 'a.md'), '--out', packet, '--purpose', 'costs $$$ and "$&"']).status, 0);
  assert.ok(readFileSync(join(packet, 'JUROR.md'), 'utf8').includes('costs $$$ and "$&"'));
  assert.equal(run('jury.mjs', ['prepare', join(dir, 'a.md'), '--out', packet]).status, 2);
  assert.equal(run('jury.mjs', ['combine', join(dir, 'missing'), join(dir, 'a.md')]).status, 2);
  assert.equal(run('jury.mjs', ['prefs', '--set', 'null']).status, 2);
});

test('an HTML file is judged by its visible words, not its code', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'voice-html-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const page = (body) => `<!doctype html><html><head><title>Repairs</title><style>.a { color: red !important }</style></head><body>${body}<script>if (!ready && a > 1) seamless();</script></body></html>`;
  writeFileSync(join(dir, 'a.html'), page('<h1>Bring the bike in</h1><p>We fix it by <b>Friday</b>, or you don&rsquo;t pay &pound;35.</p><img src="x.png" alt="Unlock a seamless ride"><ul><li>Open<li>Closed Sunday</ul>'));
  const r = scan([join(dir, 'a.html'), '--kind', 'marketing']);
  assert.equal(r.counts.exclamation, undefined);
  assert.equal(r.stats.words, 22);
  assert.ok(r.hits.length && r.hits.every((h) => /seamless|unlock/i.test(h.match)), JSON.stringify(r.hits));
  writeFileSync(join(dir, 'b.html'), page('<h1>Bring the bike in</h1><p>We fix it by <b>Monday</b>, or you don&rsquo;t pay &pound;35.</p>'));
  const { facts } = scan([join(dir, 'b.html'), '--before', join(dir, 'a.html')]);
  assert.ok(facts.added.includes('Monday') && !facts.dropped.some((f) => f.includes('35')), JSON.stringify(facts));
  const packet = join(dir, 'packet');
  assert.equal(run('jury.mjs', ['prepare', join(dir, 'b.html'), '--out', packet]).status, 0);
  assert.doesNotMatch(readFileSync(join(packet, 'A.txt'), 'utf8'), /[<>{}]|ready/);
});
