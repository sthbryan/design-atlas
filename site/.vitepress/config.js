import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { transformWithEsbuild } from 'vite';
import { defineConfig } from 'vitepress';
import { GITHUB, ROUTES, atlasMarkdown, removedPaths, srcExclude } from './atlas.js';
import { renderSearch } from './search.js';
import { paperClass, papersCss } from './theme/papers.js';

const HERE = fileURLToPath(new URL('.', import.meta.url));
let searchIndexHref = null;

// The local search index is a hashed chunk, so its URL only exists once the
// client bundle is on disk. Pages render after that, during the same build.
function searchIndexUrl() {
  if (process.env.NODE_ENV !== 'production') return null;
  if (searchIndexHref) return searchIndexHref;
  try {
    const chunks = join(HERE, 'dist/assets/chunks');
    const file = readdirSync(chunks).find((name) => /^@localSearchIndexroot\..+\.js$/.test(name));
    if (file) searchIndexHref = `/assets/chunks/${file}`;
  } catch {}
  return searchIndexHref;
}

const SITE_URL = 'https://atlas.justcallmebryan.com/';
const SOCIAL_IMAGE = new URL('og.png', SITE_URL).href;

function publicUrl(relativePath) {
  const path = ROUTES[relativePath] ?? relativePath;
  const route = path.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
  return new URL(route, SITE_URL).href;
}

export default defineConfig({
  lang: 'en',
  title: 'Design Atlas',
  description: 'Reviewed design references for building websites and UI, with how each one plugs into a coding agent.',
  srcDir: '..',
  srcExclude: srcExclude(),
  rewrites: ROUTES,
  cleanUrls: true,
  // Removed reviews keep their address for old links, but nothing should lead new readers there.
  sitemap: {
    hostname: SITE_URL,
    transformItems: (items) => {
      const removed = removedPaths();
      return items.filter((item) => !removed.has(item.url));
    },
  },
  appearance: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/besley-latin.woff2', crossorigin: '' }],
    ['style', {}, papersCss],
    // Pick the home plate before first paint and keep it for the browser session, so a reload
    // shows the same one; ?plate= forces one without storing it. Preload its image, and mark the
    // page as scrolled from here rather than from Vue, so the navigation never flashes its
    // background before hydration. To add a plate, list it (with its image) here, in AtlasHero.vue and in
    // the plate visibility rules in style.css.
    ['script', {}, "(()=>{const m={belvedere:'/apollo-goltzius.webp',parnassus:'/apollo-parnassus.webp',minerva:'/minerva-della-bella.webp',pantheon:'/pantheon-piranesi.webp'},p=Object.keys(m),k='atlas-plate',r=document.documentElement,q=new URLSearchParams(location.search).get('plate');let v=p.includes(q)?q:null;if(!v){try{v=sessionStorage.getItem(k)}catch{}if(!p.includes(v)){v=p[Math.random()*p.length|0];try{sessionStorage.setItem(k,v)}catch{}}}r.dataset.plate=v;if(location.pathname==='/'||location.pathname==='/index.html'){const l=document.createElement('link');l.rel='preload';l.as='image';l.href=m[v];l.fetchPriority='high';document.head.appendChild(l)}const s=()=>r.classList.toggle('atlas-scrolled',scrollY>0);s();addEventListener('scroll',s,{passive:true})})()"],
    ['script', { type: 'module', src: '/plate.js' }],
    ['meta', { name: 'theme-color', content: '#FCFCFC', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#121212', media: '(prefers-color-scheme: dark)' }],
    ['meta', { property: 'og:site_name', content: 'Design Atlas' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: SOCIAL_IMAGE }],
    ['meta', { property: 'og:image:alt', content: 'Design Atlas: reviewed references for websites and UI' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['script', { type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Design Atlas',
      url: SITE_URL,
      description: 'Reviewed design references for building websites and UI, with how each one plugs into a coding agent.',
      inLanguage: 'en',
    })],
  ],
  async buildEnd({ outDir }) {
    // Agents look for these at the site root.
    for (const name of ['llms.txt', 'llms-full.txt', 'sites.json']) writeFileSync(join(outDir, name), readFileSync(join(HERE, '../..', name)));
    const file = join(outDir, 'plate.js');
    if (!existsSync(file)) return;
    const { code } = await transformWithEsbuild(readFileSync(file, 'utf8'), file, { minify: true, format: 'esm' });
    writeFileSync(file, code);
  },
  transformHead({ pageData, title, description }) {
    const url = publicUrl(pageData.relativePath);
    const searchHref = searchIndexUrl();
    return [
      ...(searchHref ? [['meta', { name: 'atlas-search-index', content: searchHref }]] : []),
      ...(pageData.frontmatter.status === 'removed' ? [['meta', { name: 'robots', content: 'noindex' }]] : []),
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: SOCIAL_IMAGE }],
    ];
  },
  markdown: {
    externalLinks: { target: '_blank', rel: 'noopener noreferrer' },
    config: atlasMarkdown,
  },
  transformPageData(pageData) {
    const path = pageData.relativePath;
    const { reviewed } = pageData.frontmatter;
    if (reviewed instanceof Date) pageData.frontmatter.reviewed = reviewed.toISOString().slice(0, 10);
    const [dir, file] = path.split('/');
    // atlas-bleed: the page opens with a full-width band in its paper colour, under the navigation.
    if (path === 'index.md') pageData.frontmatter.pageClass = 'atlas-home';
    else if (path === 'design.md') pageData.frontmatter.pageClass = `atlas-bleed ${paperClass('design-md')}`;
    else if (path === 'skills/recommended.md') pageData.frontmatter.pageClass = 'skills-others';
    else if (path === 'sites/index.md') pageData.frontmatter.pageClass = `atlas-bleed ${paperClass('inspiration')}`;
    else if (dir === 'sites') pageData.frontmatter.pageClass = `atlas-bleed ${paperClass(pageData.frontmatter.topics[0])}`;
    else if (dir === 'topics' && path !== 'topics/index.md') pageData.frontmatter.pageClass = `atlas-bleed ${paperClass(file.slice(0, -3))}`;
  },
  themeConfig: {
    logo: { src: '/favicon.svg', alt: '', width: 24, height: 24 },
    siteTitle: 'Design Atlas',
    nav: [
      { text: 'Topics', link: '/topics/', activeMatch: '^/topics/' },
      { text: 'Sites', link: '/sites/', activeMatch: '^/sites/' },
      { text: 'Skills', link: '/skills', activeMatch: '^/skills' },
      { text: 'DESIGN.md', link: '/design' },
    ],
    socialLinks: [{ icon: 'github', link: GITHUB, ariaLabel: 'Design Atlas on GitHub' }],
    sidebar: false,
    aside: false,
    outline: false,
    search: {
      provider: 'local',
      options: {
        _render: renderSearch,
        // Whole-word prefix matches only, so results never light up stray letters inside other words.
        miniSearch: { searchOptions: { fuzzy: false, prefix: true, boost: { title: 4, text: 2, titles: 1 } } },
        translations: { button: { buttonText: 'Search', buttonAriaLabel: 'Search the atlas' }, modal: { displayDetails: 'Show excerpts', resetButtonTitle: 'Clear the search', noResultsText: 'Nothing matches', footer: { selectText: 'open', navigateText: 'move', closeText: 'close' } } },
      },
    },
    docFooter: { prev: false, next: false },
    externalLinkIcon: false,
  },
});
