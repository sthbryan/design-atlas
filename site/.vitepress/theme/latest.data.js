import { execFileSync } from 'node:child_process';
import { REPO, loadSites } from '../atlas.js';

const git = (...args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] });

// The day each page entered the repository, from the commit that first added it. In a shallow
// clone the oldest commit seems to add every file, so its dates are left out.
export function addedDates() {
  const dates = new Map();
  try {
    const shallow = git('rev-parse', '--is-shallow-repository').trim() === 'true';
    let date = '';
    for (const line of git('log', '--no-renames', '--diff-filter=A', '--name-only', '--format=@%cs %P', '--', 'sites').split('\n')) {
      if (line.startsWith('@')) {
        const [day, parent] = line.slice(1).split(' ');
        date = shallow && !parent ? '' : day;
      } else if (date && line) dates.set(line.slice('sites/'.length, -'.md'.length), date);
    }
  } catch {
    // No git here: fall back to the review dates below.
  }
  return dates;
}

export function latestSites(sites, dates) {
  const added = sites.map((site) => dates.get(site.slug) ?? '');
  const byDate = added.some(Boolean) ? added : sites.map((site) => String(site.reviewed));
  const date = byDate.reduce((latest, day) => (day > latest ? day : latest), '');
  return {
    verb: byDate === added ? 'Added' : 'Reviewed',
    date,
    sites: sites.filter((_, i) => byDate[i] === date).map(({ slug, title, description, type }) => ({ slug, title, description, type })),
  };
}

export default {
  watch: ['../../../sites/*.md'],
  load: () => latestSites(loadSites().map((site) => ({ ...site, reviewed: site.reviewed instanceof Date ? site.reviewed.toISOString().slice(0, 10) : site.reviewed })), addedDates()),
};
