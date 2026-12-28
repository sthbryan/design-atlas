// Arranges the Markdown of topic hubs and reviews into the website's page layouts at render
// time. The files in topics/ and sites/ stay as they are.
import { paperClass } from './theme/papers.js';
import { PAPERS, plateCredit } from './theme/plates.js';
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

// "- Label: text" becomes a name column and a text column.
function labelRows(section, inline) {
  for (const list of section.filter((token) => token.type === 'bullet_list_open')) {
    const from = section.indexOf(list);
    const items = section.slice(from, section.findIndex((token, i) => i > from && token.type === 'bullet_list_close' && token.level === list.level))
      .filter((token) => token.type === 'inline');
    const labels = items.map((item) => item.children[0]?.type === 'text' && item.children[0].content.match(/^([^:.]{2,40}):\s+([\s\S]*)$/));
    if (!items.length || labels.some((label) => !label)) continue;
    items.forEach((item, i) => {
      const [first, ...rest] = item.children;
      first.content = capitalise(labels[i][2]);
      item.children = [inline(`<span class="atlas-row-name">${escapeHtml(labels[i][1])}</span><span class="atlas-row-text">`), first, ...rest, inline('</span>')];
    });
    list.attrJoin('class', 'atlas-rows');
  }
}

const SAMPLES = {
  display: 'The library of design', 'heading-2': 'Start here', 'heading-3': 'Worth reusing', entry: 'Typography and styles',
  quote: '“Our checkout feels generic. Show me five ways it could look.”', body: 'Websites, tools and agent skills, each reviewed for what works and where it falls short.',
  'body-sm': 'Curated product UI transitions as portable CSS.', label: 'Very useful', code: 'npx skills add sthbryan/design-atlas',
};

// DESIGN.md shows the values it lists. Everything drawn here is read from the file itself.
export function designLayout(state, tokens, dark) {
  const make = (type) => (content) => Object.assign(new state.Token(type, '', 0), { content });
  const block = make('html_block');
  const inline = make('html_inline');
  const { intro, sections } = split(state.tokens);
  const h1 = intro.findIndex((token) => token.type === 'heading_open' && token.tag === 'h1');
  const colors = Object.entries(tokens.colors);
  const themed = colors.filter(([name]) => !/^(paper|ink)-/.test(name));
  const shown = {
    Colors: `<div class="design-papers">${Object.entries(PAPERS).map(([name, { paper, ink }]) => `<div class="paper-${name}"><strong>${capitalise(name)}</strong>${paper}<br>${ink}</div>`).join('')}</div>`
      + `<div class="design-themes">${themed.map(([name, light]) => `<div><i style="--light:${light};--dark:${dark[name] ?? light}"></i><strong>${name}</strong><span>${light}<br>${dark[name] ?? light}</span></div>`).join('')}</div>`,
    Typography: `<div class="design-type">${Object.entries(tokens.typography).map(([name, type]) => `<div><small><strong>${name}</strong>${type.fontSize}, ${type.fontWeight}</small><span style="font:${type.fontWeight} min(${type.fontSize}, 11vw)/${type.lineHeight} ${escapeHtml(type.fontFamily)};letter-spacing:${type.letterSpacing}">${SAMPLES[name] ?? name}</span></div>`).join('')}</div>`,
    'Layout and spacing': `<div class="design-space">${Object.values(tokens.spacing).map((size) => `<div style="--size:${size}"><i></i>${size}</div>`).join('')}</div>`,
    Shapes: `<div class="design-corners">${Object.entries(tokens.rounded).filter(([name]) => name !== 'pill').map(([name, size]) => `<div style="--size:${size}"><i></i>${name}, ${size}</div>`).join('')}</div>`,
  };
  const folded = { Colors: 'Every colour, its job and its measured contrast', Typography: 'Every size, with its use' };
  const contents = [];
  const body = [...sections].flatMap(([name, section]) => {
    contents.push(`<a href="#${section[0].attrGet('id')}">${escapeHtml(name)}</a>`);
    if (name === "Do's and Don'ts") {
      const items = section.filter((token) => token.type === 'inline' && token.level > 1);
      const side = (label) => items.filter((item) => item.content.startsWith(`${label}: `)).flatMap((item) => {
        item.children[0].content = capitalise(item.children[0].content.slice(label.length + 2));
        return [block('<li>'), item, block('</li>')];
      });
      return [
        block(`<section class="design-section">`), ...section.slice(0, 3), block('</section>'),
        block(`<div class="atlas-pair ${paperClass('design-md')}"><section><h3>Do</h3><ul>`), ...side('Do'),
        block('</ul></section><section class="atlas-pair-warn"><h3>Don\'t</h3><ul>'), ...side("Don't"), block('</ul></section></div>'),
      ];
    }
    labelRows(section, inline);
    const from = section.findIndex((token) => token.type === 'table_open');
    const to = section.findIndex((token) => token.type === 'table_close');
    const rest = section.slice(3);
    const inner = folded[name] && from > 0
      ? [...(name === 'Colors' ? [...section.slice(3, from), block(shown[name])] : [block(shown[name]), ...section.slice(3, from)]), block(`<details><summary>${folded[name]}</summary>`), ...section.slice(from, to + 1), block('</details>'), ...section.slice(to + 1)]
      : [...(shown[name] ? [block(shown[name])] : []), ...rest];
    return [block('<section class="design-section">'), ...section.slice(0, 3), ...inner, block('</section>')];
  });
  state.tokens = [
    block(`<header class="atlas-band ${paperClass('design-md')}"><div class="atlas-band-text" style="--longest:12">`),
    ...intro.slice(h1),
    block(`<p class="atlas-credit">${escapeHtml(plateCredit('design-md'))}</p></div><div class="atlas-band-art"><AtlasPlate name="design-md" /></div></header>`),
    block(`<nav class="design-contents" aria-label="Sections">${contents.join('')}</nav>`),
    ...body,
  ];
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
