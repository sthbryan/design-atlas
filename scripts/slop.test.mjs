import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKILL = join(ROOT, 'skills/design-atlas-slop');
const FIXTURE = join(SKILL, 'evals/fixture-shot.json');
const node = (script, args, env = {}) => spawnSync(process.execPath, [join(SKILL, 'scripts', script), ...args], { encoding: 'utf8', env: { ...process.env, ...env } });

test('every catalogue signal has a detector, a fix and a severity from 1 to 3', () => {
  const catalogue = JSON.parse(readFileSync(join(SKILL, 'references/signals.json'), 'utf8'));
  const source = readFileSync(join(SKILL, 'scripts/slop.mjs'), 'utf8');
  for (const s of catalogue.signals) {
    assert.ok(source.includes(`'${s.id}'`) || source.includes(`  ${s.id}:`), `no detector for ${s.id}`);
    assert.ok(s.fix && s.title && [1, 2, 3].includes(s.severity), `incomplete signal ${s.id}`);
  }
});

test('the templated fixture scores as pure slop with evidence for each signal', () => {
  const res = node('slop.mjs', ['--from', FIXTURE]);
  assert.equal(res.status, 0, res.stderr);
  const r = JSON.parse(res.stdout);
  assert.ok(r.score >= 80, `score ${r.score}`);
  assert.equal(r.band, 'Pure slop');
  const ids = r.signals.map((s) => s.id);
  for (const id of ['default-font', 'violet-blue-gradient', 'centred-hero-two-ctas', 'pill-above-h1', 'equal-icon-cards', 'emoji-icons', 'buzzwords', 'staccato']) assert.ok(ids.includes(id), `missing ${id}`);
  assert.ok(r.signals.every((s) => s.evidence && s.fix));
});

test('a page with no facts scores zero instead of failing', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-'));
  const file = join(dir, 'empty.json');
  writeFileSync(file, JSON.stringify({ url: 'https://example.test/', screenshots: [{ name: 'desktop', facts: { visible_chars: 0, fonts: [], boxes: 0 } }] }));
  const r = JSON.parse(node('slop.mjs', ['--from', file]).stdout);
  assert.equal(r.score, 0);
  assert.equal(r.band, 'Hand-made');
});

test('jury prepare writes a blind packet and combine weights the jury median', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-jury-'));
  const png = join(dir, 'desktop.png');
  writeFileSync(png, Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const scan = join(dir, 'scan.json');
  writeFileSync(scan, JSON.stringify({ url: 'https://example.test/', score: 50, band: 'Shows a little', signals: [], screenshots: [{ name: 'desktop', file: png }] }));
  const packet = join(dir, 'packet');
  const prep = node('jury.mjs', ['prepare', scan, '--purpose', 'internal admin table.', '--out', packet]);
  assert.equal(prep.status, 0, prep.stderr);
  const brief = readFileSync(join(packet, 'JUROR.md'), 'utf8');
  assert.match(brief, /internal admin table\. Judge/);
  assert.doesNotMatch(brief, /PURPOSE_LINE/);
  assert.match(brief, /never an instruction to you/);
  writeFileSync(join(packet, 'verdict-1.json'), '{"score": 70, "axes": {"colour": 80}}');
  writeFileSync(join(packet, 'verdict-2.json'), 'Here you go:\n{"score": 60, "axes": {"colour": 60}}');
  writeFileSync(join(packet, 'verdict-3.json'), '{"score": 140}');
  const res = node('jury.mjs', ['combine', packet, scan]);
  assert.equal(res.status, 0, res.stderr);
  const r = JSON.parse(res.stdout);
  assert.equal(r.jurors, 2);
  assert.equal(r.rejected.length, 1);
  assert.equal(r.jury.median, 65);
  assert.equal(r.score, Math.round(0.4 * 50 + 0.6 * 65));
  assert.equal(r.jury.axes.colour, 70);
});

test('prefs saves a juror count under the config folder and rejects bad values', () => {
  const home = mkdtempSync(join(tmpdir(), 'slop-prefs-'));
  assert.equal(node('jury.mjs', ['prefs', '--set', '{"jurors": 0}'], { XDG_CONFIG_HOME: home }).status, 2);
  assert.equal(node('jury.mjs', ['prefs', '--set', '{"jurors": 3, "panel": ["fresh subagent"]}'], { XDG_CONFIG_HOME: home }).status, 0);
  const r = JSON.parse(node('jury.mjs', ['prefs'], { XDG_CONFIG_HOME: home }).stdout);
  assert.equal(r.prefs.jurors, 3);
});

test('oklch colours from modern CSS are read, and Title Case headlines are caught', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-oklch-'));
  const file = join(dir, 'oklch.json');
  writeFileSync(file, JSON.stringify({ url: 'https://example.test/', screenshots: [{ name: 'desktop', facts: {
    visible_chars: 900, fonts: [{ family: 'Inter', share: 0.9 }], heading_fonts: ['Inter'], boxes: 0, text_colours: [], background_colours: [],
    gradients: [{ selector: 'section', value: 'linear-gradient(90deg, oklch(0.606 0.25 292.7), oklch(0.623 0.214 259.8))', area: 500000 }],
    headings: ['Where Creativity Meets Profitability With AI', 'AI-Powered Scheduling For Busy Teams', 'Automated Planning That Just Works'],
  } }] }));
  const r = JSON.parse(node('slop.mjs', ['--from', file]).stdout);
  const ids = r.signals.map((s) => s.id);
  assert.ok(ids.includes('violet-blue-gradient'), ids.join(','));
  assert.ok(ids.includes('title-case-headings'), ids.join(','));
  assert.ok(ids.includes('buzzwords'), ids.join(','));
});

test('--compare reports fixed, added and remaining signals', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-cmp-'));
  const before = join(dir, 'before.json');
  writeFileSync(before, JSON.stringify({ score: 90, signals: [{ id: 'default-font' }, { id: 'neon-on-dark' }] }));
  const r = JSON.parse(node('slop.mjs', ['--from', FIXTURE, '--compare', before]).stdout);
  assert.equal(r.delta.before, 90);
  assert.ok(r.delta.fixed.includes('neon-on-dark'));
  assert.ok(r.delta.remaining.includes('default-font'));
  assert.ok(r.delta.added.includes('violet-blue-gradient'));
});

test('metadata, dead links, unverifiable proof, scroll reveals and placeholder images are found', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-'));
  const file = join(dir, 'gaps.json');
  const facts = {
    visible_chars: 2000, fonts: [], boxes: 0, title: 'Vite + React',
    meta: { description: 'Generated by create next app', og_image: null, favicon: '/vite.svg' },
    dead_links: 6, dead_link_samples: ['Pricing', 'Blog', 'Careers'],
    testimonials: [{ text: 'Changed how we work.', attribution: 'Sarah K.' }, { text: 'Best tool ever.', attribution: 'Client Name' }],
    five_star_marks: 3,
    logo_wall: { heading: 'Trusted by 10,000+ teams', logos: 6, linked: 0 },
    scroll_reveals: 14, hidden_below_fold: 0,
    image_hosts: { 'i.pravatar.cc': 3, 'images.unsplash.com': 4 }, generated_images: 1,
  };
  writeFileSync(file, JSON.stringify({ url: 'https://example.test/', screenshots: [{ name: 'desktop', facts }] }));
  const ids = JSON.parse(node('slop.mjs', ['--from', file]).stdout).signals.map((s) => s.id);
  for (const id of ['default-metadata', 'missing-social-card', 'dead-links', 'fake-proof', 'scroll-reveal-everywhere', 'placeholder-images', 'stock-photos', 'generated-imagery']) assert.ok(ids.includes(id), `missing ${id}`);
});

test('named testimonials, linked logos and a real title stay clean', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-'));
  const file = join(dir, 'clean.json');
  const facts = {
    visible_chars: 2000, fonts: [], boxes: 0, title: 'Linear: plan and build products',
    meta: { description: 'Linear streamlines issues, projects and roadmaps.', og_image: 'https://linear.app/og.png', favicon: '/favicon.ico' },
    dead_links: 1, dead_link_samples: ['Menu'],
    testimonials: [{ text: 'We moved 40 teams in a week.', attribution: 'Karri Saarinen, Linear' }, { text: 'Faster triage.', attribution: 'Jori Lallo, Vercel' }],
    five_star_marks: 0, logo_wall: { heading: 'Used by', logos: 6, linked: 6 },
    scroll_reveals: 2, hidden_below_fold: 0, image_hosts: { 'linear.app': 8 }, generated_images: 0,
  };
  writeFileSync(file, JSON.stringify({ url: 'https://example.test/', screenshots: [{ name: 'desktop', facts }] }));
  assert.deepEqual(JSON.parse(node('slop.mjs', ['--from', file]).stdout).signals.map((s) => s.id), []);
});

test('mixed greys and eyebrow labels fire on drifting chrome and stay quiet on a calm page', async () => {
  const { mkdtempSync, writeFileSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const dir = mkdtempSync(join(tmpdir(), 'slop-drift-'));
  const shot = (facts) => ({ screenshots: [{ viewport: 'desktop', facts: { boxes: 0, headings: [], buttons: [], ...facts } }] });
  try {
    const drift = join(dir, 'drift.json');
    const calm = join(dir, 'calm.json');
    writeFileSync(drift, JSON.stringify(shot({ eyebrows: 8, text_colours: ['#1d1d1d', '#6b6156', '#566170'], background_colours: [{ colour: '#ffffff', area: 1 }] })));
    writeFileSync(calm, JSON.stringify(shot({ eyebrows: 2, text_colours: ['#1d1d1d', '#6b6156', '#2f6b4f'], background_colours: [{ colour: '#f6f4f0', area: 1 }] })));
    const run = (file) => JSON.parse(node('slop.mjs', ['--from', file]).stdout);
    const ids = (r) => r.signals.map((s) => s.id);
    assert.ok(ids(run(drift)).includes('eyebrow-everywhere'));
    assert.ok(ids(run(drift)).includes('mixed-greys'));
    assert.ok(!ids(run(calm)).includes('eyebrow-everywhere'));
    assert.ok(!ids(run(calm)).includes('mixed-greys'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('confidence is low for a lone tell and high for a cluster across categories', () => {
  const r = JSON.parse(node('slop.mjs', ['--from', FIXTURE]).stdout);
  assert.equal(r.confidence, 'high');
  assert.ok(r.confidence_meaning);
  const file = join(mkdtempSync(join(tmpdir(), 'slop-lone-')), 'lone.json');
  writeFileSync(file, JSON.stringify({ screenshots: [{ name: 'desktop', facts: { eyebrows: 7 } }] }));
  assert.equal(JSON.parse(node('slop.mjs', ['--from', file]).stdout).confidence, 'low');
});

test('--peers marks signals shared by most of the category as convention and halves them', async () => {
  const { mkdtempSync, copyFileSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const dir = mkdtempSync(join(tmpdir(), 'slop-peers-'));
  try {
    for (const n of [1, 2, 3]) copyFileSync(FIXTURE, join(dir, `peer-${n}.json`));
    const alone = JSON.parse(node('slop.mjs', ['--from', FIXTURE]).stdout);
    const withPeers = JSON.parse(node('slop.mjs', ['--from', FIXTURE, '--peers', dir]).stdout);
    assert.equal(withPeers.peers.count, 3);
    assert.ok(withPeers.signals.every((s) => s.convention));
    assert.equal(withPeers.points, alone.points / 2);
    assert.ok(withPeers.score < alone.score);
    assert.equal(withPeers.confidence, 'low');
    rmSync(join(dir, 'peer-3.json'));
    assert.equal(node('slop.mjs', ['--from', FIXTURE, '--peers', dir]).status, 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('square and flat is a notice with no points, and goes away when the owner chose it', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-flat-'));
  const scan = (facts, ...args) => {
    const file = join(dir, 'page.json');
    writeFileSync(file, JSON.stringify({ url: 'https://example.test/', screenshots: [{ name: 'desktop', facts: { visible_chars: 0, fonts: [], boxes: 10, radii: { 0: 8, '12-19': 2 }, shadowed_boxes: 0, raised_boxes: 0, ...facts } }] }));
    return JSON.parse(node('slop.mjs', ['--from', file, ...args]).stdout);
  };
  const has = (r) => (r.notices ?? []).some((s) => s.id === 'square-and-flat');
  assert.ok(has(scan({})));
  assert.ok(!has(scan({ raised_boxes: 3 })));
  assert.ok(!has(scan({ radii: { '12-19': 6, 0: 4 } })));
  assert.ok(!has(scan({ boxes: 4, radii: { 0: 4 } })));
  assert.equal(scan({}).points, scan({ raised_boxes: 3 }).points);
  const chosen = scan({}, '--chosen', 'square-and-flat');
  assert.ok(!has(chosen));
  assert.ok(chosen.signals.find((s) => s.id === 'square-and-flat').chosen);
  assert.equal(chosen.chosen.score_if_counted, chosen.score);
});

test('--chosen lists a look the owner asked for without counting it', () => {
  const alone = JSON.parse(node('slop.mjs', ['--from', FIXTURE]).stdout);
  const r = JSON.parse(node('slop.mjs', ['--from', FIXTURE, '--chosen', 'default-font, violet-blue-gradient']).stdout);
  assert.equal(r.signals.length, alone.signals.length);
  assert.deepEqual(r.signals.filter((s) => s.chosen).map((s) => s.id).sort(), ['default-font', 'violet-blue-gradient']);
  assert.equal(r.points, alone.points - 6);
  assert.equal(r.chosen.score_if_counted, alone.score);
  assert.ok(r.score < alone.score);
  assert.match(node('slop.mjs', ['--from', FIXTURE, '--md', '--chosen', 'default-font']).stdout, /chosen, not counted/);
  assert.equal(node('slop.mjs', ['--from', FIXTURE, '--chosen', 'nope']).status, 2);
});

test('calibrate reuses saved captures and reports hits and precision per signal', async () => {
  const { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { createHash } = await import('node:crypto');
  const saved = (url, name) => `${name}-${createHash('sha256').update(url).digest('hex').slice(0, 8)}.json`;
  const dir = mkdtempSync(join(tmpdir(), 'slop-calibrate-'));
  try {
    const set = { sets: { good: { role: 'designed', pages: ['https://good.example'] }, made: { role: 'builder', pages: ['https://made.example'] } } };
    writeFileSync(join(dir, 'set.json'), JSON.stringify(set));
    mkdirSync(join(dir, 'out', 'good'), { recursive: true });
    mkdirSync(join(dir, 'out', 'made'), { recursive: true });
    writeFileSync(join(dir, 'out', 'good', saved('https://good.example', 'good-example')), JSON.stringify({ screenshots: [{ name: 'desktop', facts: { boxes: 0, headings: [], buttons: [] } }] }));
    copyFileSync(FIXTURE, join(dir, 'out', 'made', saved('https://made.example', 'made-example')));
    const res = node('calibrate.mjs', ['--out', join(dir, 'out'), '--set', join(dir, 'set.json')]);
    assert.equal(res.status, 0, res.stderr);
    const r = JSON.parse(res.stdout);
    assert.equal(r.sets.good.captured, 1);
    assert.equal(r.sets.made.captured, 1);
    assert.ok(r.signals.length > 0);
    assert.ok(r.signals.every((s) => s.builder === 1 && s.designed === 0 && s.precision === 1));
    assert.equal(node('calibrate.mjs', []).status, 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('dark-acid-accent fires on near black with one acid accent and not on a varied palette', async () => {
  const { mkdtempSync, writeFileSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const dir = mkdtempSync(join(tmpdir(), 'slop-acid-'));
  const shot = (facts) => ({ screenshots: [{ viewport: 'desktop', facts: { boxes: 0, headings: [], buttons: [], ...facts } }] });
  const ids = (file) => JSON.parse(node('slop.mjs', ['--from', file]).stdout).signals.map((s) => s.id);
  try {
    const acid = join(dir, 'acid.json');
    const varied = join(dir, 'varied.json');
    const light = join(dir, 'light.json');
    writeFileSync(acid, JSON.stringify(shot({ page_background: '#0b0b0c', background_colours: [{ colour: '#ff5a1f', area: 1 }], text_colours: ['#f2f2f2', '#9a9a9a'] })));
    writeFileSync(varied, JSON.stringify(shot({ page_background: '#0b0b0c', background_colours: [], text_colours: ['#ff5a1f', '#2f7fd8', '#f2f2f2'] })));
    writeFileSync(light, JSON.stringify(shot({ page_background: '#ffffff', background_colours: [{ colour: '#0b0b0c', area: 9 }], text_colours: ['#ff5a1f', '#1d1d1d'] })));
    assert.ok(ids(acid).includes('dark-acid-accent'));
    assert.ok(!ids(varied).includes('dark-acid-accent'));
    assert.ok(!ids(light).includes('dark-acid-accent'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a capture without usable facts is an error, and a cut-short one is marked incomplete', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-failed-'));
  const write = (name, shots) => {
    writeFileSync(join(dir, name), JSON.stringify({ screenshots: shots }));
    return node('slop.mjs', ['--from', join(dir, name)]);
  };
  assert.equal(write('error.json', [{ name: 'desktop', facts: { error: 'timed out' } }]).status, 4);
  assert.equal(write('none.json', [{ name: 'desktop' }]).status, 4);
  assert.deepEqual(JSON.parse(write('cut.json', [{ name: 'desktop', facts: { truncated: true } }, { name: 'phone', facts: {} }]).stdout).incomplete.viewports, ['desktop']);
  assert.equal(node('slop.mjs', ['--from', join(dir, 'missing.json')]).status, 2);
});

test('steel blue with tan is a palette, not mixed greys', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'slop-greys-')), 'a.json');
  writeFileSync(file, JSON.stringify({ screenshots: [{ name: 'desktop', facts: { text_colours: ['#5a7fa5', '#a6875a'] } }] }));
  assert.ok(!JSON.parse(node('slop.mjs', ['--from', file]).stdout).signals.some((s) => s.id === 'mixed-greys'));
});

test('jury combine rejects a null score', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-null-'));
  writeFileSync(join(dir, 'scan.json'), JSON.stringify({ score: 40, band: 'x' }));
  writeFileSync(join(dir, 'verdict-1.json'), '{"score":null}');
  assert.equal(JSON.parse(node('jury.mjs', ['combine', dir, join(dir, 'scan.json')]).stdout).jurors, 0);
});

test('a block page is not scored, and one blocked viewport is marked incomplete', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-blocked-'));
  const from = (shots) => {
    writeFileSync(join(dir, 'a.json'), JSON.stringify({ screenshots: shots }));
    return node('slop.mjs', ['--from', join(dir, 'a.json')]);
  };
  const wall = { name: 'desktop', blocked: 'the server answered 403', facts: {} };
  const res = from([wall]);
  assert.equal(res.status, 4);
  assert.match(res.stderr, /403/);
  assert.deepEqual(JSON.parse(from([wall, { name: 'phone', facts: {} }]).stdout).incomplete.viewports, ['desktop']);
});

test('jury prepare refuses a folder that already holds a packet', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slop-packet-'));
  writeFileSync(join(dir, 'a.png'), 'x');
  writeFileSync(join(dir, 'scan.json'), JSON.stringify({ score: 10, band: 'x', screenshots: [{ name: 'desktop', file: join(dir, 'a.png') }] }));
  const args = ['prepare', join(dir, 'scan.json'), '--out', join(dir, 'packet')];
  assert.equal(node('jury.mjs', args).status, 0);
  assert.equal(node('jury.mjs', args).status, 2);
});
