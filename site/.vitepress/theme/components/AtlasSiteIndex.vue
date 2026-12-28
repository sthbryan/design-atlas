<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import AtlasShelves from './AtlasShelves.vue';
import FacetSelect from './FacetSelect.vue';
import { withBase } from 'vitepress';
import { data as sites } from '../sites.data.js';
import { data as topics } from '../topics.data.js';
import { LICENCE_GROUPS, VERDICTS, agentName, describe, legendHtml, licenceGroup, slotsHtml, words } from '../legend.js';
import { paperClass } from '../papers.js';

const props = defineProps({ topic: { type: String, default: '' } });
const catalog = sites.map((site) => ({
  ...site,
  haystack: [site.title, site.description, site.type, ...site.topics, ...site.agent, site.verdict, site.licence_class, licenceGroup(site.licence_class).label, site.status, site.reviewed].join(' ').toLowerCase(),
}));

const query = ref('');
const field = ref(null);
const pageSize = 50;
const visibleLimit = ref(pageSize);
const terms = computed(() => query.value.toLowerCase().split(/\s+/).filter(Boolean));
const scoped = computed(() => props.topic ? catalog.filter((site) => site.topics.includes(props.topic)) : catalog);
const cap = (v) => (v.charAt(0).toUpperCase() + v.slice(1)).replace(/\b(Js|Css|Ui|Ai|Api|Mcp|Svg|Ux)\b/g, (m) => m.toUpperCase());
const topicTitles = Object.fromEntries(topics.map((topic) => [topic.slug, topic.title]));
const FACETS = [
  { key: 'topic', label: 'Topic', values: (site) => site.topics, name: (v) => topicTitles[v] ?? words(v), all: true },
  { key: 'type', label: 'Type', values: (site) => [site.type], name: (v) => cap(words(v)) },
  { key: 'verdict', label: 'Verdict', values: (site) => [site.verdict], name: (v) => VERDICTS[v] ?? words(v), order: Object.keys(VERDICTS) },
  { key: 'licence', label: 'Licence', values: (site) => [licenceGroup(site.licence_class).key], name: (v) => LICENCE_GROUPS[v]?.label ?? words(v), order: Object.keys(LICENCE_GROUPS) },
  { key: 'price', label: 'Price', values: (site) => [site.pricing], name: (v) => cap(words(v)) },
  { key: 'agent', label: 'Agent channel', values: (site) => (site.agent.length ? site.agent : ['none']), name: (v) => (v === 'llms-txt' ? agentName(v) : cap(agentName(v))) },
];
const picked = ref(Object.fromEntries(FACETS.map((f) => [f.key, ''])));
const matchesFacets = (site, skip) => FACETS.every((f) => f.key === skip || !picked.value[f.key] || f.values(site).includes(picked.value[f.key]));
const matchesTerms = (site) => terms.value.every((term) => site.haystack.includes(term));
// A search lists names first, then topics and types, then mentions; the more useful site wins a tie.
const VERDICT_ORDER = Object.keys(VERDICTS);
const rank = (site) => {
  const name = site.title.toLowerCase();
  const kind = [site.type, ...site.topics].join(' ');
  const distance = terms.value.reduce((sum, term) => sum + (name.startsWith(term) ? 0 : name.includes(term) ? 1 : kind.includes(term) ? 2 : 3), 0);
  return distance * 10 + VERDICT_ORDER.indexOf(site.verdict);
};
const shown = computed(() => {
  const found = scoped.value.filter((site) => matchesTerms(site) && matchesFacets(site));
  if (!terms.value.length) return found;
  return found.map((site) => [rank(site), site]).sort((a, b) => a[0] - b[0]).map(([, site]) => site);
});
const facetOptions = computed(() => FACETS.filter((f) => !(f.all && props.topic)).map((f) => {
  const counts = new Map();
  for (const site of scoped.value) if (matchesTerms(site) && matchesFacets(site, f.key)) for (const v of f.values(site)) counts.set(v, (counts.get(v) || 0) + 1);
  const options = [...counts].sort((a, b) => (f.order ? f.order.indexOf(a[0]) - f.order.indexOf(b[0]) : b[1] - a[1])).map(([value, count]) => ({ value, count, name: f.name(value) }));
  return { ...f, options };
}));
const filtering = computed(() => terms.value.length > 0 || Object.values(picked.value).some(Boolean));
const visible = computed(() => shown.value.slice(0, visibleLimit.value));
const countText = computed(() => `${shown.value.length.toLocaleString('en')} ${shown.value.length === 1 ? 'site' : 'sites'}${filtering.value ? ' found' : ''}`);
const remainingCount = computed(() => Math.min(pageSize, shown.value.length - visible.value.length));

function syncQueryFromUrl() {
  const params = new URLSearchParams(window.location.search);
  query.value = params.get('q') ?? '';
  picked.value = Object.fromEntries(FACETS.map((f) => [f.key, params.get(f.key) ?? '']));
}

onMounted(() => {
  syncQueryFromUrl();
  window.addEventListener('popstate', syncQueryFromUrl);
});

onBeforeUnmount(() => {
  window.removeEventListener('popstate', syncQueryFromUrl);
});

watch([query, picked], ([value, facets]) => {
  visibleLimit.value = pageSize;
  const url = new URL(window.location.href);
  if (value.trim()) url.searchParams.set('q', value.trim());
  else url.searchParams.delete('q');
  for (const f of FACETS) {
    if (facets[f.key]) url.searchParams.set(f.key, facets[f.key]);
    else url.searchParams.delete(f.key);
  }
  window.history.replaceState(window.history.state, '', url);
}, { deep: true });

function clear() {
  query.value = '';
  field.value?.focus();
}

function clearAll() {
  query.value = '';
  picked.value = Object.fromEntries(FACETS.map((f) => [f.key, '']));
  field.value?.focus();
}
</script>

<template>
  <div class="atlas-catalog">
    <div :class="topic ? 'atlas-finder' : 'atlas-finder atlas-finder--shelves'">
      <slot />
      <label :class="topic ? 'atlas-label' : 'atlas-sr'" for="atlas-filter">{{ topic ? 'Filter these sites' : 'Search the sites' }}</label>
      <div class="atlas-search">
        <input
          id="atlas-filter"
          aria-describedby="atlas-filter-count"
          ref="field"
          v-model="query"
          type="search"
          name="q"
          autocomplete="off"
          spellcheck="false"
          placeholder="Try portfolio, icons or mcp"
        />
        <button v-if="query" class="atlas-search-clear" type="button" aria-label="Clear the search" @click="clear">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5l7 7m0-7l-7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" /></svg>
        </button>
      </div>
      <p id="atlas-filter-count" class="atlas-count" role="status">{{ countText }}</p>
      <AtlasShelves v-if="!topic" :sites="catalog" :shown="shown" />
    </div>
    <div class="atlas-facets" role="group" aria-label="Narrow the list">
      <FacetSelect v-for="f in facetOptions" :id="`facet-${f.key}`" :key="f.key" v-model="picked[f.key]" :label="f.label" :options="f.options" />
      <button v-if="filtering" class="atlas-facet-reset" type="button" @click="clearAll">Reset all</button>
    </div>
    <div v-html="legendHtml()"></div>
    <ul v-if="shown.length" class="gazetteer">
      <li v-for="site in visible" :key="site.slug" v-memo="[site.slug]" :class="['gz-row', paperClass(site.topics[0])]">
        <span class="gz-name"><a :href="withBase(`/sites/${site.slug}`)">{{ site.title }}</a></span>
        <span class="gz-desc">{{ describe(site) }}</span>
        <span class="gz-slots" v-html="slotsHtml(site)"></span>
      </li>
    </ul>
    <button
      v-if="visible.length < shown.length"
      class="gz-more"
      type="button"
      @click="visibleLimit += pageSize"
    >
      <span class="gz-more-name">Show {{ remainingCount }} more</span>
      <span class="gz-more-count">{{ visible.length.toLocaleString('en') }} of {{ shown.length.toLocaleString('en') }} on this page</span>
    </button>
    <div v-if="!shown.length" class="atlas-empty">
      <p>No site matches these filters. Remove one, or try fewer words.</p>
      <button class="atlas-button" type="button" @click="clearAll">Reset filters</button>
    </div>
  </div>
</template>
