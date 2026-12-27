import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildCorpus, planQuery, prepareSynonyms, rank, sectionsOf, stem, tokenize } from '../skills/design-atlas-research/scripts/search.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const QUERY = join(ROOT, 'skills/design-atlas-research/scripts/query.mjs');
const SYNONYMS = join(ROOT, 'skills/design-atlas-research/references/synonyms.json');
const SECTION_KEYS = ['What it is', 'When to open it', 'Most useful', 'Using it with agents', 'Watch out for', 'Reusable ideas'];

function run(...args) {
  const res = spawnSync(process.execPath, [QUERY, '--atlas', ROOT, '--offline', ...args], { encoding: 'utf8' });
  return { code: res.status, stderr: res.stderr, out: res.stdout ? JSON.parse(res.stdout) : null };
}

const CASES = [
  { query: 'animated icons for React I can ship commercially', top: ['heroicons-animated'], within: 4, autoFilter: '--licence ship' },
  { query: 'pricing page inspiration', anyOf: ['saasframe', 'saaspo', 'cta-gallery', 'saasinterface'] },
  { query: 'shdcn charts', first: 'evil-charts', corrected: 'shdcn→shadcn' },
  { query: 'lotie loaders', present: ['lottiefiles'], corrected: 'lotie→lottie' },
  { query: 'spinner', top: ['loading-dev', 'circle-loaders'] },
  { query: 'oklch palette with dark mode tokens', first: 'ramps' },
  { query: 'learn glsl shaders', top: ['book-of-shaders', 'shaderfrog'] },
  { query: 'ui sound effects', top: ['nexus-ui'], within: 5, anyOf: ['soundcn', 'uisfx', 'web-kits-audio', 'cuelume'] },
  { query: '404 page ideas', first: '404s' },
  { query: 'footer inspiration', first: 'footer-design' },
  { query: 'animated number counter', top: ['number-flow', 'rolling-number'], within: 5 },
  { query: 'accessibility audit skill', first: 'chrome-devtools-mcp', top: ['ui-skills'], within: 2 },
  { query: 'easing curves', top: ['easing-wizard', 'epic-easing'], within: 2 },
  { query: 'react three fiber helpers', top: ['drei', 'react-three-fiber'] },
];

for (const c of CASES) {
  test(`search: ${c.query}`, () => {
    const { code, out } = run('--search', c.query);
    assert.equal(code, 0);
    const slugs = out.sites.map((s) => s.slug);
    const top = slugs.slice(0, c.within ?? 3);
    for (const slug of c.top ?? []) assert.ok(top.includes(slug), `${slug} not in top ${c.within ?? 3}: ${top.join(', ')}`);
    if (c.first) assert.equal(slugs[0], c.first, `top 3: ${top.join(', ')}`);
    if (c.anyOf) assert.ok(c.anyOf.some((s) => top.includes(s)), `none of ${c.anyOf.join(', ')} in top 3: ${top.join(', ')}`);
    if (c.present) for (const slug of c.present) assert.ok(slugs.includes(slug), `${slug} not in results: ${slugs.slice(0, 8).join(', ')}`);
    if (c.corrected) assert.ok(out.search.corrected.includes(c.corrected), `corrected: ${out.search.corrected.join(', ')}`);
    if (c.suggest) assert.ok(out.search.suggest?.includes(c.suggest));
    if (c.autoFilter) assert.ok(out.search.auto_filters?.includes(c.autoFilter), JSON.stringify(out.search.auto_filters));
    const scores = out.sites.map((s) => s.score);
    assert.deepEqual(scores, [...scores].sort((a, b) => b - a));
    for (const row of out.sites) assert.ok(Object.keys(row.match).length > 0);
  });
}

test('filters apply before ranking', () => {
  const { code, out } = run('--search', 'icons', '--licence', 'ship', '--agent', 'any', '--limit', '50');
  assert.equal(code, 0);
  const ship = ['public-domain', 'open-source-permissive', 'cc-attribution'];
  for (const row of out.sites) {
    assert.ok(ship.includes(row.licence_class), row.slug);
    assert.ok(row.agent.length > 0, row.slug);
  }
});

test('empty comma-separated filter values are rejected', () => {
  for (const args of [['--topic', ','], ['--type', 'gallery,,website'], ['--agent', '']]) {
    const res = spawnSync(process.execPath, [QUERY, '--atlas', ROOT, '--offline', ...args], { encoding: 'utf8' });
    assert.equal(res.status, 2, args.join(' '));
    assert.match(res.stderr, /values must not be empty/);
  }
});

test('stale sites stay in the results', () => {
  const { code, out } = run('--search', 'icons', '--status', 'stale');
  assert.equal(code, 0);
  assert.ok(out.sites.length > 0);
  for (const row of out.sites) assert.equal(row.status, 'stale');
});

test('visual-style searches ignore generic framing words and rank style galleries', () => {
  const { code, out } = run('--search', 'brutalist website design');
  assert.equal(code, 0);
  assert.ok(out.search.terms.includes('brutalist'));
  assert.ok(!out.search.terms.includes('websit'));
  assert.ok(!out.search.terms.includes('design'));
  const top5 = out.sites.slice(0, 5);
  const styleGalleries = top5.filter((s) => s.type === 'gallery' && (s.topics ?? []).includes('typography-and-styles'));
  assert.ok(styleGalleries.length >= 2, `expected >=2 style galleries in top 5, got ${styleGalleries.length}: ${top5.map((s) => s.slug).join(', ')}`);
});

test('Spanish brutalismo finds the same visual-style references without fuzzy correction', () => {
  const { code, out } = run('--search', 'brutalismo');
  assert.equal(code, 0);
  assert.deepEqual(out.search.corrected, []);
  assert.ok(out.search.expanded.includes('neobrutalism'));
  const top5 = out.sites.slice(0, 5);
  assert.ok(top5.some((s) => s.type === 'gallery' && (s.topics ?? []).includes('typography-and-styles')),
    `no style gallery in top 5: ${top5.map((s) => s.slug).join(', ')}`);
});

test('other named styles also prioritize style-focused galleries', () => {
  const { code, out } = run('--search', 'editorial website design');
  assert.equal(code, 0);
  assert.deepEqual(out.search.terms, ['editorial']);
  assert.ok(out.sites.slice(0, 3).some((site) => site.type === 'gallery' && site.topics.includes('typography-and-styles')));
});

test('uncommon style searches keep style galleries and references near the top', () => {
  const cases = [
    ['acid graphics', 'rave'],
    ['frutiger aero', 'skeuomorphic'],
    ['bauhaus', 'modernist'],
    ['y2k', 'retro'],
    ['brutalismo', 'neobrutalism'],
    ['vaporwave', 'glitch'],
    ['swiss punk', 'zine'],
    ['neobrutalism', 'brutalist'],
    ['geocities', 'retro'],
    ['glassmorphism', 'glass'],
  ];
  for (const [query, term] of cases) {
    const { code, out } = run('--search', query);
    assert.equal(code, 0, query);
    assert.ok(out.search.expanded.includes(term), `${query}: expected ${term} in expanded: ${out.search.expanded.join(', ')}`);
    assert.deepEqual(out.search.corrected, [], query);
    const top5 = out.sites.slice(0, 5);
    const styleRefs = top5.filter((s) => ['gallery', 'directory'].includes(s.type) && (s.topics ?? []).includes('typography-and-styles'));
    assert.ok(styleRefs.length >= 2, `${query}: expected at least 2 style galleries or directories in top 5, got ${top5.map((s) => s.slug).join(', ')}`);
  }
});

test('second batch of uncommon styles ranks style references and avoids wrong corrections', () => {
  const cases = [
    { query: 'memphis design', top: ['memphis-milano'], styleRefs: 2 },
    { query: 'solarpunk', first: 'terranil', expanded: ['eco'] },
    { query: 'steampunk', expanded: ['dieselpunk'], top: ['metropius'], styleRefs: 2 },
    { query: 'art deco', terms: ['deco'], expanded: ['ornamental'], top: ['poklonnaya9', 'metropius'], styleRefs: 2 },
    { query: 'mid-century modern', styleRefs: 2 },
    { query: 'synthwave', expanded: ['neon'], top: ['neon-museum', 'neocities', 'retrowave'], styleRefs: 2 },
    { query: 'risograph', expanded: ['riso'], styleRefs: 2 },
    { query: 'maximalism', expanded: ['bold'], top: ['memphis-milano'], styleRefs: 1 },
    { query: 'pixel art', terms: ['pixel'], expanded: ['retro'], styleRefs: 2 },
    { query: 'skeuomorphism', expanded: ['skeuomorphic'], top: ['frutiger-aero-archive'], styleRefs: 2 },
  ];
  for (const c of cases) {
    const { code, out } = run('--search', c.query);
    assert.equal(code, 0, c.query);
    assert.deepEqual(out.search.corrected, [], c.query);
    if (c.terms) assert.deepEqual(out.search.terms, c.terms, c.query);
    for (const term of c.expanded ?? []) assert.ok(out.search.expanded.includes(term), `${c.query}: expected ${term} in expanded: ${out.search.expanded.join(', ')}`);
    if (c.first) assert.equal(out.sites[0].slug, c.first, c.query);
    const top5 = out.sites.slice(0, 5);
    for (const slug of c.top ?? []) assert.ok(top5.some((s) => s.slug === slug), `${c.query}: ${slug} not in top 5: ${top5.map((s) => s.slug).join(', ')}`);
    const styleRefs = top5.filter((s) => ['gallery', 'directory'].includes(s.type) && (s.topics ?? []).includes('typography-and-styles'));
    assert.ok(styleRefs.length >= (c.styleRefs ?? 0), `${c.query}: expected at least ${c.styleRefs} style galleries or directories in top 5, got ${top5.map((s) => s.slug).join(', ')}`);
  }
});

test('third batch of uncommon styles ranks style references and avoids wrong corrections', () => {
  const cases = [
    { query: 'glassmorphism', expanded: ['glass'], top: ['a-fresh', 'saved', 'ui-style-guide'], styleRefs: 2 },
    { query: 'claymorphism', expanded: ['clay', 'soft'], top: ['typeui'], styleRefs: 2 },
    { query: 'brutalismo', expanded: ['neobrutalism'], top: ['curated-design', 'brutalist-garden'], styleRefs: 2 },
    { query: 'y2k', expanded: ['retro'], top: ['cari', 'neocities', 'frutiger-aero-archive'], styleRefs: 2 },
    { query: 'vaporwave', expanded: ['y2k'], top: ['neocities', 'cari', 'webdesign-museum'], styleRefs: 2 },
    { query: 'cottagecore', expanded: ['cozy'], top: ['aesthetics-wiki', 'gildedbog'], styleRefs: 0 },
    { query: 'caustic', expanded: ['refraction'], top: ['neon-museum', 'design-sorcery'], styleRefs: 2 },
    { query: 'wabi-sabi', terms: ['wabi', 'sabi'], expanded: ['zen'], styleRefs: 0 },
    { query: 'kawaii', expanded: ['pastel'], top: ['japan-web-design', 'web-design-clip'], styleRefs: 2 },
  ];
  for (const c of cases) {
    const { code, out } = run('--search', c.query);
    assert.equal(code, 0, c.query);
    assert.deepEqual(out.search.corrected, [], c.query);
    if (c.terms) assert.deepEqual(out.search.terms, c.terms, c.query);
    for (const term of c.expanded ?? []) assert.ok(out.search.expanded.includes(term), `${c.query}: expected ${term} in expanded: ${out.search.expanded.join(', ')}`);
    if (c.first) assert.equal(out.sites[0].slug, c.first, c.query);
    const top5 = out.sites.slice(0, 5);
    for (const slug of c.top ?? []) assert.ok(top5.some((s) => s.slug === slug), `${c.query}: ${slug} not in top 5: ${top5.map((s) => s.slug).join(', ')}`);
    const styleRefs = top5.filter((s) => ['gallery', 'directory'].includes(s.type) && (s.topics ?? []).includes('typography-and-styles'));
    assert.ok(styleRefs.length >= (c.styleRefs ?? 0), `${c.query}: expected at least ${c.styleRefs} style galleries or directories in top 5, got ${top5.map((s) => s.slug).join(', ')}`);
  }
});

test('style queries keep style references ahead of pages that only mention a generic synonym', () => {
  const raw = JSON.parse(readFileSync(SYNONYMS, 'utf8'));
  const synonyms = prepareSynonyms(raw);
  const body = (text) => `## What it is\n\n${text}\n\n## When to open it\n\nx\n\n## Most useful\n\nx\n\n## Using it with agents\n\nx\n\n## Watch out for\n\nx\n\n## Reusable ideas\n\nx\n`;
  const site = (slug, title, description, text, extra = {}) => ({
    slug, title, description, type: 'website', formats: '', topics: [], verdict: 'useful', pricing: 'free',
    licence: '', licence_class: 'not-stated', reviewed: '2026-12-24', status: 'active', agent: [], role: 'reference',
    ...extra,
  });
  const sites = [
    site('deco-gallery', 'Deco Archive', 'A gallery of Art Deco posters.', 'Art deco ornament and deco patterns.', { type: 'gallery', role: 'finder', topics: ['typography-and-styles'] }),
    site('geo-gallery', 'Geometry Archive', 'A gallery of geometric posters and patterns.', 'Geometric shapes and geometric grids in every poster.', { type: 'gallery', role: 'finder', topics: ['typography-and-styles'] }),
    site('ornament-directory', 'Ornament Index', 'A directory of ornamental lettering and patterns.', 'Ornamental borders and vintage ornament.', { type: 'directory', role: 'finder', topics: ['typography-and-styles'] }),
    site('gold-decoy', 'Gold Star Awards', 'A gold-star awards site with gold badges and gold trim.', 'Gold trophies and gold prizes for every winner.', { topics: ['typography-and-styles'] }),
  ];
  const corpus = buildCorpus(sites, []);
  const plan = planQuery('art deco', corpus, synonyms);
  const ranked = rank(sites, plan, corpus);
  const order = ranked.map((r) => r.site.slug);
  assert.ok(order.indexOf('geo-gallery') < order.indexOf('gold-decoy'), order.join(', '));
  assert.ok(order.indexOf('ornament-directory') < order.indexOf('gold-decoy'), order.join(', '));
  const decoy = ranked.find((r) => r.site.slug === 'gold-decoy');
  assert.ok(decoy.match.gold, 'the decoy should match the gold synonym');
  assert.equal(decoy.explain.terms.find((t) => t.counted).weight, 0.4);
  const gallery = ranked.find((r) => r.site.slug === 'geo-gallery');
  assert.equal(gallery.explain.terms.find((t) => t.counted).weight, 0.8);
});

test('styles without real coverage warn and list style sources', () => {
  const cases = [
    { query: 'afrofuturism', exact: 0, code: 0 },
    { query: 'solarpunk', exact: 1, code: 0 },
    { query: 'wabi-sabi', exact: 0, code: 0 },
  ];
  for (const c of cases) {
    const { code, out, stderr } = run('--search', c.query);
    assert.equal(code, c.code, c.query);
    assert.deepEqual(out.search.corrected, [], c.query);
    assert.equal(out.search.coverage?.level, 'limited', c.query);
    assert.equal(out.search.coverage?.exact, c.exact, c.query);
    assert.ok(out.search.style_sources?.includes('aesthetics-wiki'), c.query);
    assert.ok(out.search.style_sources?.includes('internet-aesthetics'), c.query);
    assert.match(stderr, /limited style coverage/, c.query);
  }
  const afro = run('--search', 'afrofuturism');
  assert.ok(afro.out.search.expanded.includes('futuristic'), afro.out.search.expanded.join(', '));
  const covered = run('--search', 'brutalism');
  assert.equal(covered.out.search.coverage, undefined);
  assert.doesNotMatch(covered.stderr, /limited style coverage/);
});

test('resource-type searches promote their own libraries and Spanish words are not corrected', () => {
  const cases = [
    { query: 'font library free for branding', expanded: ['typefac'], top: ['font-squirrel', 'font-library'], type: 'font-library' },
    { query: 'fuentes gratis', expanded: ['font'], top: ['collletttivo'], type: 'font-library' },
    { query: 'iconos gratis', expanded: ['icon'], top: ['trazo', 'ikonik'], type: 'icon-library' },
    { query: 'clay icons', top: ['mx-icons', '3dicons'], type: 'icon-library' },
  ];
  for (const c of cases) {
    const { code, out } = run('--search', c.query);
    assert.equal(code, 0, c.query);
    assert.deepEqual(out.search.corrected, [], c.query);
    for (const term of c.expanded ?? []) assert.ok(out.search.expanded.includes(term), `${c.query}: expected ${term} in expanded: ${out.search.expanded.join(', ')}`);
    const top5 = out.sites.slice(0, 5);
    for (const slug of c.top) assert.ok(top5.some((s) => s.slug === slug), `${c.query}: ${slug} not in top 5: ${top5.map((s) => s.slug).join(', ')}`);
    assert.ok(top5.slice(0, 3).every((s) => s.type === c.type), `${c.query}: expected ${c.type} in top 3: ${top5.map((s) => `${s.slug}[${s.type}]`).join(', ')}`);
  }
  const mcp = run('--search', 'mcp server for figma');
  assert.equal(mcp.code, 0);
  assert.ok(mcp.out.search.suggest?.includes('--agent mcp'), JSON.stringify(mcp.out.search.suggest));
});

test('licence and price words in a search apply their filter unless told not to', () => {
  const free = run('--search', 'free icons', '--limit', '50');
  assert.equal(free.code, 0);
  assert.deepEqual(free.out.search.auto_filters, ['--pricing free,freemium']);
  assert.ok(!free.out.search.suggest?.includes('--pricing free,freemium'));
  assert.ok(free.out.sites.length > 0);
  for (const row of free.out.sites) assert.ok(['free', 'freemium'].includes(row.pricing), `${row.slug}: ${row.pricing}`);
  const ship = run('--search', 'animated icons for React I can ship commercially', '--limit', '50');
  assert.equal(ship.code, 0);
  assert.deepEqual(ship.out.search.auto_filters, ['--licence ship']);
  const shippable = ['public-domain', 'open-source-permissive', 'cc-attribution'];
  for (const row of ship.out.sites) assert.ok(shippable.includes(row.licence_class), `${row.slug}: ${row.licence_class}`);
  const off = run('--search', 'free icons', '--no-auto-filter');
  assert.equal(off.code, 0);
  assert.equal(off.out.search.auto_filters, undefined);
  assert.ok(off.out.search.suggest?.includes('--pricing free,freemium'));
  assert.ok(off.out.total > free.out.total, `${off.out.total} vs ${free.out.total}`);
  const explicit = run('--search', 'free icons', '--pricing', 'paid', '--limit', '50');
  assert.equal(explicit.code, 0);
  assert.equal(explicit.out.search.auto_filters, undefined);
  for (const row of explicit.out.sites) assert.equal(row.pricing, 'paid', row.slug);
});

test('frequent Spanish queries expand to atlas terms and are never corrected', () => {
  const cases = [
    ['fuentes', ['font', 'typefac']],
    ['iconos', ['icon', 'svg']],
    ['animaciones', ['animat', 'transition']],
    ['cargadores', ['loader', 'load', 'spinner']],
    ['bordes', ['border', 'radius', 'outlin']],
    ['sombras', ['shadow', 'depth', 'elevat']],
    ['botones', ['button']],
    ['tarjetas', ['card']],
    ['formularios', ['form', 'input', 'field', 'validat']],
    ['graficos', ['chart', 'data', 'viz', 'graph']],
    ['maquetas', ['mockup', 'templat']],
    ['revistas', ['magazin', 'editorial', 'print']],
    ['pegatinas', ['sticker', 'icon']],
    ['presentaciones', ['presentat', 'slid', 'deck']],
    ['correo', ['email', 'newsletter', 'mail']],
    ['musica', ['music', 'sound', 'audio']],
    ['paletas', ['palett', 'color']],
    ['degradados', ['gradient', 'background', 'color']],
    ['accesibilidad', ['accessibility', 'a11y', 'wcag', 'aria']],
    ['navegacion', ['navigat', 'menu', 'nav']],
    ['pie de pagina', ['footer', 'navigat']],
    ['modo oscuro', ['them', 'dark', 'mode']],
    ['colores de marca', ['palett', 'logo', 'identity']],
    ['iconos animados', ['icon', 'svg', 'animat']],
    ['codigo abierto', ['ship']],
    ['inicio de sesion', ['login', 'auth', 'session', 'form']],
    ['sistema de diseno', ['system', 'graphic', 'token', 'guidelin']],
    ['galeria de inspiracion', ['showcas']],
    ['tarjetas de precios', ['card', 'pric', 'plan', 'tier']],
    ['pagina de inicio', ['hero', 'homepag']],
  ];
  for (const [query, terms] of cases) {
    const { code, out } = run('--search', query);
    assert.equal(code, 0, query);
    assert.deepEqual(out.search.corrected, [], `${query}: ${out.search.corrected.join(', ')}`);
    assert.deepEqual(out.search.unmatched, [], `${query}: ${out.search.unmatched.join(', ')}`);
    for (const term of terms) assert.ok(out.search.expanded.includes(term), `${query}: expected ${term} in expanded: ${out.search.expanded.join(', ')}`);
  }
  for (const [query, corrected] of [['diseño minimalista', 'minimal'], ['estilo brutalista', 'brutalism'], ['paginas web', null]]) {
    const { code, out } = run('--search', query);
    assert.equal(code, 0, query);
    assert.deepEqual(out.search.corrected, [], query);
    if (corrected) assert.ok(out.search.expanded.includes(corrected), `${query}: ${out.search.expanded.join(', ')}`);
  }
});

test('an MCP query boosts sites with an MCP channel and still suggests the filter', () => {
  const { code, out } = run('--search', 'design system mcp');
  assert.equal(code, 0);
  assert.ok(out.search.suggest?.includes('--agent mcp'), JSON.stringify(out.search.suggest));
  const top = out.sites.slice(0, 3);
  assert.ok(top.every((s) => (s.agent ?? []).includes('mcp')),
    top.map((s) => `${s.slug}[${(s.agent ?? []).join(',')}]`).join(', '));
  const filtered = run('--search', 'design system mcp', '--agent', 'mcp', '--limit', '50');
  assert.equal(filtered.code, 0);
  assert.equal(filtered.out.search.suggest, undefined);
  for (const row of filtered.out.sites) assert.ok(row.agent.includes('mcp'), row.slug);
});

test('page-section synonyms point at page-sections instead of removed hubs', () => {
  const raw = JSON.parse(readFileSync(SYNONYMS, 'utf8'));
  const removed = new Set(['cta', 'footers', 'error-pages']);
  for (const [key, values] of Object.entries(raw.synonyms)) {
    for (const value of values) assert.ok(!removed.has(value), `${key} still points at removed hub: ${value}`);
  }
  for (const key of ['cta', 'footer', 'error page', '404', 'pricing page', 'pie de pagina']) {
    assert.ok(raw.synonyms[key]?.includes('page-sections'), `${key} does not point at page-sections`);
  }
  for (const query of ['cta', 'footers', 'error pages', '404']) {
    const { code, out } = run('--search', query, '--limit', '10');
    assert.equal(code, 0, query);
    const top5 = out.sites.slice(0, 5);
    assert.ok(top5.some((s) => (s.topics ?? []).includes('page-sections')),
      `${query}: no page-sections site in top 5: ${top5.map((s) => s.slug).join(', ')}`);
  }
});

test('--explain shows base score, terms, synonyms, auto filters and boosts', () => {
  const plain = run('--search', 'free icons');
  assert.equal(plain.code, 0);
  for (const row of plain.out.sites) assert.equal(row.explain, undefined);

  const free = run('--search', 'free icons', '--explain', '--limit', '5');
  assert.equal(free.code, 0);
  for (const row of free.out.sites) {
    const { base, boosts, terms, auto_filters: auto } = row.explain;
    assert.deepEqual(auto, ['--pricing free,freemium']);
    assert.ok(terms.length > 0, row.slug);
    assert.ok(terms.some((t) => t.counted), row.slug);
    for (const t of terms) {
      assert.ok(['query', 'synonym', 'typo'].includes(t.via), `${row.slug}: ${t.term} via ${t.via}`);
      assert.ok(t.fields.length > 0, `${row.slug}: ${t.term} has no fields`);
      assert.ok(t.weight > 0 && t.score > 0, `${row.slug}: ${JSON.stringify(t)}`);
    }
    assert.ok(terms.some((t) => t.via === 'query'), row.slug);
    assert.ok(terms.some((t) => t.via === 'synonym'), row.slug);
    const factor = Object.values(boosts).reduce((a, b) => a * b, 1);
    assert.ok(Math.abs(base * factor - row.score) < 0.05, `${row.slug}: ${base} * ${factor} != ${row.score}`);
    assert.equal(boosts.type, 1.6, row.slug);
  }
  const off = run('--search', 'free icons', '--explain', '--no-auto-filter', '--limit', '3');
  assert.equal(off.code, 0);
  for (const row of off.out.sites) assert.equal(row.explain.auto_filters, undefined);

  const mcp = run('--search', 'design system mcp', '--explain', '--limit', '3');
  assert.equal(mcp.code, 0);
  for (const row of mcp.out.sites) assert.equal(row.explain.boosts.mcp, 1.6, row.slug);

  const typo = run('--search', 'shdcn charts', '--explain', '--limit', '3');
  assert.equal(typo.code, 0);
  assert.ok(typo.out.sites[0].explain.terms.some((t) => t.term === 'shadcn' && t.via === 'typo'),
    JSON.stringify(typo.out.sites[0].explain.terms));
});

test('--explain shows style gallery, style topic and status boosts', () => {
  const assertScore = (row) => {
    const { base, boosts } = row.explain;
    const factor = Object.values(boosts).reduce((a, b) => a * b, 1);
    assert.ok(Math.abs(base * factor - row.score) < 0.05, `${row.slug}: ${base} * ${factor} != ${row.score}`);
  };

  const style = run('--search', 'brutalist website design', '--explain', '--limit', '50');
  assert.equal(style.code, 0);
  let galleries = 0;
  let topicOnly = 0;
  for (const row of style.out.sites) {
    const { boosts } = row.explain;
    const hasTopic = row.topics.includes('typography-and-styles');
    const isStyleGallery = row.type === 'gallery' && hasTopic;
    assert.equal(boosts.style_gallery, isStyleGallery ? 1.6 : undefined, row.slug);
    assert.equal(boosts.style_topic, hasTopic ? 1.6 : undefined, row.slug);
    if (boosts.style_gallery) galleries += 1;
    if (boosts.style_topic && !boosts.style_gallery) topicOnly += 1;
    assertScore(row);
  }
  assert.ok(galleries >= 2, `expected at least 2 style galleries, got ${galleries}`);
  assert.ok(topicOnly >= 1, `expected at least 1 style-topic site that is not a gallery, got ${topicOnly}`);
  const brokenStyle = style.out.sites.find((row) => row.status === 'broken');
  assert.ok(brokenStyle, 'expected a broken style site in the results');
  assert.equal(brokenStyle.explain.boosts.status, 0.7, brokenStyle.slug);
  assert.equal(brokenStyle.explain.boosts.style_topic, 1.6, brokenStyle.slug);
  assertScore(brokenStyle);

  const stale = run('--search', 'icons', '--status', 'stale', '--explain', '--limit', '5');
  assert.equal(stale.code, 0);
  assert.ok(stale.out.sites.length > 0);
  for (const row of stale.out.sites) {
    assert.equal(row.status, 'stale');
    assert.equal(row.explain.boosts.status, 0.85, row.slug);
    assertScore(row);
  }

  const broken = run('--search', 'icons', '--status', 'broken', '--explain', '--limit', '5');
  assert.equal(broken.code, 0);
  assert.ok(broken.out.sites.length > 0);
  for (const row of broken.out.sites) {
    assert.equal(row.status, 'broken');
    assert.equal(row.explain.boosts.status, 0.7, row.slug);
    assertScore(row);
  }

  const active = run('--search', 'icons', '--status', 'active', '--explain', '--limit', '5');
  assert.equal(active.code, 0);
  for (const row of active.out.sites) {
    assert.equal(row.status, 'active');
    assert.equal(row.explain.boosts.status, undefined, row.slug);
    assert.equal(row.explain.boosts.style_gallery, undefined, row.slug);
    assert.equal(row.explain.boosts.style_topic, undefined, row.slug);
    assertScore(row);
  }
});

test('role separates references from finders and allows overrides', () => {
  const { code, out } = run('--slug', 'godly,site-of-sites,refs-gallery,aesthetics-wiki,linear', '--full');
  assert.equal(code, 0);
  const by = Object.fromEntries(out.sites.map((r) => [r.slug, r]));
  assert.equal(by.godly.role, 'finder');
  assert.equal(by['site-of-sites'].role, 'both');
  assert.equal(by['refs-gallery'].role, 'both');
  assert.equal(by['aesthetics-wiki'].role, 'reference');
  assert.equal(by.linear.role, 'reference');

  const finders = run('--role', 'finder', '--limit', '50');
  assert.equal(finders.code, 0);
  assert.ok(finders.out.sites.length > 0);
  for (const row of finders.out.sites) assert.equal(row.role, 'finder', row.slug);
  assert.ok(!finders.out.sites.some((r) => ['site-of-sites', 'refs-gallery'].includes(r.slug)));

  const both = run('--role', 'both', '--limit', '50');
  assert.equal(both.code, 0);
  assert.ok(both.out.sites.some((r) => r.slug === 'site-of-sites'));
  assert.ok(both.out.sites.some((r) => r.slug === 'refs-gallery'));
  for (const row of both.out.sites) assert.equal(row.role, 'both', row.slug);

  const visual = run('--search', 'editorial portfolio with oversized serif', '--role', 'reference', '--type', 'website', '--limit', '20');
  assert.equal(visual.code, 0);
  assert.ok(visual.out.sites.length > 0);
  for (const row of visual.out.sites) {
    assert.equal(row.role, 'reference', row.slug);
    assert.equal(row.type, 'website', row.slug);
  }
  assert.ok(!visual.out.sites.some((r) => r.slug === 'framio'));

  const bad = spawnSync(process.execPath, [QUERY, '--atlas', ROOT, '--offline', '--role', 'source'], { encoding: 'utf8' });
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /unknown --role value/);
});

test('--explain without --search is a usage error', () => {
  for (const args of [['--explain'], ['--topic', 'galleries', '--explain']]) {
    const res = spawnSync(process.execPath, [QUERY, '--atlas', ROOT, '--offline', ...args], { encoding: 'utf8' });
    assert.equal(res.status, 2, args.join(' '));
    assert.equal(res.stdout, '');
    assert.match(res.stderr, /--explain needs --search/);
  }
});

test('the default limit still applies', () => {
  const { out, stderr } = run('--search', 'components');
  assert.equal(out.shown, 12);
  assert.match(stderr, /matches not shown/);
});

test('no match exits 1 and an empty query exits 2', () => {
  assert.equal(run('--search', 'zzzzqqqx').code, 1);
  assert.equal(run('--search', 'the and of').code, 2);
});

test('the bundled index is used when no clone is found', () => {
  const res = spawnSync(process.execPath, [QUERY, '--location', 'bundled', '--search', 'shdcn charts'], { encoding: 'utf8', cwd: dirname(ROOT) });
  assert.equal(res.status, 0);
  assert.equal(JSON.parse(res.stdout).sites[0].slug, 'evil-charts');
  assert.match(res.stderr, /pass --sections/);
});

test('--sections adds the six content sections from the local site page', () => {
  const { code, out } = run('--slug', 'linear', '--sections');
  assert.equal(code, 0);
  const row = out.sites[0];
  assert.deepEqual(Object.keys(row.sections), SECTION_KEYS);
  const expected = sectionsOf(readFileSync(join(ROOT, 'sites/linear.md'), 'utf8'));
  for (const key of SECTION_KEYS) assert.equal(row.sections[key], (expected[key] ?? '').trim(), key);
  assert.ok(row.sections['Watch out for'].length > 0);
  assert.equal(run('--slug', 'linear').out.sites[0].sections, undefined);
});

test('--search with --sections carries sections for every row', () => {
  const { code, out } = run('--search', 'editorial portfolio', '--sections', '--limit', '2');
  assert.equal(code, 0);
  assert.equal(out.sites.length, 2);
  for (const row of out.sites) assert.deepEqual(Object.keys(row.sections), SECTION_KEYS);
});

test('the bundled snapshot includes key sections with --sections', () => {
  const res = spawnSync(process.execPath, [QUERY, '--location', 'bundled', '--slug', 'linear', '--sections'], { encoding: 'utf8', cwd: dirname(ROOT) });
  assert.equal(res.status, 0);
  const out = JSON.parse(res.stdout);
  assert.equal(out.location, 'bundled');
  assert.deepEqual(Object.keys(out.sites[0].sections), SECTION_KEYS);
  assert.ok(out.sites[0].sections['Reusable ideas'].length > 0);
  assert.match(res.stderr, /sections come from references\/sections\.json/);
  const without = spawnSync(process.execPath, [QUERY, '--location', 'bundled', '--slug', 'linear'], { encoding: 'utf8', cwd: dirname(ROOT) });
  assert.equal(without.status, 0);
  assert.equal(JSON.parse(without.stdout).sites[0].sections, undefined);
});

test('normalisation folds plurals and inflections', () => {
  assert.equal(stem('libraries'), stem('library'));
  assert.equal(stem('icons'), stem('icon'));
  assert.equal(stem('animated'), stem('animate'));
  assert.equal(stem('animations'), stem('animated'));
  assert.equal(stem('pricing'), stem('price'));
  assert.equal(stem('404s'), '404');
  assert.deepEqual(tokenize('The shadcn/ui registry, for Next.js'), ['shadcn', 'ui', 'registry', 'next', 'js']);
});

test('real words are never fuzzy-corrected into other terms', () => {
  const overprint = run('--search', 'overprint poster');
  assert.equal(overprint.code, 0);
  assert.deepEqual(overprint.out.search.corrected, []);
  assert.ok(overprint.out.search.terms.includes('overprint'));
  assert.ok(overprint.out.search.expanded.includes('riso'), overprint.out.search.expanded.join(', '));
  for (const query of ['rave flyer', 'gritty poster', 'kraft paper', 'linen texture', 'bakery menu', 'specialty roaster', 'tennis club', 'auction house', 'perfume shop']) {
    const { out } = run('--search', query);
    assert.deepEqual(out?.search.corrected ?? [], [], query);
  }
  assert.ok(run('--search', 'gritty poster').out.search.unmatched.includes('gritty'));
});

test('a real word may still fold into the word it is formed from', () => {
  const { out } = run('--search', 'moody earthy palette');
  assert.ok(out.search.corrected.includes('moody→mood'), out.search.corrected.join(', '));
  assert.ok(out.search.corrected.includes('earthy→earth'), out.search.corrected.join(', '));
});

test('print, map and style words expand to terms the atlas uses', () => {
  const cases = [
    ['risograph', 'riso'],
    ['halftone', 'benday'],
    ['letterpress', 'print'],
    ['cartography', 'map'],
    ['y2k', 'retro'],
    ['acid graphics', 'neon'],
    ['chrome lettering', 'metallic'],
    ['glassmorphism', 'frost'],
  ];
  for (const [query, term] of cases) {
    const { code, out } = run('--search', query);
    assert.equal(code, 0, query);
    assert.ok(out.search.expanded.includes(term), `${query}: ${out.search.expanded.join(', ')}`);
    assert.deepEqual(out.search.corrected, [], query);
  }
});

test('--seed draws a repeatable sample and --not-topic leaves topics out', () => {
  const args = ['--topic', 'galleries', '--not-topic', 'landing-pages', '--seed', 'brief-2026-12-21', '--sample', '2'];
  const a = run(...args);
  const b = run(...args);
  assert.equal(a.code, 0);
  assert.equal(a.out.sites.length, 2);
  assert.deepEqual(a.out.sites.map((s) => s.slug), b.out.sites.map((s) => s.slug));
  for (const row of a.out.sites) assert.ok(!row.topics.includes('landing-pages'), row.slug);
  const seeds = new Set(['a', 'b', 'c', 'd', 'e', 'f'].map((seed) => run('--topic', 'galleries', '--seed', seed).out.sites[0].slug));
  assert.ok(seeds.size > 1, 'different seeds should not always pick the same site');
  assert.equal(run('--topic', 'galleries', '--sample', '2').code, 2);
  assert.equal(run('--search', 'icons', '--seed', 'x').code, 2);
});

test('--seed with --search names both draw flags in its error', () => {
  const res = spawnSync(process.execPath, [QUERY, '--atlas', ROOT, '--seed', 'x', '--search', 'icons'], { encoding: 'utf8' });
  assert.equal(res.status, 2);
  assert.match(res.stderr, /--seed and --sample draw from filters/);
});

test('--not-topic holds when a search word sets a filter, and --sample prints every draw', () => {
  const r = run('--search', 'free icons', '--not-topic', 'icons');
  assert.ok(r.out.search.auto_filters?.length);
  for (const row of r.out.sites) assert.ok(!row.topics.includes('icons'), row.slug);
  assert.equal(run('--topic', 'galleries', '--seed', 'x', '--sample', '20').out.sites.length, 20);
});

test('a sector no reviewed website is about is named, a covered one is not', () => {
  assert.deepEqual(run('--search', 'pharmacy funeral website').out.search.sector_missing, ['funeral']);
  assert.equal(run('--search', 'dental clinic').out.search.sector_missing, undefined);
  assert.equal(run('--search', 'dentist attorney').out.search.sector_missing, undefined);
  assert.equal(run('--search', 'law firm').out.search.sector_missing, undefined);
  assert.equal(run('--search', 'accountant website').out.search.sector_missing, undefined);
  assert.equal(run('--search', 'florist website').out.search.sector_missing, undefined);
});

test('sector words the atlas lacks are reported as unmatched, not corrected', () => {
  for (const word of ['hotel', 'insurance', 'plumber', 'electrician']) {
    const { search } = run('--search', word).out;
    assert.deepEqual(search.corrected, [], word);
    if (word !== 'hotel') assert.deepEqual(search.unmatched, [word]);
  }
  assert.ok(run('--search', 'dashbord').out.search.corrected.length);
});

test('shipping and commercial name a subject, not a licence', () => {
  for (const query of ['shipping company website', 'commercial real estate website']) assert.equal(run('--search', query).out.search.auto_filters, undefined, query);
  for (const query of ['icons for commercial use', 'licensed fonts', 'open source icons']) assert.deepEqual(run('--search', query).out.search.auto_filters, ['--licence ship'], query);
});

test('a large result arrives whole through a slow pipe', async () => {
  const child = spawn(process.execPath, [join(ROOT, 'skills/design-atlas-research/scripts/query.mjs'), '--limit', '50', '--full', '--sections'], { stdio: ['ignore', 'pipe', 'ignore'] });
  let text = '';
  const ended = new Promise((resolve) => child.stdout.once('end', resolve));
  child.stdout.setEncoding('utf8').on('data', (chunk) => { text += chunk; }).pause();
  await new Promise((resolve) => setTimeout(resolve, 500));
  child.stdout.resume();
  await ended;
  assert.ok(text.length > 100000);
  assert.equal(JSON.parse(text).sites.length, 50);
});
