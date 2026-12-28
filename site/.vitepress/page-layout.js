// Arranges the Markdown of topic hubs and reviews into the website's page layouts at render
// time. The files in topics/ and sites/ stay as they are.
import { paperClass } from './theme/papers.js';
import { plateCredit } from './theme/plates.js';
import { describe, escapeHtml, rowHtml } from './theme/legend.js';

const RENAMED = { 'Patterns worth reusing': 'Worth reusing', 'Reusable ideas': 'Take this', Related: 'Next to it on the shelf' };

const capitalise = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// Tokens before the first h2, then one group per h2, keyed by its text.
function split(tokens) {
  const intro = [];
  const sections = new Map();
  let current = intro;
  tokens.forEach((token, i) => {
    if (token.type === 'heading_open' && token.tag === 'h2' && token.level === 0) sections.set(tokens[i + 1].content.trim(), (current = []));
    current.push(token);
  });
  return { intro, sections };
}

function rename(section, name) {
  const text = section?.[1]?.children?.find((child) => child.type === 'text');
  if (text && RENAMED[name]) text.content = RENAMED[name];
}

// The longest word of a title decides how large it can be set without breaking.
const longestWord = (text) => Math.max(...text.split(/\s+/).map((word) => word.length));

// "- **Name**: why" and "- [Name](link): why" become a name column and a text column.
function toRows(section, inline) {
  const items = section.filter((token) => token.type === 'inline' && token.level > 1);
  const ends = items.map(({ children }) => {
    const kids = children.filter((child) => child.type !== 'text' || child.content);
    const type = { strong_open: 'strong_close', link_open: 'link_close' }[kids[0]?.type];
    const end = type ? children.findIndex((child) => child.type === type) : -1;
    const next = children[end + 1];
    return end > 0 && next?.type === 'text' && /^:\s/.test(next.content) ? end : -1;
  });
  if (!items.length || ends.includes(-1)) return false;
  items.forEach((item, i) => {
    const { children } = item;
    const after = children[ends[i] + 1];
    after.content = capitalise(after.content.replace(/^:\s+/, ''));
    item.children = [
      inline('<span class="atlas-row-name">'), ...children.slice(0, ends[i] + 1),
      inline('</span><span class="atlas-row-text">'), ...children.slice(ends[i] + 1),
      inline('</span>'),
    ];
  });
  section.find((token) => token.type === 'bullet_list_open').attrJoin('class', 'atlas-rows');
  return true;
}

export function pageLayout(state, { dir, slug, topics, sites, removed }) {
  const make = (type) => (content) => Object.assign(new state.Token(type, '', 0), { content });
  const block = make('html_block');
  const inline = make('html_inline');
  const { intro, sections } = split(state.tokens);
  const take = (name) => {
    const section = sections.get(name) ?? [];
    sections.delete(name);
    rename(section, name);
    return section;
  };
  const h1 = intro.findIndex((token) => token.type === 'heading_open' && token.tag === 'h1');
  // The breadcrumb above the title is for GitHub; the navigation does that job here.
  const title = intro.slice(h1, h1 + 3);
  const lede = intro.slice(h1 + 3);
  const pair = (paper, left, right) => [
    block(`<div class="atlas-pair ${paper}"><section>`), ...left,
    block('</section><section class="atlas-pair-warn">'), ...right, block('</section></div>'),
  ];

  if (dir === 'topics') {
    const count = sites.filter((site) => site.topics?.includes(slug)).length;
    const start = take('Start here');
    toRows(start, inline);
    const pitfalls = pair(paperClass(slug), take('Patterns worth reusing'), take('Pitfalls'));
    const sources = take('All sources');
    const related = take('Related topics');
    state.tokens = [
      block(`<header class="atlas-band ${paperClass(slug)}"><div class="atlas-band-text" style="--longest:${longestWord(title[1].content)}">`),
      ...title, ...lede,
      block(`<p class="atlas-band-count">${count} sites and tools</p><p class="atlas-credit">${escapeHtml(plateCredit(slug))}</p></div><div class="atlas-band-art"><AtlasPlate name="${slug}" /></div></header>`),
      block('<section class="atlas-start">'), ...start, block('</section>'),
      ...pitfalls,
      ...[...sections.values()].flat(),
      block('<section class="atlas-sources">'), ...sources, block('</section>'),
      ...related,
    ];
    return;
  }

  const site = [...sites, ...removed].find((entry) => entry.slug === slug);
  if (!site) return;
  const paper = paperClass(site.topics[0]);
  const size = site.title.length > 24 ? 'atlas-title-long' : '';
  const crumbs = topics.filter((topic) => site.topics.includes(topic.slug))
    .sort((a, b) => site.topics.indexOf(a.slug) - site.topics.indexOf(b.slug))
    .map((topic) => `<a href="/topics/${topic.slug}">${escapeHtml(topic.title)}</a>`).join(', ');
  const open = take('When to open it');
  const useful = take('Most useful');
  const rows = toRows(useful, inline);
  const related = take('Related');
  const next = related.flatMap((token) => token.children ?? [])
    .map((child) => (child.type === 'link_open' ? child.attrGet('href') : '').match(/([a-z0-9-]+)\.md$/)?.[1])
    .map((name) => sites.find((entry) => entry.slug === name)).filter(Boolean);
  const pairs = pair(paper, take('Reusable ideas'), take('Watch out for'));
  state.tokens = [
    block(`<header class="atlas-band atlas-band--title ${paper}"><div class="atlas-band-text ${size}" style="--longest:${longestWord(site.title)}"><p class="atlas-crumbs">${crumbs}</p>`),
    ...title, block(`<p v-pre>${escapeHtml(describe(site)).replace(/`/g, '')}</p>`), ...lede,
    block('<AtlasSiteFacts /></div></header>'),
    block('<div class="atlas-review">'),
    block('<section class="atlas-split">'), ...open, block('</section>'),
    block('<section class="atlas-split">'), ...take('What it is'), block('</section>'),
    block(`<section class="${rows ? 'atlas-named' : 'atlas-split'}">`), ...useful, block('</section>'),
    ...[...sections.values()].flatMap((section) => [block('<section class="atlas-split">'), ...section, block('</section>')]),
    block('</div>'),
    ...pairs,
    ...(next.length ? [...related.slice(0, 3), block(`<ul class="gazetteer" v-pre>${next.map((entry) => `<li class="gz-row ${paperClass(entry.topics[0])}">${rowHtml(entry)}</li>`).join('')}</ul>`)] : related),
  ];
}
