import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCorpus, planQuery, prepareSynonyms, rank, sectorsMissing, sectionsOf, styleCoverage } from './search.mjs';

const DEFAULT_LIMIT = 12;
const MAX_LIMIT = 50;
const REVIEW_DAYS = 180;
const ASSET_LICENCES = ['code', 'assets', 'fonts'];
const AFTER_USE = ['held-up', 'mixed', 'let-down'];
const HEALTH_STATUS = ['live', 'moved', 'blocked', 'dead'];
const HEALTH_FILE = 'url-health.json';
const SKILL_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BUNDLED_CATALOG = join(SKILL_DIR, 'references', 'catalog.json');
const SEARCH_INDEX = join('skills', 'design-atlas-research', 'references', 'search-index.json');
const BUNDLED_SEARCH = join(SKILL_DIR, 'references', 'search-index.json');
const BUNDLED_SECTIONS = join(SKILL_DIR, 'references', 'sections.json');
const SECTION_KEYS = ['What it is', 'When to open it', 'Most useful', 'Using it with agents', 'Watch out for', 'Reusable ideas'];
const SYNONYMS = join(SKILL_DIR, 'references', 'synonyms.json');
const VERDICT_RANK = { 'very-useful': 3, useful: 2, niche: 1 };
const STYLE_SOURCE_LIMIT = 5;
const STATUS_RANK = { active: 2, stale: 1, broken: 0 };
const FRESHNESS_RANK = { fresh: 1, due: 0 };
const AFTER_USE_RANK = { 'held-up': 2, 'let-down': 0 };
const LICENCE_GROUPS = {
  ship: ['public-domain', 'open-source-permissive', 'cc-attribution'],
  conditional: ['open-source-copyleft', 'cc-noncommercial', 'source-available', 'proprietary-free', 'proprietary-paid', 'mixed'],
  'look-only': ['not-stated'],
};
const ROLES = ['reference', 'finder', 'both'];
const ROLE_ORDER = { reference: 0, both: 1, finder: 2 };
const LIST_FILTERS = { topic: 'topics', type: 'type', role: 'role', agent: 'agent', licence: 'licence_class', pricing: 'pricing', verdict: 'verdict', status: 'status', slug: 'slug' };
const EXTRA_FILTERS = ['freshness', 'asset', 'link', 'after-use'];
const BRIEF_FIELDS = ['slug', 'title', 'description', 'type', 'role', 'topics', 'verdict', 'agent', 'pricing', 'licence_class', 'reviewed', 'status', 'verdict_after_use'];
const FULL_FIELDS = ['url', 'licence', 'licences', 'stale_after', 'note', 'related'];

const HELP = `Usage: node scripts/query.mjs [filters] [options]

Filters the Design Atlas index and prints JSON. Values in one filter are ORed;
different filters are ANDed. Results sort by status, freshness, practical
record, verdict, then title, or by relevance when --search is given.

Search:
  --search "words"     rank sites by relevance to a free-text need, e.g.
                       "animated icons for react". Filters apply first. Uses
                       references/search-index.json and references/synonyms.json,
                       folds plurals, expands design synonyms and corrects typos
                       (never the real words listed in synonyms.json).
                       Each row gains score and match (term -> fields); the
                       header's search object lists terms, expanded, corrected.
                       Licence and price words ("ship", "commercial", "free")
                       are not ranked; their filter (--licence ship,
                       --pricing free,freemium) is applied unless that filter
                       is already set, --no-auto-filter is given, or it leaves
                       no sites. A query that mentions MCP ranks sites with
                       an mcp channel first and suggests --agent mcp. Rows
                       with the same score put references before finders;
                       pass --role reference to leave finders out. The
                       header's auto_filters and suggest record what was
                       applied and what to add yourself. A style query with
                       fewer than two reviewed sites naming that style gets
                       a warning, style_sources to check and search.coverage.

Filters (comma-separated values):
  --topic a,b          sites tagged with any of these hub slugs
  --type a,b           site types, e.g. icon-library,component-registry
  --role a,b           reference (the entry is the thing to study), finder (a
                       place to search, then open the original examples) or
                       both. Galleries and directories default to finder
  --agent a,b          agent channels: mcp,llms-txt,cli,registry,api,prompts,skill
                       "any" = at least one channel, "none" = no channel
  --licence a,b        licence classes, or a group: ship, conditional, look-only
                       With --asset, the class of that asset instead of the site
  --asset a,b          with --licence, the class of that asset: code, assets or
                       fonts. Uses the page's licences mapping, or its site class
                       when the page declares none
  --after-use a,b      what the page reports from real use: held-up, mixed, let-down
  --freshness a,b      fresh, or due (past stale_after, or past reviewed + ${REVIEW_DAYS} days)
  --link a,b           URL health from ${HEALTH_FILE}: live, moved, blocked (the
                       server refuses automated requests), dead. A local clone
                       only; run scripts/check-urls.mjs to write it
  --pricing a,b        free, freemium, paid, not-stated
  --verdict a,b        very-useful, useful, niche
  --min-verdict v      useful = useful or very-useful
  --status a,b         active, stale, broken
  --slug a,b           exact site slugs (combine with --full for licence text)
  --not-topic a,b      leave out sites tagged with any of these hub slugs
  --seed TEXT          draw a repeatable pseudo-random sample from the matches
                       instead of ranking them; the same seed gives the same
                       pick, a new seed a different one (no --search)
  --sample N           with --seed, how many sites to draw (default 1); all are printed
  --text "words"       every word must appear in slug, title, url, description or licence

Options:
  --full               add url, licence text, per-asset licences, stale_after,
                       note and related slugs
  --sections           add a sections object to each site row with the six
                       content sections of its page: What it is, When to open
                       it, Most useful, Using it with agents, Watch out for
                       and Reusable ideas. A local clone reads sites/<slug>.md;
                       the bundled snapshot reads references/sections.json.
  --no-auto-filter     with --search, do not apply the licence or pricing
                       filter implied by words such as ship or free
  --explain            needs --search; adds an explain object to each row: the
                       base score, the boosts applied (status, style_gallery,
                       style_topic, type, mcp), each matched term with how it
                       entered (query, synonym or typo), its weight, fields,
                       score and whether it counted for its group, plus the
                       auto filters applied
  --limit N            rows to print (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --topics             list hubs with their site counts instead of sites
  --atlas DIR          read this local clone
  --offline            kept for compatibility; this script never uses the network
  --location L         force one location: local or bundled
  --help               show this text

Location order: --atlas, $DESIGN_ATLAS_DIR, the current directory and its
parents, the plugin root two levels above this skill, then the bundled
references/catalog.json (key site sections live in
references/sections.json).

Exit codes: 0 results found, 1 no match, 2 bad arguments, 3 no index available.`;

function die(code, message) {
  process.stderr.write(`${message}\n`);
  process.exit(code);
}

function dieJson(code, head, message) {
  process.stdout.write(`${JSON.stringify({ ...head, error: message })}\n`);
  process.stderr.write(`${message}\n`);
  process.exit(code);
}

function parseArgs(argv) {
  const opts = { filters: {}, limit: DEFAULT_LIMIT };
  const flags = new Set(['full', 'topics', 'offline', 'help', 'no-auto-filter', 'explain', 'sections']);
  const valued = new Set([...Object.keys(LIST_FILTERS), ...EXTRA_FILTERS, 'min-verdict', 'text', 'search', 'limit', 'atlas', 'location', 'not-topic', 'sample', 'seed']);
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith('--')) die(2, `unexpected argument "${arg}"; options start with --. Run --help.`);
    const [key, inline] = arg.slice(2).split(/=(.*)/s, 2);
    if (flags.has(key)) {
      opts[key] = true;
      continue;
    }
    if (!valued.has(key)) die(2, `unknown option --${key}. Run --help.`);
    const value = inline ?? argv[++i];
    if (value === undefined || value.startsWith('--')) die(2, `--${key} needs a value. Run --help.`);
    if (key in LIST_FILTERS || EXTRA_FILTERS.includes(key)) {
      const values = value.split(',').map((v) => v.trim());
      if (values.some((v) => !v)) die(2, `--${key} values must not be empty.`);
      opts.filters[key] = values;
    }
    else if (key === 'not-topic') opts.notTopics = value.split(',').map((v) => v.trim()).filter(Boolean);
    else if (key === 'sample') opts.sample = Number(value);
    else if (key === 'seed') opts.seed = value;
    else if (key === 'min-verdict') opts.minVerdict = value;
    else if (key === 'text') opts.text = value.toLowerCase().split(/\s+/).filter(Boolean);
    else if (key === 'search') opts.search = value;
    else if (key === 'limit') opts.limit = Number(value);
    else if (key === 'atlas') opts.atlas = value;
    else opts.location = value;
  }
  if (!Number.isInteger(opts.limit) || opts.limit < 1) die(2, `--limit must be a positive integer.`);
  opts.limit = Math.min(opts.limit, MAX_LIMIT);
  if (opts.location && !['local', 'bundled'].includes(opts.location)) die(2, `--location must be local or bundled.`);
  if (opts.minVerdict && !(opts.minVerdict in VERDICT_RANK)) die(2, `--min-verdict must be one of: ${Object.keys(VERDICT_RANK).join(', ')}.`);
  if (opts.sample !== undefined && (!Number.isInteger(opts.sample) || opts.sample < 1)) die(2, `--sample must be a positive integer.`);
  if (opts.sample !== undefined && opts.seed === undefined) die(2, '--sample needs --seed, so the pick can be repeated; use the project name and today\'s date.');
  if (opts.seed !== undefined && opts.sample === undefined) opts.sample = 1;
  if (opts.sample !== undefined && opts.search !== undefined) die(2, '--seed and --sample draw from filters, not from --search; drop one of them.');
  if (opts.filters.asset && !opts.filters.licence) die(2, '--asset narrows --licence; add a class or a group such as ship.');
  if (opts.explain && opts.search === undefined) die(2, '--explain needs --search; it shows how a search query ranks each row.');
  return opts;
}

const isAtlas = (dir) => {
  try {
    return existsSync(join(dir, 'sites.json')) && statSync(join(dir, 'topics')).isDirectory();
  } catch {
    return false;
  }
};

function localCandidates(opts) {
  if (opts.atlas) return [resolve(opts.atlas)];
  const dirs = [];
  if (process.env.DESIGN_ATLAS_DIR) dirs.push(resolve(process.env.DESIGN_ATLAS_DIR));
  for (let dir = process.cwd(); ; dir = dirname(dir)) {
    dirs.push(dir);
    if (dirname(dir) === dir) break;
  }
  dirs.push(resolve(SKILL_DIR, '..', '..'));
  return dirs;
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    process.stderr.write(`could not parse ${path}: ${error.message}\n`);
    return null;
  }
}

async function loadIndex(opts) {
  const tried = [];
  if (!opts.location || opts.location === 'local') {
    for (const dir of localCandidates(opts)) {
      if (!isAtlas(dir)) continue;
      const data = readJson(join(dir, 'sites.json'));
      if (data) return { location: 'local', root: dir, pages: dir, data };
    }
    tried.push(opts.atlas ? `local clone at ${resolve(opts.atlas)} (no sites.json plus topics/)` : 'local clone (none found)');
    if (opts.atlas) die(3, `no atlas at ${resolve(opts.atlas)}: it needs sites.json and a topics/ folder.`);
  }
  if (!opts.location || opts.location === 'bundled') {
    const data = existsSync(BUNDLED_CATALOG) ? readJson(BUNDLED_CATALOG) : null;
    if (data) {
      const hint = opts.sections
        ? 'sections come from references/sections.json'
        : 'pass --sections to include key sections of site pages';
      process.stderr.write(`using the bundled snapshot (latest review ${data.about?.latest_review ?? 'unknown'}); ${hint}.\n`);
      return { location: 'bundled', root: BUNDLED_CATALOG, pages: null, snapshot: data.about, data };
    }
    tried.push('bundled references/catalog.json (missing or unreadable)');
  }
  die(3, `no atlas index available. Tried: ${tried.join('; ')}. Clone the Design Atlas repository and pass --atlas DIR, or bundle the catalog with the skill.`);
}

function expandValues(key, values) {
  if (key !== 'licence') return values;
  return values.flatMap((v) => LICENCE_GROUPS[v] ?? [v]);
}

function checkVocabulary(sites, topics, filters) {
  const known = {
    topic: new Set(topics.map((t) => t.slug)),
    type: new Set(sites.map((s) => s.type)),
    role: new Set(ROLES),
    agent: new Set([...sites.flatMap((s) => s.agent ?? []), 'any', 'none']),
    licence: new Set([...sites.map((s) => s.licence_class), ...Object.keys(LICENCE_GROUPS), ...Object.values(LICENCE_GROUPS).flat()]),
    pricing: new Set(sites.map((s) => s.pricing)),
    verdict: new Set(Object.keys(VERDICT_RANK)),
    status: new Set(Object.keys(STATUS_RANK)),
    slug: new Set(sites.map((s) => s.slug)),
    freshness: new Set(Object.keys(FRESHNESS_RANK)),
    asset: new Set(ASSET_LICENCES),
    link: new Set(HEALTH_STATUS),
    'after-use': new Set(AFTER_USE),
  };
  for (const [key, values] of Object.entries(filters)) {
    const unknown = values.filter((v) => !known[key].has(v));
    if (!unknown.length) continue;
    const hint = key === 'slug' ? 'check the slug with --text' : `known: ${[...known[key]].sort().join(', ')}`;
    die(2, `unknown --${key} value "${unknown.join(', ')}"; ${hint}.`);
  }
}

function matches(site, opts, health) {
  for (const [key, raw] of Object.entries(opts.filters)) {
    if (key === 'licence' && opts.filters.asset) continue;
    if (key === 'asset') {
      const declared = site.licences ?? {};
      const wanted = expandValues('licence', opts.filters.licence ?? []);
      if (!raw.some((asset) => wanted.includes(declared[asset] ?? site.licence_class))) return false;
      continue;
    }
    if (key === 'freshness') {
      if (!raw.includes(freshnessOf(site))) return false;
      continue;
    }
    if (key === 'after-use') {
      if (!raw.includes(site.verdict_after_use?.verdict)) return false;
      continue;
    }
    if (key === 'link') {
      if (!raw.includes(health.get(site.slug))) return false;
      continue;
    }
    const values = expandValues(key, raw);
    const field = site[LIST_FILTERS[key]];
    if (key === 'agent') {
      const channels = field ?? [];
      const ok = values.some((v) => (v === 'any' ? channels.length > 0 : v === 'none' ? channels.length === 0 : channels.includes(v)));
      if (!ok) return false;
    } else if (Array.isArray(field)) {
      if (!values.some((v) => field.includes(v))) return false;
    } else if (!values.includes(field)) return false;
  }
  if (opts.minVerdict && (VERDICT_RANK[site.verdict] ?? 0) < VERDICT_RANK[opts.minVerdict]) return false;
  if (opts.text) {
    const hay = `${site.slug} ${site.title} ${site.url ?? ''} ${site.description} ${site.licence ?? ''}`.toLowerCase();
    if (!opts.text.every((w) => hay.includes(w))) return false;
  }
  return true;
}

function emit(head, key, rows) {
  const top = JSON.stringify(head).slice(0, -1);
  const body = rows.length ? `\n${rows.map((r) => JSON.stringify(r)).join(',\n')}\n` : '';
  process.stdout.write(`${top},"${key}":[${body}]}\n`);
}

function shape(site, full) {
  const fields = full ? [...BRIEF_FIELDS, ...FULL_FIELDS] : BRIEF_FIELDS;
  const row = Object.fromEntries(fields.filter((k) => site[k] !== undefined).map((k) => [k, site[k]]));
  row.path = site.path;
  row.freshness = freshnessOf(site);
  return row;
}

function styleSources(sites, preferred = []) {
  const usable = (s) => ['gallery', 'directory', 'style-library', 'documentation'].includes(s.type)
    && (s.topics ?? []).includes('typography-and-styles') && s.status === 'active';
  const bySlug = new Map(sites.filter(usable).map((s) => [s.slug, s]));
  const picked = (preferred ?? []).map((slug) => bySlug.get(slug)).filter(Boolean);
  if (picked.length) return picked.slice(0, STYLE_SOURCE_LIMIT);
  return [...bySlug.values()]
    .sort((a, b) => (VERDICT_RANK[b.verdict] ?? 0) - (VERDICT_RANK[a.verdict] ?? 0)
      || a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }))
    .slice(0, STYLE_SOURCE_LIMIT);
}

function freshnessOf(site, today = new Date().toISOString().slice(0, 10)) {
  const due = site.stale_after ?? (site.reviewed
    ? new Date(new Date(`${site.reviewed}T00:00:00Z`).getTime() + REVIEW_DAYS * 864e5).toISOString().slice(0, 10)
    : null);
  return due && due < today ? 'due' : 'fresh';
}

async function loadHealth(index, head) {
  if (index.location === 'local') {
    const path = join(index.root, HEALTH_FILE);
    if (!existsSync(path)) dieJson(3, head, `no ${HEALTH_FILE} in ${index.root}; run scripts/check-urls.mjs in the atlas, or drop --link.`);
    const data = readJson(path);
    if (!data) dieJson(3, head, `${path} is not valid JSON; rerun scripts/check-urls.mjs.`);
    return new Map((data.sites ?? []).map((s) => [s.slug, s.status]));
  }
  dieJson(3, head, `--link needs ${HEALTH_FILE}, which the bundled snapshot does not hold; use a local clone.`);
}

const opts = parseArgs(process.argv.slice(2));
if (opts.help) {
  process.stdout.write(`${HELP}\n`);
  process.exit(0);
}

const index = await loadIndex(opts);
const sites = Array.isArray(index.data.sites) ? index.data.sites : [];
const topics = Array.isArray(index.data.topics) ? index.data.topics : [];
if (!sites.length) die(3, `the index at ${index.root} has no sites; rebuild it with bun run build in the atlas.`);
const header = { location: index.location, base: index.pages, ...(index.snapshot ? { snapshot: index.snapshot } : {}) };

if (opts.topics) {
  const rows = topics.map((t) => ({
    slug: t.slug,
    title: t.title,
    description: t.description,
    sites: sites.filter((s) => s.topics?.includes(t.slug)).length,
    path: t.path,
  }));
  emit(header, 'topics', rows);
  process.exit(0);
}

checkVocabulary(sites, topics, opts.filters);
const health = opts.filters.link ? await loadHealth(index, header) : null;
const byDefault = (a, b) => (STATUS_RANK[b.status] ?? 0) - (STATUS_RANK[a.status] ?? 0)
  || FRESHNESS_RANK[freshnessOf(b)] - FRESHNESS_RANK[freshnessOf(a)]
  || (AFTER_USE_RANK[b.verdict_after_use?.verdict] ?? 1) - (AFTER_USE_RANK[a.verdict_after_use?.verdict] ?? 1)
  || (VERDICT_RANK[b.verdict] ?? 0) - (VERDICT_RANK[a.verdict] ?? 0)
  || a.title.localeCompare(b.title, 'en', { sensitivity: 'base' });
const notTopics = new Set(opts.notTopics || []);
if (notTopics.size) {
  const known = new Set(topics.map((t) => t.slug));
  const bad = [...notTopics].filter((t) => !known.has(t));
  if (bad.length) die(2, `unknown --not-topic value "${bad[0]}"; known: ${[...known].sort().join(', ')}.`);
}
const allowed = (s) => !(s.topics || []).some((t) => notTopics.has(t));
const filtered = sites.filter((s) => allowed(s) && matches(s, opts, health));
let hits = filtered.sort(byDefault);
let rows = (list) => list.map((s) => shape(s, opts.full));
if (opts.search !== undefined) {
  const localIndex = index.location === 'local' ? join(index.root, SEARCH_INDEX) : null;
  const indexPath = index.location === 'local'
    ? (existsSync(localIndex) ? localIndex : null)
    : BUNDLED_SEARCH;
  const docs = indexPath && existsSync(indexPath) ? readJson(indexPath)?.docs : null;
  const synonymsRaw = existsSync(SYNONYMS) ? readJson(SYNONYMS) : {};
  const synonyms = prepareSynonyms(synonymsRaw);
  const corpus = buildCorpus(sites, docs);
  const plan = planQuery(opts.search, corpus, synonyms);
  if (!plan.terms.size && !plan.unmatched.length) {
    die(2, plan.hints.length
      ? `--search "${opts.search}" holds only filter words; use ${plan.hints.join(' ')} and search for what you need, such as icons or charts.`
      : `--search "${opts.search}" has no searchable words; add a noun such as icons, charts or pricing.`);
  }
  if (corpus.missing) process.stderr.write(`search index lacks ${corpus.missing} site(s); they are ranked on index metadata only, without page text.\n`);
  if (plan.corrected.length) process.stderr.write(`corrected: ${plan.corrected.join(', ')}\n`);
  header.search = {
    query: opts.search,
    terms: [...plan.terms.keys()],
    expanded: plan.expanded,
    corrected: plan.corrected,
    unmatched: plan.unmatched,
  };
  const sectorMissing = sectorsMissing(opts.search, sites, corpus, synonyms);
  if (sectorMissing.length) header.search.sector_missing = sectorMissing;
  const coverage = styleCoverage(plan, corpus);
  if (coverage?.level === 'limited') {
    const sources = styleSources(sites, synonymsRaw?.style_sources);
    header.search.coverage = { level: coverage.level, styles: coverage.styles, exact: coverage.exact };
    if (sources.length) header.search.style_sources = sources.map((s) => s.slug);
    const names = sources.map((s) => s.title).join(', ');
    const styles = coverage.styles.map((t) => `"${t}"`).join(', ');
    process.stderr.write(`limited style coverage: ${coverage.exact} reviewed site(s) mention ${styles}; `
      + `${names ? `check style sources: ${names}. ` : ''}Try --topic typography-and-styles.\n`);
  }
  const auto = opts['no-auto-filter'] ? [] : plan.hints
    .map((hint) => ({ hint, key: hint.split(' ')[0].slice(2), value: hint.split(' ').slice(1).join(' ') }))
    .filter(({ key }) => ['pricing', 'licence'].includes(key) && !(key in opts.filters)
      && !(key === 'licence' && opts.filters.asset));
  let searchable = filtered;
  const autoApplied = [];
  const autoSkipped = [];
  if (auto.length) {
    const filters = { ...opts.filters };
    for (const { key, value } of auto) filters[key] = value.split(',').map((v) => v.trim());
    const narrowed = sites.filter((s) => allowed(s) && matches(s, { ...opts, filters }, health));
    if (narrowed.length) {
      for (const { hint } of auto) autoApplied.push(hint);
      searchable = narrowed;
    } else for (const { hint } of auto) autoSkipped.push(hint);
  }
  const appliedKeys = new Set(autoApplied.map((h) => h.split(' ')[0].slice(2)));
  const hints = [...plan.hints, ...autoSkipped].filter((h) => {
    const key = h.split(' ')[0].slice(2);
    return !appliedKeys.has(key) && !(key in opts.filters);
  });
  if (/\bmcp\b/i.test(opts.search) && !opts.filters.agent) hints.push('--agent mcp');
  if (plan.dropped.length) header.search.filter_words = plan.dropped;
  if (autoApplied.length) {
    header.search.auto_filters = autoApplied;
    process.stderr.write(`"${plan.dropped.join(' ')}" set ${autoApplied.join(' ')}; pass --no-auto-filter to rank every site.\n`);
  }
  if (autoSkipped.length) {
    process.stderr.write(`auto filter ${autoSkipped.join(' ')} matched no sites; ranked every site instead.\n`);
  }
  if (hints.length) {
    header.search.suggest = hints;
    if (!autoApplied.length && !autoSkipped.length && plan.dropped.length) {
      process.stderr.write(`"${plan.dropped.join(' ')}" is a filter, not a ranking term; add ${hints.join(' ')}.\n`);
    } else if (hints.some((h) => h === '--agent mcp')) process.stderr.write('add --agent mcp to keep only sites with an MCP channel.\n');
  }
  const scored = rank(searchable, plan, corpus).sort((a, b) => Math.round(b.score * 100) - Math.round(a.score * 100)
    || (ROLE_ORDER[a.site.role] ?? 0) - (ROLE_ORDER[b.site.role] ?? 0)
    || b.score - a.score
    || byDefault(a.site, b.site));
  const extra = new Map(scored.map((r) => [r.site.slug, {
    score: Math.round(r.score * 100) / 100,
    match: r.match,
    ...(opts.explain ? { explain: { ...r.explain, ...(autoApplied.length ? { auto_filters: autoApplied } : {}) } } : {}),
  }]));
  hits = scored.map((r) => r.site);
  rows = (list) => list.map((s) => ({ ...shape(s, opts.full), ...extra.get(s.slug) }));
}
if (opts.sample !== undefined) {
  const hash = (text) => {
    let h = 0x811c9dc5;
    for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0), 0x01000193) >>> 0;
    return h;
  };
  hits = hits.map((s) => ({ s, k: hash(`${opts.seed}\u0000${s.slug}`) })).sort((a, b) => a.k - b.k || a.s.slug.localeCompare(b.s.slug)).map((r) => r.s).slice(0, opts.sample);
  header.sample = { seed: opts.seed, size: opts.sample };
}
const shown = rows(hits.slice(0, opts.sample === undefined ? opts.limit : Math.max(opts.limit, opts.sample)));
if (opts.sections) {
  const failHead = { ...header, total: hits.length, shown: shown.length };
  let bundled = null;
  if (index.location === 'bundled') {
    if (!existsSync(BUNDLED_SECTIONS)) dieJson(3, failHead, 'the bundled snapshot has no references/sections.json; use a local clone or rebuild the atlas with bun run build.');
    const file = readJson(BUNDLED_SECTIONS)?.sites;
    if (!file || typeof file !== 'object' || Array.isArray(file)) dieJson(3, failHead, `${BUNDLED_SECTIONS} is not a valid sections snapshot; rebuild the atlas with bun run build.`);
    bundled = file;
  }
  for (const row of shown) {
    let source;
    if (index.location === 'local') {
      const page = join(index.root, row.path);
      if (!existsSync(page)) dieJson(3, failHead, `could not read ${row.path} for --sections; check the local clone.`);
      source = sectionsOf(readFileSync(page, 'utf8'));
    } else {
      source = bundled[row.slug];
      if (!source || typeof source !== 'object' || Array.isArray(source)) dieJson(3, failHead, `references/sections.json has no entry for ${row.slug}; rebuild the atlas with bun run build.`);
    }
    row.sections = Object.fromEntries(SECTION_KEYS.map((key) => [key, typeof source[key] === 'string' ? source[key].trim() : '']));
  }
}
emit({ ...header, total: hits.length, shown: shown.length }, 'sites', shown);
if (hits.length > shown.length) process.stderr.write(`matches not shown: ${hits.length - shown.length}; narrow the filters or raise --limit.\n`);
process.exitCode = hits.length ? 0 : 1;
