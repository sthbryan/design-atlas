import { loadSites, loadTopics } from '../atlas.js';
import { packCatalog, shelfOrder } from './shelf.js';

export default {
  watch: ['../../../sites/*.md'],
  load() {
    const topics = loadTopics();
    const sites = loadSites().map((site) => ({ ...site, topics: site.topics ?? [], agent: site.agent ?? [], pricing: site.pricing ?? 'not-stated' }));
    return packCatalog(shelfOrder(sites, topics), topics);
  },
};
