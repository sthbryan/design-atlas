import { existsSync, readFileSync, readdirSync, writeFileSync, writeSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { searchDoc, searchIndexJson, sectionsOf } from '../skills/design-atlas-research/scripts/search.mjs';
import { parseMotionTokens, validateDesignMd } from './design-md.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const REVIEW_DAYS = 180;

const VOCAB = {
  type: [
    'gallery', 'website', 'component-library', 'component-registry', 'design-system', 'js-library',
    'icon-library', 'font-library', 'asset-library', 'sound-library', 'style-library', 'prompt-library',
    'template-library', 'pattern-library', 'documentation', 'guidelines', 'directory', 'tool',
    'design-workspace', 'browser-extension', 'ai-builder', 'agent-skill', 'agent-skill-collection',
  ],
  role: ['reference', 'finder', 'both'],
  verdict: ['very-useful', 'useful', 'niche'],
  agent: ['mcp', 'llms-txt', 'cli', 'registry', 'api', 'prompts', 'skill'],
  pricing: ['free', 'freemium', 'paid', 'not-stated'],
  licence_class: [
    'open-source-permissive', 'open-source-copyleft', 'source-available', 'public-domain',
    'cc-attribution', 'cc-noncommercial', 'proprietary-free', 'proprietary-paid', 'mixed', 'not-stated',
  ],
  status: ['active', 'stale', 'broken', 'removed'],
  after_use: ['held-up', 'mixed', 'let-down'],
};

const ASSET_LICENCES = ['code', 'assets', 'fonts'];
const SITE_FIELDS = [
  'title', 'description', 'url', 'type', 'role', 'formats', 'topics', 'verdict', 'agent',
  'pricing', 'licence', 'licence_class', 'licences', 'reviewed', 'stale_after', 'status', 'note',
  'verdict_after_use', 'related',
];
const OPTIONAL = new Set(['role', 'formats', 'note', 'stale_after', 'licences', 'verdict_after_use']);
const OPTIONAL_TEXT = new Set(['formats', 'note']);
const AFTER_USE_FIELDS = ['verdict', 'date', 'note'];
const SECTIONS = [
  'What it is', 'When to open it', 'Most useful', 'Using it with agents',
  'Watch out for', 'Reusable ideas', 'Related',
];
const SECTION_CONTENT = SECTIONS.filter((name) => name !== 'Related');
const MAX_TOPICS = 4;
const MAX_START_HERE = 5;
const MAX_DESCRIPTION = 160;
const CRUMB_PREFIX = '[← Atlas](../site/home.md)';
const MARKER = (name, edge) => `<!-- atlas:${name}:${edge} -->`;
const MARKER_NAMES = ['sources'];
const ALLOWED_COMMENTS = new Set(MARKER_NAMES.flatMap((n) => [MARKER(n, 'start'), MARKER(n, 'end')]));

const errors = [];
const fail = (path, message) => errors.push(`${path}: ${message}`);
const read = (path) => (existsSync(join(ROOT, path)) ? readFileSync(join(ROOT, path), 'utf8') : '');
const byTitle = (a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' });

function splitFrontmatter(path, src) {
  const match = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    fail(path, 'missing YAML frontmatter');
    return [{}, src, ''];
  }
  try {
    return [parse(match[1]) ?? {}, src.slice(match[0].length), match[0]];
  } catch (error) {
    fail(path, `invalid YAML: ${error.message.split('\n')[0]}`);
    return [{}, src.slice(match[0].length), match[0]];
  }
}

function loadDir(dir) {
  return readdirSync(join(ROOT, dir))
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => {
      const path = `${dir}/${file}`;
      const src = read(path);
      const [data, body, head] = splitFrontmatter(path, src);
      return { slug: file.slice(0, -3), path, src, body, head, data };
    });
}

const isString = (value) => typeof value === 'string' && value.trim() !== '' && value === value.trim();
const isMapping = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const DAY_MS = 864e5;
const isoDay = (date) => date.toISOString().slice(0, 10);
const addDays = (day, days) => isoDay(new Date(new Date(`${day}T00:00:00Z`).getTime() + days * DAY_MS));
const h1Of = (body) => (body.match(/^# (.+)$/m) ?? [])[1];

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function checkList(path, key, value, allowed, { min = 0, max = Infinity } = {}) {
  if (!Array.isArray(value)) return fail(path, `${key} must be a list`);
  if (value.length < min || value.length > max) fail(path, `${key} needs ${min}-${max === Infinity ? 'n' : max} entries, has ${value.length}`);
  if (new Set(value).size !== value.length) fail(path, `${key} has duplicates`);
  for (const item of value) if (!allowed.includes(item)) fail(path, `${key} has unknown value "${item}" (allowed: ${allowed.join(', ')})`);
}

const topics = loadDir('topics');
const topicSlugs = topics.map((t) => t.slug);
for (const t of topics) {
  const { title, description, order } = t.data;
  for (const key of Object.keys(t.data)) if (!['title', 'description', 'order'].includes(key)) fail(t.path, `unknown field "${key}"`);
  if (!isString(title)) fail(t.path, 'title must be a non-empty string');
  if (!isString(description)) fail(t.path, 'description must be a non-empty string');
  if (!Number.isInteger(order)) fail(t.path, 'order must be an integer');
  if (title && h1Of(t.body) !== title) fail(t.path, `H1 "${h1Of(t.body)}" differs from title "${title}"`);
  Object.assign(t, { title, description, order });
}
for (const [i, t] of topics.entries()) {
  if (topics.some((u, j) => j < i && u.order === t.order)) fail(t.path, `order ${t.order} is used twice`);
}
topics.sort((a, b) => a.order - b.order);

const ISSUE_TEMPLATE = '.github/ISSUE_TEMPLATE/suggest-a-site.yml';
const templateText = read(ISSUE_TEMPLATE);
if (!templateText) fail(ISSUE_TEMPLATE, 'missing');
else {
  let template;
  try {
    template = parse(templateText);
  } catch (error) {
    fail(ISSUE_TEMPLATE, `invalid YAML: ${error.message.split('\n')[0]}`);
  }
  if (template) {
    const optionsOf = (id, label) => {
      const item = (template.body ?? []).find((entry) => entry?.id === id);
      const options = item?.attributes?.options;
      if (!Array.isArray(options)) {
        fail(ISSUE_TEMPLATE, `missing ${id} options`);
        return null;
      }
      return options.map((option) => (label ? option?.label : option));
    };
    const checkOptions = (id, expected, label) => {
      const actual = optionsOf(id, label);
      if (!actual) return;
      if (new Set(actual).size !== actual.length) fail(ISSUE_TEMPLATE, `${id} has duplicate options`);
      const missing = expected.filter((value) => !actual.includes(value));
      const extra = actual.filter((value) => !expected.includes(value));
      if (missing.length) fail(ISSUE_TEMPLATE, `${id} is missing: ${missing.join(', ')}`);
      if (extra.length) fail(ISSUE_TEMPLATE, `${id} has unknown options: ${extra.join(', ')}`);
    };
    checkOptions('type', VOCAB.type, false);
    checkOptions('topics', topicSlugs, true);
  }
}

const sites = loadDir('sites');
const siteBySlug = Object.fromEntries(sites.map((s) => [s.slug, s]));
const siteTitles = new Map();
const today = isoDay(new Date());
for (const s of sites) {
  const d = s.data;
  for (const key of Object.keys(d)) if (!SITE_FIELDS.includes(key)) fail(s.path, `unknown field "${key}"`);
  for (const key of SITE_FIELDS) if (d[key] === undefined && !OPTIONAL.has(key)) fail(s.path, `missing field "${key}"`);
  for (const key of ['title', 'description', 'url', 'licence']) if (d[key] !== undefined && !isString(d[key])) fail(s.path, `${key} must be a non-empty single string`);
  if (isString(d.title)) {
    const key = d.title.toLocaleLowerCase('en');
    if (siteTitles.has(key)) fail(s.path, `title "${d.title}" duplicates ${siteTitles.get(key)}`);
    else siteTitles.set(key, s.path);
  }
  for (const key of OPTIONAL_TEXT) if (d[key] !== undefined && !isString(d[key])) fail(s.path, `${key} must be a non-empty string`);
  if (isString(d.description) && (d.description.length > MAX_DESCRIPTION || d.description.includes('\n'))) fail(s.path, `description must be one line of at most ${MAX_DESCRIPTION} characters`);
  if (isString(d.url) && !/^https?:\/\/\S+$/.test(d.url)) fail(s.path, `url "${d.url}" is not an http(s) URL`);
  for (const key of ['type', 'role', 'verdict', 'pricing', 'licence_class', 'status']) {
    if (d[key] !== undefined && !VOCAB[key].includes(d[key])) fail(s.path, `${key} "${d[key]}" is not one of: ${VOCAB[key].join(', ')}`);
  }
  if (d.topics !== undefined) checkList(s.path, 'topics', d.topics, topicSlugs, { min: 1, max: MAX_TOPICS });
  if (d.agent !== undefined) checkList(s.path, 'agent', d.agent, VOCAB.agent);
  if (d.related !== undefined) checkList(s.path, 'related', d.related, sites.filter((x) => x.slug !== s.slug && x.data.status !== 'removed').map((x) => x.slug), { min: 1 });
  if (d.reviewed !== undefined) {
    if (!validDate(d.reviewed)) fail(s.path, `reviewed "${d.reviewed}" must be a YYYY-MM-DD date`);
    else if (d.reviewed > today) fail(s.path, `reviewed ${d.reviewed} is in the future`);
  }
  if (d.stale_after !== undefined) {
    if (!validDate(d.stale_after)) fail(s.path, `stale_after "${d.stale_after}" must be a YYYY-MM-DD date`);
    else if (validDate(d.reviewed) && d.stale_after <= d.reviewed) fail(s.path, 'stale_after must be later than reviewed');
  }
  if (validDate(d.reviewed)) {
    const due = validDate(d.stale_after) ? d.stale_after : addDays(d.reviewed, REVIEW_DAYS);
    if (today > due) console.warn(`review due: ${s.path} (reviewed ${d.reviewed}, due ${due})`);
  }
  if (d.licences !== undefined) {
    if (!isMapping(d.licences)) fail(s.path, 'licences must be a mapping of code, assets or fonts to a licence class');
    else {
      for (const [asset, licence] of Object.entries(d.licences)) {
        if (!ASSET_LICENCES.includes(asset)) fail(s.path, `licences has unknown asset "${asset}" (allowed: ${ASSET_LICENCES.join(', ')})`);
        else if (!VOCAB.licence_class.includes(licence)) fail(s.path, `licences.${asset} "${licence}" is not one of: ${VOCAB.licence_class.join(', ')}`);
      }
    }
  }
  if (d.verdict_after_use !== undefined) {
    const used = d.verdict_after_use;
    if (!isMapping(used)) fail(s.path, 'verdict_after_use must be a mapping with verdict, date and note');
    else {
      for (const key of Object.keys(used)) if (!AFTER_USE_FIELDS.includes(key)) fail(s.path, `verdict_after_use has unknown field "${key}" (allowed: ${AFTER_USE_FIELDS.join(', ')})`);
      if (!VOCAB.after_use.includes(used.verdict)) fail(s.path, `verdict_after_use.verdict must be one of: ${VOCAB.after_use.join(', ')}`);
      if (!validDate(used.date)) fail(s.path, `verdict_after_use.date "${used.date}" must be a YYYY-MM-DD date`);
      else if (used.date > today) fail(s.path, `verdict_after_use.date ${used.date} is in the future`);
      else if (validDate(d.reviewed) && used.date < d.reviewed) fail(s.path, 'verdict_after_use.date must not be before reviewed');
      if (!isString(used.note)) fail(s.path, 'verdict_after_use.note must be a non-empty string');
    }
  }
  if (d.title && h1Of(s.body) !== d.title) fail(s.path, `H1 "${h1Of(s.body)}" differs from title "${d.title}"`);
  const headings = [...s.body.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  if (headings.join('|') !== SECTIONS.join('|')) fail(s.path, `sections must be, in order: ${SECTIONS.join(', ')}`);
  Object.assign(s, d);
  s.role = d.role ?? (d.type === 'gallery' || d.type === 'directory' ? 'finder' : 'reference');
}
const motionTokens = parseMotionTokens(read('skills/design-atlas-ui/references/resolved-conflicts.md'));
if (!motionTokens['--dur-menu']) fail('skills/design-atlas-ui/references/resolved-conflicts.md', 'motion token block not found');
const DESIGN_FILE = 'site/DESIGN.md';
if (!existsSync(join(ROOT, DESIGN_FILE))) fail(DESIGN_FILE, 'missing; it holds the atlas website identity');
else for (const message of validateDesignMd(read(DESIGN_FILE), { motionTokens })) fail(DESIGN_FILE, message);

function exitOnErrors() {
  if (!errors.length) return;
  writeSync(2, `${errors.join('\n')}\n\n${errors.length} error(s)\n`);
  process.exit(1);
}

exitOnErrors();
const listed = sites.filter((s) => s.status !== 'removed');

const shownTitle = (s) => (s.status === 'stale' || s.status === 'broken' ? `${s.title} (${s.status})` : s.title);
const cell = (text) => String(text).replace(/\|/g, '\\|');
const agentText = (s) => (s.agent?.length ? s.agent.join(', ') : 'none');

function replaceBlock(path, src, name, content) {
  const start = MARKER(name, 'start');
  const end = MARKER(name, 'end');
  const from = src.indexOf(start);
  const to = src.indexOf(end);
  if (from < 0 || to < from || src.indexOf(start, from + 1) >= 0) {
    fail(path, `needs exactly one ${start} ... ${end} block`);
    return src;
  }
  return `${src.slice(0, from + start.length)}\n${content}\n${src.slice(to)}`;
}

const outputs = new Map();

for (const t of topics) {
  const members = listed.filter((s) => s.topics?.includes(t.slug)).sort(byTitle);
  let src = replaceBlock(t.path, t.src, 'sources',
    members.map((s) => `- [${shownTitle(s)}](../sites/${s.slug}.md): ${s.description}`).join('\n'));
  const startHere = (t.body.match(/^## Start here\n([\s\S]*?)(?=^## )/m) ?? [])[1] ?? '';
  const picks = [...startHere.matchAll(/^- \[[^\]]*\]\(\.\.\/sites\/([a-z0-9-]+)\.md\)/gm)].map((m) => m[1]);
  if (picks.length > MAX_START_HERE) fail(t.path, `Start here has ${picks.length} entries; keep it to ${MAX_START_HERE}`);
  for (const slug of picks) if (!siteBySlug[slug]?.topics?.includes(t.slug)) fail(t.path, `Start here links ${slug}, which is not tagged "${t.slug}"`);
  outputs.set(t.path, src);
}

for (const s of sites) {
  if (!s.head || !Array.isArray(s.topics) || !Array.isArray(s.related)) continue;
  const crumb = `${CRUMB_PREFIX} · Topics: ${s.topics.map((t) => `[${t}](../topics/${t}.md)`).join(', ')}`;
  const withoutCrumb = s.body.replace(/^(?:\[← Atlas\]\([^)]+\) · Topics: [^\n]*\n(?:[ \t]*\n)*)+/, '');
  if (/^\[← Atlas\]/m.test(withoutCrumb)) fail(s.path, 'contains an extra Atlas breadcrumb line');
  let body = `${crumb}\n\n${withoutCrumb}`;
  const related = s.related.filter((r) => siteBySlug[r]).map((r) => `[${siteBySlug[r].title}](${r}.md)`).join(', ');
  body = body.replace(/\n## Related\n[\s\S]*$/, `\n## Related\n\n${related}\n`);
  outputs.set(s.path, s.head + body);
}

const pick = (s) => Object.fromEntries([['slug', s.slug], ['path', s.path], ...SITE_FIELDS.filter((k) => s[k] !== undefined).map((k) => [k, s[k]])]);
outputs.set('sites.json', `${JSON.stringify({
  topics: topics.map((t) => ({ slug: t.slug, path: t.path, title: t.title, description: t.description })),
  sites: listed.map(pick),
}, null, 2)}\n`);

outputs.set('skills/design-atlas-ui/scripts/validate-design-md.mjs', read('scripts/design-md.mjs'));

const SKILL_REFS = 'skills/design-atlas-research/references';
const CATALOG_FIELDS = [
  'slug', 'path', 'title', 'description', 'url', 'type', 'role', 'topics', 'verdict', 'agent',
  'pricing', 'licence_class', 'licences', 'licence', 'reviewed', 'stale_after', 'status', 'note',
  'verdict_after_use', 'related',
];
const catalogRow = (s) => JSON.stringify(Object.fromEntries(CATALOG_FIELDS.filter((k) => s[k] !== undefined).map((k) => [k, s[k]])));
const catalogAbout = {
  name: 'Design Atlas bundled catalog',
  repository: 'https://github.com/sthbryan/design-atlas',
  snapshot_of: 'main',
  latest_review: listed.map((s) => s.reviewed).sort().at(-1),
  content_licence: 'CC BY-SA 4.0, Design Atlas contributors',
};
outputs.set(`${SKILL_REFS}/catalog.json`, [
  '{',
  `"about":${JSON.stringify(catalogAbout)},`,
  '"topics":[',
  topics.map((t) => JSON.stringify({ slug: t.slug, path: t.path, title: t.title, description: t.description })).join(',\n'),
  '],',
  '"sites":[',
  listed.map(catalogRow).join(',\n'),
  ']',
  '}',
  '',
].join('\n'));

outputs.set(`${SKILL_REFS}/search-index.json`, searchIndexJson(
  listed.map((s) => searchDoc(s, s.body)),
  { name: 'Design Atlas search index', latest_review: catalogAbout.latest_review },
));

const contentSections = (body) => {
  const sections = sectionsOf(body);
  return Object.fromEntries(SECTION_CONTENT.map((name) => [name, (sections[name] ?? '').trim()]));
};
outputs.set(`${SKILL_REFS}/sections.json`, [
  '{',
  `"about":${JSON.stringify({
    name: 'Design Atlas bundled site sections',
    latest_review: catalogAbout.latest_review,
    content_licence: catalogAbout.content_licence,
    sections: SECTION_CONTENT,
    note: 'Key sections of each listed site page, without frontmatter or Related links. Pass --sections to query.mjs to add them to rows.',
  })},`,
  '"sites":{',
  listed.map((s, i) => `${JSON.stringify(s.slug)}:${JSON.stringify(contentSections(s.body))}${i < listed.length - 1 ? ',' : ''}`).join('\n'),
  '}',
  '}',
  '',
].join('\n'));

const hubSection = (body, name) => (body.match(new RegExp(`^## ${name}\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm')) ?? [])[1] ?? '';
const slugsIn = (text, pattern) => [...text.matchAll(pattern)].map((m) => `\`${m[1]}\``).join(', ');
outputs.set(`${SKILL_REFS}/hub-map.md`, [
  '# Hub map',
  '',
  `A snapshot of every hub, generated with \`catalog.json\` (latest review ${catalogAbout.latest_review}): its scope, its "Start here" picks and its adjacent hubs. Read it to choose hubs without opening them, and to widen a thin hub. When a live hub is reachable, the live hub wins.`,
  '',
  'A hub marked "none yet" has no curated picks. Query the index for its topic, then read the adjacent hubs.',
  '',
  '| Hub | Scope | Start here | Adjacent hubs |',
  '|---|---|---|---|',
  ...topics.map((t) => `| \`${t.slug}\` | ${cell(t.description)} | ${slugsIn(hubSection(t.body, 'Start here'), /\(\.\.\/sites\/([a-z0-9-]+)\.md\)/g) || 'none yet'} | ${slugsIn(hubSection(t.body, 'Related topics'), /\(([a-z0-9-]+)\.md\)/g) || 'none'} |`),
  '',
  'Every hub has the same sections: Start here, All sources, Patterns worth reusing, Pitfalls and Related topics. Read "Start here", "Patterns worth reusing" and "Pitfalls"; skip "All sources", because the index already lists them.',
  '',
].join('\n'));

const SITE = 'https://atlas.justcallmebryan.com';
const RAW = 'https://raw.githubusercontent.com/sthbryan/design-atlas/main';
const llmsSummary = '> Reviewed design references for building websites and UI, with agent skills that turn them into your own design. Every site page gives a verdict, the channels an agent can use (MCP, llms.txt, CLI, API), and the pricing and licence as checked on its review date.';

outputs.set('llms.txt', [
  '# Design Atlas',
  '',
  llmsSummary,
  '',
  `${listed.length} sites in ${topics.length} topic hubs. Licences, prices and counts are as of each page's reviewed date: re-check a licence before reusing code or assets, and treat \`not-stated\` as look-only.`,
  '',
  'To find sites, filter the index instead of reading pages: `llms-full.txt` has one line per site with type, role, topics, verdict, agent channels, licence class and review date, and `sites.json` has the same data as JSON. Then open a topic hub for its five "Start here" picks, and only the site pages you shortlisted.',
  '',
  '## Index',
  '',
  `- [llms-full.txt](${SITE}/llms-full.txt): one line per site with filterable fields, for grep`,
  `- [sites.json](${SITE}/sites.json): the same metadata as JSON, plus the topic list`,
  `- [All sites](${SITE}/sites/): the searchable list with filters`,
  '',
  '## Topics',
  '',
  ...topics.map((t) => `- [${t.title}](${SITE}/topics/${t.slug}): ${t.description}`),
  '',
  '## Agent skills',
  '',
  `- [Research](${RAW}/skills/design-atlas-research/SKILL.md): finds references in this atlas and writes a cited, licence-checked brief`,
  `- [Studio](${RAW}/skills/design-atlas-studio/SKILL.md): designs, builds and reviews UI from sketches to a tested screen`,
  `- [UI](${RAW}/skills/design-atlas-ui/SKILL.md): builds and checks UI against a project's Atlas DESIGN.md`,
  `- [Slop](${RAW}/skills/design-atlas-slop/SKILL.md): scores how generic a page looks, from 0 to 100`,
  `- [Voice](${RAW}/skills/design-atlas-voice/SKILL.md): writes and checks copy so it sounds like a person`,
  '',
  '## Optional',
  '',
  `- [AGENTS.md](${RAW}/AGENTS.md): how agents should read and edit the repository`,
  `- [Contributing](${RAW}/CONTRIBUTING.md): frontmatter fields, allowed values and how sites are reviewed`,
  `- [Website DESIGN.md](${RAW}/site/DESIGN.md): the identity of this site, in the format the UI skill reads`,
  `- [Website ATLAS.md](${RAW}/ATLAS.md): what the owner of this site chose, liked and turned down while it was designed`,
  '',
].join('\n'));

outputs.set('llms-full.txt', [
  '# Design Atlas: every site',
  '',
  llmsSummary,
  '',
  'One line per reviewed site. Each line ends with filterable fields: type, role (reference, finder or both), topics, verdict, agent (mcp, llms-txt, cli, registry, api, prompts, skill, or none), licence (a licence class) and reviewed. Links point to the site page in this repository.',
  '',
  'Example: `grep \'topics: [^;]*motion\' llms-full.txt | grep -v \'agent: none;\'`',
  '',
  '## Sites',
  '',
  ...[...listed].sort(byTitle).map((s) => `- [${shownTitle(s)}](sites/${s.slug}.md): ${s.description}; type: ${s.type}; role: ${s.role}; topics: ${s.topics.join(', ')}; verdict: ${s.verdict}; agent: ${agentText(s)}; licence: ${s.licence_class}; reviewed: ${s.reviewed}`),
  '',
].join('\n'));

const NOT_SOURCE = new Set(['.git', 'node_modules', 'site/.vitepress/dist', 'site/.vitepress/cache']);

function markdownFiles(dir = ROOT) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (NOT_SOURCE.has(entry.name) || NOT_SOURCE.has(relative(ROOT, full))) return [];
    if (entry.isDirectory()) return markdownFiles(full);
    return entry.name.endsWith('.md') || entry.name.startsWith('llms') && entry.name.endsWith('.txt') ? [relative(ROOT, full)] : [];
  });
}

for (const path of new Set([...markdownFiles(), ...[...outputs.keys()].filter((p) => !p.endsWith('.json'))])) {
  const text = outputs.get(path) ?? read(path);
  for (const comment of text.match(/<!--[\s\S]*?-->/g) ?? []) {
    if (!ALLOWED_COMMENTS.has(comment)) fail(path, `comment not allowed (only generator markers): ${comment.slice(0, 60)}`);
  }
  const prose = text.replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]*`/g, '');
  for (const [, target] of prose.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('#')) continue;
    const file = decodeURI(target.split('#')[0]);
    const full = resolve(ROOT, dirname(path), file);
    if (!existsSync(full) && !outputs.has(relative(ROOT, full))) fail(path, `broken link to ${target}`);
  }
}

exitOnErrors();

const stale = [...outputs].filter(([path, content]) => read(path) !== content).map(([path]) => path);
if (CHECK) {
  if (stale.length) {
    writeSync(2, `${stale.length} generated file(s) out of date; run bun run build:\n${stale.join('\n')}\n`);
    process.exit(1);
  }
  console.log(`ok: ${listed.length} sites, ${topics.length} topics, ${DESIGN_FILE} valid`);
} else {
  for (const path of stale) writeFileSync(join(ROOT, path), outputs.get(path));
  console.log(`built: ${listed.length} sites, ${topics.length} topics, ${stale.length} file(s) updated`);
}
