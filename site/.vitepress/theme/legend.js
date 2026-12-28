export const LICENCE_GROUPS = {
  ship: { label: 'Free to reuse with credit', classes: ['public-domain', 'open-source-permissive', 'cc-attribution'] },
  conditional: { label: 'Check the terms', classes: ['open-source-copyleft', 'cc-noncommercial', 'source-available', 'proprietary-free', 'proprietary-paid', 'mixed'] },
  'look-only': { label: 'Look only', classes: ['not-stated'] },
};

export const STATUS = { stale: 'May be out of date', broken: 'Site not loading' };

export const VERDICTS = { 'very-useful': 'Very useful', useful: 'Useful', niche: 'Niche' };

export const words = (value) => String(value ?? '').replace(/-/g, ' ');
export const capitalise = (text) => text.charAt(0).toUpperCase() + text.slice(1);

export const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function licenceGroup(licenceClass) {
  const key = Object.keys(LICENCE_GROUPS).find((group) => LICENCE_GROUPS[group].classes.includes(licenceClass)) ?? 'look-only';
  return { key, ...LICENCE_GROUPS[key] };
}

const AGENT_NAMES = { mcp: 'MCP', 'llms-txt': 'llms.txt', cli: 'CLI', api: 'API' };
export const agentName = (channel) => AGENT_NAMES[channel] ?? words(channel);
export const agentText = (agent) => (agent?.length ? agent.map(agentName).join(', ') : 'none');

// Spelled out by hand so the server and every browser write the same text.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function dateText(date) {
  const [year, month, day] = String(date).slice(0, 10).split('-').map(Number);
  return MONTHS[month - 1] ? `${day} ${MONTHS[month - 1]} ${year}` : String(date);
}

// A few pages have "+" for a description; their type says more.
export const describe = (site) => (site.description === '+' ? words(site.type) : site.description);

// One site in a list: name, what it is, then the verdict and the licence in words.
export const rowHtml = (site) =>
  `<a class="r" href="/sites/${escapeHtml(site.slug)}"><span class="e">${escapeHtml(site.title)}</span><span>${escapeHtml(describe(site))}</span><span class="r-end">${escapeHtml(VERDICTS[site.verdict] ?? words(site.verdict))}<br>${licenceGroup(site.licence_class).label}${STATUS[site.status] ? `<br><strong>${STATUS[site.status]}</strong>` : ''}</span></a>`;
