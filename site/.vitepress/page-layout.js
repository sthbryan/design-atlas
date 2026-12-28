// Arranges Markdown into the website's page layouts at render time. The files stay as they are.
import { paperClass } from './theme/papers.js';
import { PAPERS, creditHtml, printHtml } from './theme/plates.js';
import { STATUS, VERDICTS, agentText, capitalise, dateText, describe, escapeHtml, licenceGroup, rowHtml, words } from './theme/legend.js';

const RENAMED = { 'Patterns worth reusing': 'Worth reusing', Pitfalls: 'What goes wrong', 'Reusable ideas': 'Take this', 'Using it with agents': 'With an agent', Related: 'Next to it on the shelf' };
const NUMBERS = ['', 'this one', 'these two', 'these three', 'these four', 'these five'];
const SHOWN_LINES = 4;
const SHOWN_ROWS = 12;
export const FULL_LIST = 50;

const maker = (state) => (type) => (content) => Object.assign(new state.Token(type, '', 0), { content });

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

function setHeading(section, text) {
  const node = section[1]?.children?.find((child) => child.type === 'text');
  if (node && text) node.content = text;
}

// "- **Name**: why", "- [Name](link): why" and "- Label: why" become a name column and a text column.
function toRows(section, inline, plain = false) {
  for (const list of section.filter((token) => token.type === 'bullet_list_open' && token.level === 0)) {
    const from = section.indexOf(list);
    const to = section.findIndex((token, i) => i > from && token.type === 'bullet_list_close' && token.level === 0);
    const items = section.slice(from, to).filter((token) => token.type === 'inline');
    const parts = items.map(({ children }) => {
      const first = children.findIndex((child) => child.type !== 'text' || child.content);
      const close = { strong_open: 'strong_close', link_open: 'link_close' }[children[first]?.type];
      if (close) {
        const end = children.findIndex((child) => child.type === close);
        const next = children[end + 1];
        return next?.type === 'text' && /^:\s/.test(next.content) && { name: children.slice(first, end + 1), text: children.slice(end + 1), cut: /^:\s+/ };
      }
      const label = plain && children[first]?.type === 'text' && children[first].content.match(/^([^:.]{2,40}):\s/);
      return label && { name: [inline(escapeHtml(label[1]))], text: children.slice(first), cut: /^[^:]+:\s+/ };
    });
    if (!parts.length || parts.some((part) => !part)) continue;
    items.forEach((item, i) => {
      const { name, text, cut } = parts[i];
      text[0].content = capitalise(text[0].content.replace(cut, ''));
      item.children = [inline('<span class="e">'), ...name, inline('</span><span>'), ...text, inline('</span>')];
    });
    list.attrJoin('class', 'rows');
  }
  return section;
}

// Long lists show their first lines and fold the rest.
function fold(section, block) {
  const ends = section.flatMap((token, i) => (token.type === 'list_item_close' && token.level === 1 ? [i] : []));
  if (ends.length <= SHOWN_LINES + 1) return section;
  const cut = ends[SHOWN_LINES - 1] + 1;
  const close = section.findLastIndex((token) => token.type === 'bullet_list_close' && token.level === 0);
  return [...section.slice(0, cut), block(`</ul><details><summary>${ends.length - SHOWN_LINES} more</summary><ul>`), ...section.slice(cut, close + 1), block('</details>'), ...section.slice(close + 1)];
}

const band = (paper, name, before, eager = true) => [
  `<header class="band ${paper}"><div class="band-text">${before}`,
  `</div>${printHtml(name, { wide: true, eager })}</header>`,
];

const SAMPLES = {
  display: 'The library of <em>design</em>', 'heading-1': 'Typography and styles', 'heading-2': 'Open these five first', entry: 'Phosphor',
  quote: '“How generic is it now?”', body: 'Each one is reviewed for what works, where it falls short and what you can reuse.',
  'body-sm': 'Curated product UI transitions as portable CSS.', label: 'Very useful', code: 'npx skills add sthbryan/design-atlas',
};

// DESIGN.md shows the values it lists. Everything drawn here is read from the file itself.
export function designLayout(state, tokens, dark) {
  const block = maker(state)('html_block');
  const inline = maker(state)('html_inline');
  const { intro, sections } = split(state.tokens);
  const h1 = intro.findIndex((token) => token.type === 'heading_open' && token.tag === 'h1');
  const themed = Object.entries(tokens.colors).filter(([name]) => !/^(paper|ink)-/.test(name));
  const shown = {
    Colors: `<div class="papers">${Object.entries(PAPERS).map(([name, { paper, ink }]) => `<div class="paper-${name}"><strong class="e">${capitalise(name)}</strong><span>${paper}<br>${ink}</span></div>`).join('')}</div>`
      + `<div class="swatches">${themed.map(([name, light]) => `<div><i style="--light:${light};--dark:${dark[name] ?? light}"></i><strong>${name}</strong><span>${light}<br>${dark[name] ?? light}</span></div>`).join('')}</div>`,
    Typography: Object.entries(tokens.typography).map(([name, type]) => `<div class="spec"><small>${name}<br>${type.fontSize}, ${type.fontWeight}</small><span style="font:${type.fontWeight} min(${type.fontSize}, max(7vw, 38px))/${type.lineHeight} ${escapeHtml(type.fontFamily)};letter-spacing:${type.letterSpacing}">${SAMPLES[name] ?? name}</span></div>`).join(''),
    'Layout and spacing': `<div class="bars">${Object.values(tokens.spacing).map((size) => `<span><i style="width:${size};height:${size}"></i>${size}</span>`).join('')}</div>`,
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
      return [block('<section class="sec two"><div><h2>Always</h2><ul>'), ...side('Do'), block('</ul></div><div><h2>Never</h2><ul>'), ...side("Don't"), block('</ul></div></section>')];
    }
    toRows(section, inline, true);
    const from = section.findIndex((token) => token.type === 'table_open');
    const to = section.findIndex((token) => token.type === 'table_close');
    const inner = folded[name] && from > 0
      ? [...(name === 'Colors' ? [...section.slice(3, from), block(shown[name])] : [block(shown[name]), ...section.slice(3, from)]), block(`<details><summary>${folded[name]}</summary>`), ...section.slice(from, to + 1), block('</details>'), ...section.slice(to + 1)]
      : [...(shown[name] ? [block(shown[name])] : []), ...section.slice(3)];
    return [block('<section class="grp">'), ...section.slice(0, 3), block('<div class="doc">'), ...inner, block('</div></section>')];
  });
  setHeading(intro.slice(h1), 'How this site is drawn');
  const [open, close] = band(paperClass('design-md'), 'design-md', '');
  state.tokens = [
    block(open), ...intro.slice(h1, h1 + 3),
    block(`<p class="d">The colours, type and rules behind Design Atlas, in one file your agent can read.</p><p><CopyFile href="/DESIGN.md" name="DESIGN.md" /></p>${creditHtml('design-md')}${close}`),
    block(`<nav class="contents" aria-label="Sections">${contents.join('')}</nav>`),
    ...body,
  ];
}

const MEMORY = {
  'Where it runs': ['Where people see it', 'Screen sizes come first, so mockups are drawn at the size you’ll really look at.'],
  Chosen: ['What you asked for', 'Looks you decided on, in your words. Checks for generic design leave them alone.'],
  Keep: ['What you liked', 'These parts stay exactly as they were while everything else changes.'],
  Avoid: ['What you turned down', 'With the reason, so it doesn’t come back three weeks later.'],
  Rounds: ['How it got here', 'One line for each round of mockups.'],
  References: ['Where the ideas came from', 'And what was taken from each one.'],
  Open: ['What nobody has decided', 'The agent asks about these instead of guessing.'],
};

// ATLAS.md, section by section, as it is written in the file.
export function atlasLayout(state) {
  const block = maker(state)('html_block');
  const parts = state.src.replace(/^---\n[\s\S]*?\n---\n/, '').split(/^(?=## )/m).slice(1).map((text) => text.trim());
  const rows = parts.map((text) => {
    const name = text.slice(3).split('\n', 1)[0];
    const [title, about] = MEMORY[name] ?? [name, ''];
    return `<div class="an"><div><h3>${title}</h3><p>${about}</p></div><pre v-pre tabindex="0">${escapeHtml(text)}</pre></div>`;
  });
  const [open, close] = band(paperClass('research'), 'research', '<h1>What the agent remembers</h1>');
  state.tokens = [block(`${open}<p class="d">ATLAS.md is the design memory of a project. DESIGN.md says what the design is; this one says what you already answered.</p><p><CopyFile href="/ATLAS.md" name="ATLAS.md" /></p>${creditHtml('research')}${close}
<section class="sec"><h2>Ours, line by line</h2><p class="lead">This is the file for the site you’re reading. The quotes are the owner’s, translated from Spanish.</p>${rows.join('')}</section>
<section class="sec two sec-next"><div><h2>When it’s written</h2><ul><li>Studio asks once, after you’ve answered the first mockups. Say no and it never creates the file.</li><li>After that it updates the file each time you react to a mockup.</li></ul></div><div><h2>What stays out</h2><ul><li>Colours, sizes and rules. Those belong in <a href="/design">DESIGN.md</a>.</li><li>Names, client details and private links, since the file may be public with your code.</li></ul></div></section>`)];
}

// Tables of skills become a list with a command you can copy; the rest of each group stays as written.
export function recommendedLayout(state) {
  const block = maker(state)('html_block');
  const { intro, sections } = split(state.tokens);
  const body = [...sections.values()].flatMap((section) => {
    const from = section.findIndex((token) => token.type === 'tbody_open');
    const inner = [];
    if (from < 0) inner.push(...section.slice(3));
    else {
      const cells = section.slice(from).filter((token) => token.type === 'inline');
      // Skills have a third column, the command; sites are a name and what it's for.
      const columns = section.filter((token) => token.type === 'th_open').length;
      for (let i = 0; i < cells.length; i += columns) {
        const [name, does, install] = cells.slice(i, i + columns);
        if (!install) { inner.push(block('<div class="rec"><h3>'), name, block('</h3><p>'), does, block('</p></div>')); continue; }
        const gap = name.children.findIndex((child) => child.type === 'text' && child.content.includes('·'));
        const part = (children) => Object.assign(new state.Token('inline', '', 0), { children, content: '' });
        const source = name.children.slice(gap + 1);
        const label = source.find((child) => child.type === 'text');
        if (label) label.content = 'Source';
        inner.push(block('<div class="rec"><div class="hh"><h3>'), part(name.children.slice(0, gap)), block('</h3>'), part(source), block('</div><p>'), does, block('</p>'));
        const code = install.children.find((child) => child.type === 'code_inline');
        if (code) inner.push(Object.assign(new state.Token('fence', 'code', 0), { info: 'sh', content: `${code.content}\n`, map: [0, 1], markup: '```' }));
        inner.push(block('</div>'));
      }
    }
    return [block('<section class="grp">'), ...section.slice(0, 3), block('<div class="doc">'), ...inner, block('</div></section>')];
  });
  state.tokens = [block('<section class="sec sec-top">'), ...intro, block('</section>'), ...body];
}

function factsHtml(site, topics) {
  let host = site.url;
  try { host = new URL(site.url).host.replace(/^www\./, ''); } catch {}
  const plain = (text) => escapeHtml(String(text ?? '').replace(/`([^`]*)`/g, '$1'));
  const inTopics = topics.filter((topic) => site.topics.includes(topic.slug)).sort((a, b) => site.topics.indexOf(a.slug) - site.topics.indexOf(b.slug));
  const date = site.reviewed instanceof Date ? site.reviewed.toISOString().slice(0, 10) : site.reviewed;
  const facts = [
    ['Verdict', VERDICTS[site.verdict] ?? words(site.verdict)],
    ['Reuse', licenceGroup(site.licence_class).label],
    ['Price', capitalise(words(site.pricing ?? 'not-stated'))],
    ['For agents', capitalise(escapeHtml(agentText(site.agent)))],
    ['Reviewed', `<time datetime="${date}">${dateText(date)}</time>`],
    ['Topics', inTopics.map((topic) => `<a href="/topics/${topic.slug}">${escapeHtml(topic.title)}</a>`).join(', ')],
  ];
  const visit = site.status === 'removed'
    ? `<p>The atlas no longer links to ${escapeHtml(host)}.</p>`
    : `<p class="visit"><a class="btn" href="${escapeHtml(site.url)}" target="_blank" rel="noopener noreferrer">Open ${escapeHtml(host)}</a>${STATUS[site.status] ? ` <span>${STATUS[site.status]}</span>` : ''}</p>`;
  return {
    top: `${visit}<dl class="facts" v-pre>${facts.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>`,
    licence: `<section class="sec sec-next" v-pre><h2>Before you copy anything</h2><p class="lead">${capitalise(plain(site.licence))}</p>${site.note ? `<p class="lead">${plain(site.note)}</p>` : ''}</section>`,
  };
}

export function pageLayout(state, { dir, slug, topics, sites, removed }) {
  const block = maker(state)('html_block');
  const inline = maker(state)('html_inline');
  const { intro, sections } = split(state.tokens);
  const take = (name) => {
    const section = sections.get(name) ?? [];
    sections.delete(name);
    setHeading(section, RENAMED[name]);
    return section;
  };
  const h1 = intro.findIndex((token) => token.type === 'heading_open' && token.tag === 'h1');
  // The breadcrumb above the title is for GitHub; the navigation does that job here.
  const title = intro.slice(h1, h1 + 3);
  const lede = intro.slice(h1 + 3);
  const two = (left, right, next = '') => (left.length || right.length ? [block(`<section class="sec two ${next}"><div>`), ...fold(left, block), block('</div><div>'), ...fold(right, block), block('</div></section>')] : []);
  const list = (rows) => `<ul class="list" v-pre>${rows.map((site) => `<li>${rowHtml(site)}</li>`).join('')}</ul>`;

  if (dir === 'topics') {
    const topic = topics.find((entry) => entry.slug === slug);
    const all = sites.filter((site) => site.topics?.includes(slug));
    const start = toRows(take('Start here'), inline);
    const first = new Set(start.flatMap((token) => token.children ?? []).flatMap((child) => (child.type === 'link_open' ? child.attrGet('href').match(/^\/sites\/([\w-]+)\.md$/)?.[1] ?? [] : [])));
    setHeading(start, `Open ${NUMBERS[first.size] ?? 'these'} first`);
    const rank = Object.keys(VERDICTS);
    const rest = all.filter((site) => !first.has(site.slug)).sort((a, b) => rank.indexOf(a.verdict) - rank.indexOf(b.verdict));
    const shown = all.length > FULL_LIST ? rest.slice(0, SHOWN_ROWS) : rest;
    const pairs = two(take('Patterns worth reusing'), take('Pitfalls'), 'sec-next');
    take('All sources');
    const related = take('Related topics');
    const [open, close] = band(paperClass(slug), slug, '');
    // A short introduction fits in the band; a long one goes below it, under the topic's description.
    const text = lede.filter((token) => token.type === 'inline');
    const fits = text.length === 1 && text[0].content.length <= 180;
    const about = [block(`<p class="d">${all.length} sites. `), ...(fits ? text : [block(escapeHtml(capitalise(topic.description)))]), block(`</p>${creditHtml(slug)}${close}`)];
    state.tokens = [
      block(open), ...title, ...about,
      block('<section class="sec">'), ...(fits ? [] : [block('<div class="lead">'), ...lede, block('</div>')]), ...start, block('</section>'),
      ...pairs,
      ...[...sections.values()].flatMap((section) => [block('<section class="sec sec-next doc">'), ...section, block('</section>')]),
      block(`<section class="sec sec-next"><h2>The rest of ${escapeHtml(topic.title)}</h2>${list(shown)}${shown.length < rest.length ? `<p class="more"><a class="btn" href="/sites/?topic=${slug}">See all ${all.length}</a></p>` : ''}</section><section class="sec sec-next near">`),
      ...related, block('</section>'),
    ];
    return;
  }

  const site = [...sites, ...removed].find((entry) => entry.slug === slug);
  if (!site) return;
  const facts = factsHtml(site, topics);
  const next = take('Related').flatMap((token) => token.children ?? [])
    .map((child) => (child.type === 'link_open' ? child.attrGet('href') : '').match(/([\w-]+)\.md$/)?.[1])
    .map((name) => sites.find((entry) => entry.slug === name)).filter(Boolean);
  const [open, close] = band(paperClass(site.topics[0]), site.topics[0], '');
  state.tokens = [
    block(open), ...title, block(`<p class="d" v-pre>${escapeHtml(describe(site)).replace(/`/g, '')}</p>`), ...lede, block(facts.top + close),
    ...two(take('Reusable ideas'), take('Watch out for')),
    ...two(take('When to open it'), take('Using it with agents'), 'sec-next'),
    block('<section class="sec sec-next">'), ...toRows(take('Most useful'), inline), block('</section>'),
    ...two(take('What it is'), [], 'sec-next one'),
    ...[...sections.values()].flatMap((section) => [block('<section class="sec sec-next doc">'), ...section, block('</section>')]),
    block(facts.licence),
    ...(next.length ? [block(`<section class="sec sec-next"><h2>${RENAMED.Related}</h2>${list(next)}</section>`)] : []),
  ];
}
