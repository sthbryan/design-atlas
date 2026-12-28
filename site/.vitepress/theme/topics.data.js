import { loadSites, loadTopics } from '../atlas.js';
import { capitalise } from './legend.js';

export default {
  watch: ['../../../topics/*.md', '../../../sites/*.md'],
  load() {
    const sites = loadSites();
    return loadTopics().map(({ slug, title, description }) => ({
      slug, title, description: capitalise(description),
      count: sites.filter((site) => site.topics?.includes(slug)).length,
    }));
  },
};
