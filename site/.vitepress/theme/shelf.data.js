import { loadSites, loadTopics } from '../atlas.js';
import { PLATES } from './plates.js';
import { packHeight, shelfOrder } from './shelf.js';

export default {
  watch: ['../../../sites/*.md'],
  load() {
    const topics = loadTopics();
    const sites = shelfOrder(loadSites(), topics);
    return {
      runs: topics.map(({ slug }) => [PLATES[slug].paper, sites.filter((site) => site.topics[0] === slug).length]),
      heights: sites.map(packHeight).join(''),
    };
  },
};
