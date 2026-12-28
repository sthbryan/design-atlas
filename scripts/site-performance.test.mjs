import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';
import { createMarkdownRenderer } from 'vitepress';
import { REPO, atlasMarkdown, loadSites, loadTopics } from '../site/.vitepress/atlas.js';
import catalogData from '../site/.vitepress/theme/catalog.data.js';
import shelfData from '../site/.vitepress/theme/shelf.data.js';
import { shelfOrder, unpackCatalog, unpackHeight } from '../site/.vitepress/theme/shelf.js';

const md = await createMarkdownRenderer(REPO, { config: atlasMarkdown });
const render = (file) => {
  const path = join(REPO, file);
  return md.render(readFileSync(path, 'utf8'), { path });
};

test('large hubs show a few rows and link to the rest; small hubs list everything', () => {
  const sites = loadSites();
  for (const topic of ['inspiration', 'email']) {
    const html = render(`topics/${topic}.md`);
    const count = sites.filter((site) => site.topics?.includes(topic)).length;
    const rows = (html.match(/class="r"/g) ?? []).length;
    const start = (html.split('</section>')[0].match(/class="e"/g) ?? []).length;
    assert.equal(html.includes(`href="/sites/?topic=${topic}"`), count > 50);
    assert.equal(rows, count > 50 ? 12 : count - start);
    assert.ok(html.includes('Worth reusing'));
  }
});

test('a removed review keeps its page layout, so its note is shown', () => {
  const html = render('sites/skysend.md');
  assert.ok(html.includes('class="band'));
  assert.ok(html.includes('class="facts"'));
  assert.ok(html.includes('The atlas no longer links to'));
});

test('the compact catalogue keeps every field the filters need, in shelf order', () => {
  const source = shelfOrder(loadSites(), loadTopics());
  const packed = catalogData.load();
  const catalog = unpackCatalog(packed);
  assert.equal(catalog.length, source.length);
  catalog.forEach((site, i) => {
    assert.deepEqual(site.topics, source[i].topics ?? []);
    assert.deepEqual(site.agent, source[i].agent ?? []);
    for (const key of ['slug', 'title', 'type', 'verdict', 'pricing', 'licence_class', 'description']) assert.equal(site[key], source[i][key], `${site.slug}: ${key}`);
  });
  // It travels to every visitor of /sites/, so it stays small.
  assert.ok(gzipSync(JSON.stringify(packed)).length < 100_000);
});

test('the shelf has one spine per site', () => {
  const { runs, heights } = shelfData.load();
  const total = loadSites().length;
  assert.equal(heights.length, total);
  assert.equal(runs.reduce((sum, [, count]) => sum + count, 0), total);
  for (const height of heights) assert.ok(unpackHeight(height.charCodeAt(0)) > 0 && unpackHeight(height.charCodeAt(0)) <= 1);
});
