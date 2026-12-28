import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { atlasLayout, designLayout, pageLayout, recommendedLayout } from './page-layout.js';

export const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const GITHUB = 'https://github.com/sthbryan/design-atlas';

export const ROUTES = {
  'README.md': 'readme.md',
  'CONTRIBUTING.md': 'contributing.md',
  'ATLAS.md': 'atlas.md',
  'site/DESIGN.md': 'design.md',
  'site/home.md': 'index.md',
  'site/skills.md': 'skills.md',
  'site/recommended-skills.md': 'skills/recommended.md',
  'site/sites.md': 'sites/index.md',
  'site/topics.md': 'topics/index.md',
};
const DIRECTORY_ROUTES = { sites: 'sites/index.md', topics: 'topics/index.md' };
const PAGE_DIRS = ['sites', 'topics'];
const KEEP = new Set(['README.md', 'CONTRIBUTING.md', 'ATLAS.md', 'site', ...PAGE_DIRS]);

export function srcExclude() {
  return readdirSync(REPO, { withFileTypes: true })
    .filter((entry) => !KEEP.has(entry.name))
    .map((entry) => (entry.isDirectory() ? `${entry.name}/**` : entry.name));
}

const isPageSource = (rel) => rel in ROUTES || PAGE_DIRS.some((dir) => new RegExp(`^${dir}/[^/]+\\.md$`).test(rel));

function frontmatter(file) {
  const match = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n/);
  return match ? parse(match[1]) ?? {} : {};
}

function loadDir(dir) {
  return readdirSync(join(REPO, dir))
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => ({ slug: file.slice(0, -3), ...frontmatter(join(REPO, dir, file)) }));
}

const byTitle = (a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' });

export const loadTopics = () => loadDir('topics').sort((a, b) => a.order - b.order);
export const loadSites = () => loadDir('sites').filter((site) => site.status !== 'removed').sort(byTitle);
const loadRemoved = () => loadDir('sites').filter((site) => site.status === 'removed');
export const removedPaths = () => new Set(loadRemoved().map((site) => `sites/${site.slug}`));

function repoLink(href, sourceFile) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('#') || href.startsWith('/')) return null;
  const [path, hash = ''] = href.split(/(?=#)/);
  const target = resolve(dirname(sourceFile), decodeURI(path));
  const rel = relative(REPO, target).split('\\').join('/');
  if (rel.startsWith('..')) return null;
  if (isPageSource(rel)) return `/${ROUTES[rel] ?? rel}${hash}`;
  if (rel in DIRECTORY_ROUTES) return `/${DIRECTORY_ROUTES[rel]}${hash}`;
  if (!existsSync(target)) return null;
  const kind = statSync(target).isDirectory() ? 'tree' : 'blob';
  return `${GITHUB}/${kind}/main/${rel}${hash}`;
}

function rewriteLinks(state) {
  const source = state.env.realPath ?? state.env.path;
  if (!source) return;
  for (const block of state.tokens) {
    for (const token of block.children ?? []) {
      if (token.type !== 'link_open') continue;
      const next = repoLink(token.attrGet('href') ?? '', source);
      if (next) token.attrSet('href', next);
    }
  }
}

// Pages with their own arrangement; every other one is plain Markdown.
const LAYOUTS = {
  'ATLAS.md': atlasLayout,
  'site/recommended-skills.md': recommendedLayout,
  'site/DESIGN.md': (state) => {
    const css = readFileSync(join(REPO, 'site/.vitepress/theme/style.css'), 'utf8').match(/:root\.dark \{([\s\S]*?)\}/)[1];
    designLayout(state, frontmatter(join(REPO, 'site/DESIGN.md')), Object.fromEntries([...css.matchAll(/--color-([a-z-]+): (#[0-9A-F]{6})/g)].map((match) => match.slice(1))));
  },
};

export function atlasMarkdown(md) {
  const sites = loadSites();
  const topics = loadTopics();
  const removed = loadRemoved();
  md.core.ruler.push('atlas_repo_links', rewriteLinks);
  md.core.ruler.push('atlas_layout', (state) => {
    const [dir, file, deeper] = relative(REPO, state.env.realPath ?? state.env.path ?? '').split('\\').join('/').split('/');
    const layout = LAYOUTS[file ? `${dir}/${file}` : dir];
    if (layout && !deeper) layout(state);
    else if (file && !deeper && PAGE_DIRS.includes(dir)) pageLayout(state, { dir, slug: file.replace(/\.md$/, ''), topics, sites, removed });
  });
}
