// The shelf: one spine per site, in the order of the topics. The pictures of the spines and the
// catalogue behind them are separate files, so a page can draw the shelf without the catalogue.
const HEIGHT = { 'very-useful': 1, useful: 0.78, niche: 0.58 };
const jitter = (slug) => ([...slug].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7) % 14) / 100;

export const shelfOrder = (sites, topics) => topics.flatMap((topic) => sites.filter((site) => site.topics[0] === topic.slug));

// Heights travel as one character per spine.
export const packHeight = (site) => String.fromCharCode(48 + Math.round(((HEIGHT[site.verdict] ?? 0.58) - jitter(site.slug)) * 64));
export const unpackHeight = (char) => (char - 48) / 64;

const FIELDS = ['verdict', 'licence_class', 'type', 'pricing', 'status'];

// Repeated words become positions in a list: the catalogue is a third of the size.
export function packCatalog(sites, topics) {
  const lists = Object.fromEntries(FIELDS.map((key) => [key, [...new Set(sites.map((site) => site[key]))]]));
  const agents = [...new Set(sites.flatMap((site) => site.agent))];
  const slugs = topics.map((topic) => topic.slug);
  return {
    lists, agents, topics: slugs,
    rows: sites.map((site) => [site.slug, site.title, site.description, site.topics.map((topic) => slugs.indexOf(topic)), site.agent.map((agent) => agents.indexOf(agent)), ...FIELDS.map((key) => lists[key].indexOf(site[key]))]),
  };
}

export const unpackCatalog = ({ lists, agents, topics, rows }) => rows.map(([slug, title, description, inTopics, channels, ...rest]) => ({
  slug, title, description,
  topics: inTopics.map((i) => topics[i]),
  agent: channels.map((i) => agents[i]),
  ...Object.fromEntries(FIELDS.map((key, i) => [key, lists[key][rest[i]]])),
}));

// Only for when someone asks for a site by name. It lives here, outside the pages, because
// VitePress preloads whatever a page imports, even on demand.
let catalog;
export const loadCatalog = () => (catalog ??= import('./catalog.data.js').then(({ data }) => unpackCatalog(data)));
