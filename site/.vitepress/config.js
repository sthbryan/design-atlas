import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vitepress';
import { ROUTES, atlasMarkdown, removedPaths, srcExclude } from './atlas.js';
import { paperClass, papersCss } from './theme/papers.js';

const HERE = fileURLToPath(new URL('.', import.meta.url));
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
  // Every page used to carry the addresses of all the others; now they share one cached file.
  metaChunk: true,
  router: { prefetchLinks: false },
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
    ['link', { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/bodoni-moda.woff2', crossorigin: '' }],
    ['style', {}, papersCss],
    // Marks the start of the page before first paint, so the navigation never flashes: on the home
    // it waits for the first scroll, and over a band it stays transparent until then.
    ['script', {}, "(()=>{const c=document.documentElement.classList,s=()=>{const y=scrollY,h=location.pathname==='/';c.toggle('atlas-top',y<=(h?40:0));c.toggle('atlas-cover',h&&y<innerHeight*.9)};s();addEventListener('scroll',s,{passive:true})})()"],
    ['meta', { name: 'theme-color', content: '#FCFCFA', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#171614', media: '(prefers-color-scheme: dark)' }],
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
    for (const name of ['llms.txt', 'llms-full.txt', 'sites.json', 'ATLAS.md']) writeFileSync(join(outDir, name), readFileSync(join(HERE, '../..', name)));
    writeFileSync(join(outDir, 'DESIGN.md'), readFileSync(join(HERE, '../DESIGN.md')));
  },
  transformHead({ pageData, title, description }) {
    const url = publicUrl(pageData.relativePath);
    const image = { rel: 'preload', as: 'image', type: 'image/avif', fetchpriority: 'high' };
    return [
      ...(pageData.relativePath === 'index.md' ? [
        ['link', { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/bodoni-moda-italic.woff2', crossorigin: '' }],
        ['link', { ...image, href: '/art/rome-1920.avif', imagesrcset: '/art/rome-1920.avif 1x, /art/rome-2880.avif 2x', media: '(min-width: 761px)' }],
        ['link', { ...image, href: '/art/rome-s.avif', media: '(max-width: 760px)' }],
      ] : []),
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
  // Images are plain files in public/. Without this, Vue makes a script out of each address.
  vue: { template: { transformAssetUrls: false } },
  markdown: {
    externalLinks: { target: '_blank', rel: 'noopener noreferrer' },
    config: atlasMarkdown,
  },
  transformPageData(pageData) {
    const path = pageData.relativePath;
    const { reviewed } = pageData.frontmatter;
    if (reviewed instanceof Date) pageData.frontmatter.reviewed = reviewed.toISOString().slice(0, 10);
    const [dir, file] = path.split('/');
    // bleed: the page opens with a full-width band in its paper colour, under the navigation.
    const bleed = (name) => `bleed ${paperClass(name)}`;
    const home = { 'index.md': 'home', 'design.md': bleed('design-md'), 'atlas.md': bleed('research'), 'sites/index.md': bleed('inspiration'), 'readme.md': 'plain', 'contributing.md': 'plain' };
    if (home[path]) pageData.frontmatter.pageClass = home[path];
    else if (dir === 'sites') pageData.frontmatter.pageClass = bleed(pageData.frontmatter.topics[0]);
    else if (dir === 'topics' && path !== 'topics/index.md') pageData.frontmatter.pageClass = bleed(file.slice(0, -3));
  },
});
