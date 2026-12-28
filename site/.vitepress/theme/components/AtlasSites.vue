<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { data as packed } from '../catalog.data.js';
import { data as topics } from '../topics.data.js';
import { LICENCE_GROUPS, VERDICTS, agentName, capitalise, licenceGroup, rowHtml, words } from '../legend.js';
import { unpackCatalog } from '../shelf.js';
import AtlasShelf from './AtlasShelf.vue';

const PAGE = 24;
const catalog = unpackCatalog(packed).map((site, at) => ({ ...site, at }));
const titles = Object.fromEntries(topics.map((topic) => [topic.slug, topic.title]));
const LABELS = { js: 'JS', css: 'CSS', ui: 'UI', ai: 'AI' };
const label = (value) => capitalise(words(value).replace(/\b(js|css|ui|ai)\b/g, (word) => LABELS[word]));
const FACETS = [
  { key: 'topic', label: 'Topic', values: (site) => site.topics, name: (value) => titles[value] ?? words(value) },
  { key: 'licence', label: 'Reuse', values: (site) => [licenceGroup(site.licence_class).key], name: (value) => LICENCE_GROUPS[value]?.label ?? words(value), order: Object.keys(LICENCE_GROUPS) },
  { key: 'verdict', label: 'Verdict', values: (site) => [site.verdict], name: (value) => VERDICTS[value] ?? words(value), order: Object.keys(VERDICTS) },
  { key: 'agent', label: 'For agents', values: (site) => (site.agent.length ? site.agent : ['none']), name: (value) => (value === 'llms-txt' ? 'llms.txt' : capitalise(agentName(value))) },
  { key: 'type', label: 'Type', values: (site) => [site.type], name: label },
  { key: 'price', label: 'Price', values: (site) => [site.pricing], name: label },
];
const none = () => Object.fromEntries(FACETS.map(({ key }) => [key, '']));

const query = ref('');
const picked = ref(none());
const limit = ref(PAGE);
const field = ref(null);
const terms = computed(() => query.value.toLowerCase().split(/[\s,]+/).filter(Boolean));
const filtering = computed(() => terms.value.length > 0 || Object.values(picked.value).some(Boolean));

// The searchable text is built on the first search, not on load.
const haystack = (site) => (site.hay ??= [site.title, site.description, words(site.type), ...site.topics.map((topic) => `${words(topic)} ${titles[topic]}`), ...site.agent, words(site.licence_class), licenceGroup(site.licence_class).label].join(' ').toLowerCase());
const matchesTerms = (site) => terms.value.every((term) => haystack(site).includes(term));
const matchesFacets = (site, skip) => FACETS.every(({ key, values }) => key === skip || !picked.value[key] || values(site).includes(picked.value[key]));

// Names first, then topics and types, then mentions; the more useful site wins a tie.
const ORDER = Object.keys(VERDICTS);
function rank(site) {
  const name = site.title.toLowerCase();
  const kind = [site.type, ...site.topics].join(' ');
  return terms.value.reduce((sum, term) => sum + (name.startsWith(term) ? 0 : name.includes(term) ? 1 : kind.includes(term) ? 2 : 3), 0) * 10 + ORDER.indexOf(site.verdict);
}
const found = computed(() => {
  const kept = filtering.value ? catalog.filter((site) => matchesFacets(site) && matchesTerms(site)) : catalog;
  return kept.map((site) => [rank(site), site]).sort((a, b) => a[0] - b[0]).map(([, site]) => site);
});
const lit = computed(() => (filtering.value ? new Set(found.value.map((site) => site.at)) : null));
const visible = computed(() => found.value.slice(0, limit.value));
const facets = computed(() => FACETS.map((facet) => {
  const counts = new Map();
  for (const site of catalog) if (matchesTerms(site) && matchesFacets(site, facet.key)) for (const value of facet.values(site)) counts.set(value, (counts.get(value) ?? 0) + 1);
  if (picked.value[facet.key] && !counts.has(picked.value[facet.key])) counts.set(picked.value[facet.key], 0);
  const options = [...counts].sort((a, b) => (facet.order ? facet.order.indexOf(a[0]) - facet.order.indexOf(b[0]) : b[1] - a[1]));
  return { ...facet, options: options.map(([value, count]) => ({ value, text: `${facet.name(value)} (${count})` })) };
}));
const count = computed(() => `${found.value.length.toLocaleString('en')} ${found.value.length === 1 ? 'site' : 'sites'}${filtering.value ? ' found' : ''}`);

function read() {
  const params = new URLSearchParams(location.search);
  query.value = params.get('q') ?? '';
  picked.value = Object.fromEntries(FACETS.map(({ key }) => [key, params.get(key) ?? '']));
}

function clear() {
  query.value = '';
  picked.value = none();
  field.value?.focus();
}

onMounted(() => {
  read();
  addEventListener('popstate', read);
});
onBeforeUnmount(() => removeEventListener('popstate', read));

watch([query, picked], () => {
  limit.value = PAGE;
  const url = new URL(location.href);
  for (const [key, value] of [['q', query.value.trim()], ...Object.entries(picked.value)]) value ? url.searchParams.set(key, value) : url.searchParams.delete(key);
  history.replaceState(history.state, '', url);
}, { deep: true });
</script>

<template>
  <section class="paper-black shelf-top">
    <slot />
    <AtlasShelf :on="lit" rest="One spine per site. The colour is the topic, and taller means more useful." />
  </section>
  <section class="sec sec-near">
    <div class="filters">
      <div class="ask"><input ref="field" v-model="query" type="search" name="q" aria-label="Search the sites" :placeholder="`Search ${catalog.length.toLocaleString('en')} sites`" autocomplete="off" spellcheck="false"></div>
      <label v-for="facet in facets" :key="facet.key">{{ facet.label }}<select v-model="picked[facet.key]"><option value="">Any</option><option v-for="option in facet.options" :key="option.value" :value="option.value">{{ option.text }}</option></select></label>
    </div>
    <p class="found"><span role="status">{{ count }}</span> <button v-if="filtering" type="button" @click="clear">Clear</button></p>
    <ul v-if="found.length" class="list"><li v-for="site in visible" :key="site.slug" v-html="rowHtml(site)" /></ul>
    <p v-else class="lead">Nothing matches. Try one word, such as icons, or clear a filter.</p>
    <p v-if="visible.length < found.length" class="more"><button class="btn" type="button" @click="limit += PAGE * 2">Show {{ Math.min(PAGE * 2, found.length - visible.length) }} more</button> <span>{{ visible.length }} of {{ found.length.toLocaleString('en') }}</span></p>
  </section>
</template>
