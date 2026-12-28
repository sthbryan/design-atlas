// The books on the home's cover: very useful sites, one topic after another so neighbours differ.
import { loadSites, loadTopics } from '../atlas.js';

const COUNT = 52;

export default {
  watch: ['../../../sites/*.md'],
  load() {
    const best = loadSites().filter((site) => site.verdict === 'very-useful' && site.status === 'active');
    const shelves = loadTopics().map((topic) => best.filter((site) => site.topics[0] === topic.slug).map((site) => [site.slug, site.title, topic.title]));
    const books = [];
    for (let row = 0; books.length < COUNT && shelves.some((shelf) => shelf[row]); row++) books.push(...shelves.flatMap((shelf) => (shelf[row] ? [shelf[row]] : [])));
    return books.slice(0, COUNT);
  },
};
