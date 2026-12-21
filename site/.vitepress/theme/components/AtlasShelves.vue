<script setup>
// One spine per site: neighbours share a topic, taller ones are more useful. It repeats the list
// below it for people with a pointer, so it stays out of the accessibility tree.
import { onMounted, ref, watch } from 'vue';
import { withBase } from 'vitepress';
import { data as topics } from '../topics.data.js';
import { escapeHtml } from '../legend.js';
import { PAPERS, PLATES } from '../plates.js';

const props = defineProps({ sites: { type: Array, required: true }, shown: { type: Array, required: true }, finding: Boolean });

const SHELVES = 6;
const HEIGHT = { 'very-useful': 100, useful: 78, niche: 58 };
// The dark papers need a lighter cloth to stand out on a black shelf.
const CLOTH = { black: '#8D8A83', green: '#3F7A62', ox: '#A8483C', navy: '#4A66AD' };
const cloth = (site) => { const { paper } = PLATES[site.topics[0]]; return CLOTH[paper] ?? PAPERS[paper].paper; };
const jitter = (slug) => [...slug].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7) % 14;

const root = ref(null);
const shelves = ref([]);
const pointed = ref(null);
const titles = Object.fromEntries(topics.map((topic) => [topic.slug, topic.title]));
const bySlug = new Map(props.sites.map((site) => [site.slug, site]));

function dim() {
  const on = new Set(props.shown.map((site) => site.slug));
  for (const spine of root.value.querySelectorAll('a')) spine.classList.toggle('is-off', !on.has(spine.dataset.spine));
}

function point(event) {
  const site = bySlug.get(event.target.dataset?.spine);
  if (site) pointed.value = site;
}

onMounted(() => {
  const order = topics.flatMap((topic) => props.sites.filter((site) => site.topics[0] === topic.slug));
  const size = Math.ceil(order.length / SHELVES);
  shelves.value = Array.from({ length: SHELVES }, (_, i) => order.slice(i * size, (i + 1) * size)
    .map((site) => `<a tabindex="-1" href="${withBase(`/sites/${escapeHtml(site.slug)}`)}" data-spine="${escapeHtml(site.slug)}" style="background:${cloth(site)};height:${(HEIGHT[site.verdict] ?? 58) - jitter(site.slug)}%"></a>`)
    .join(''));
});
watch([() => props.shown, shelves], dim, { flush: 'post' });
</script>

<template>
  <div ref="root" :class="['atlas-shelves', { 'is-finding': finding }]" aria-hidden="true" @pointerover="point">
    <div v-for="i in SHELVES" :key="i" class="atlas-shelf" v-html="shelves[i - 1] ?? ''"></div>
    <div v-show="!finding" class="atlas-shelves-open">
      <p class="atlas-shelves-title">{{ pointed?.title ?? 'Point at a spine' }}</p>
      <p v-if="pointed">{{ pointed.description }} ({{ titles[pointed.topics[0]] }})</p>
      <p v-else>Each spine is a site. Tall ones are the most useful, and neighbours share a topic.</p>
    </div>
  </div>
</template>
