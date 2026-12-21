import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { REPO, loadSites, loadTopics } from '../atlas.js';

function startHere(slug, titles) {
  const text = readFileSync(join(REPO, 'topics', `${slug}.md`), 'utf8').split(/^## Start here$/m)[1]?.split(/^## /m)[0] ?? '';
  return [...text.matchAll(/^- \[[^\]]+\]\(\.\.\/sites\/([a-z0-9-]+)\.md\)/gm)]
    .filter(([, site]) => titles.has(site))
    .map(([, site]) => ({ slug: site, title: titles.get(site) }));
}

export default {
  watch: ['../../../topics/*.md', '../../../sites/*.md'],
  load() {
    const sites = loadSites();
    const titles = new Map(sites.map((site) => [site.slug, site.title]));
    return loadTopics().map((topic) => ({
      slug: topic.slug,
      title: topic.title,
      description: topic.description,
      count: sites.filter((site) => site.topics?.includes(topic.slug)).length,
      start: startHere(topic.slug, titles),
    }));
  },
};
