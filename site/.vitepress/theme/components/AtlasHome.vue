<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vitepress';
import { data as books } from '../books.data.js';
import { data as topics } from '../topics.data.js';
import { data as shelf } from '../shelf.data.js';
import { GROUPS } from '../groups.js';
import { paperClass } from '../papers.js';
import { SKILLS } from '../skills.js';
import { printHtml } from '../plates.js';
import { loadCatalog } from '../shelf.js';
import { spinesHtml } from '../spines.js';
import AtlasPrint from './AtlasPrint.vue';
import AtlasShelf from './AtlasShelf.vue';

const total = shelf.heights.length.toLocaleString('en');
const bySlug = Object.fromEntries(topics.map((topic) => [topic.slug, topic]));
const index = GROUPS.flatMap(([, slugs]) => slugs).map((slug) => bySlug[slug]);
const QUICK = ['motion', 'icons', 'color', 'landing-pages'].map((slug) => bySlug[slug]);
const router = useRouter();

const spines = spinesHtml(books);
const book = ref(null);
function pointBook(event) {
  const link = event.pointerType !== 'touch' && event.target.closest('a');
  book.value = link ? books[[...link.parentNode.children].indexOf(link)] : null;
}
async function randomBook() {
  const sites = await loadCatalog();
  router.go(`/sites/${sites[Math.floor(Math.random() * sites.length)].slug}`);
}

const PRINT_SIZES = '(max-width: 760px) 100vw, 610px';
const wanted = ref('motion');
const current = ref('motion');
const topic = computed(() => bySlug[current.value]);
let timer;

async function show(slug) {
  clearTimeout(timer);
  wanted.value = slug;
  // The print turns like a page once it is ready, so it never uncovers an empty one.
  const holder = document.createElement('div');
  holder.innerHTML = printHtml(slug, { eager: true, sizes: PRINT_SIZES });
  await holder.querySelector('img').decode().catch(() => {});
  if (wanted.value === slug) current.value = slug;
}
function point(slug, event) {
  if (event.pointerType !== 'mouse') return;
  // A short wait, so crossing the list doesn't load every print on the way.
  clearTimeout(timer);
  timer = setTimeout(show, 50, slug);
}
onBeforeUnmount(() => clearTimeout(timer));

const MADE = [
  ['sephiro', 'https://sephiro.justcallmebryan.com/', 'Sephiro', 'Components for React and Preact, in twelve themes.'],
  ['arizona', 'https://azlandscapingauthority.com/', 'Arizona’s Landscaping Authority', 'The site of a landscaping crew in Phoenix.'],
  ['smithy', 'https://smithy.justcallmebryan.com/', 'Smithy', 'Runs coding agents in parallel.'],
  ['ftm', 'https://ftm.justcallmebryan.com/', 'FTM', 'Lets your players into your Foundry game.'],
  ['bryan', 'https://justcallmebryan.com/', 'Bryan Villafuerte', 'The portfolio of the person behind the atlas.'],
];

const row = ref(null);
const ends = ref([true, false]);
let watcher;
// The first and last cards say when there is nothing left on their side.
onMounted(() => {
  const cards = [row.value.firstElementChild, row.value.lastElementChild];
  watcher = new IntersectionObserver((seen) => {
    const next = [...ends.value];
    for (const { target, intersectionRatio } of seen) next[cards.indexOf(target)] = intersectionRatio > 0.98;
    ends.value = next;
  }, { root: row.value, threshold: 0.98 });
  cards.forEach((card) => watcher.observe(card));
});
onBeforeUnmount(() => watcher?.disconnect());
function slide(way) {
  const [one, two] = row.value.children;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  row.value.scrollBy({ left: way * (two.offsetLeft - one.offsetLeft), behavior: calm ? 'auto' : 'smooth' });
}
</script>

<template>
  <section class="cover">
    <div class="cover-text">
      <h1>The library of <em>design</em></h1>
      <form action="/sites/" method="get" role="search">
        <p>{{ total }} sites, tools and skills. Each one is reviewed for what works, where it falls short and what you can reuse.</p>
        <div class="ask"><input name="q" type="search" aria-label="Search the library" placeholder="Search sites and tools" autocomplete="off"><button type="submit">Search</button></div>
      </form>
      <p class="quick"><a v-for="entry in QUICK" :key="entry.slug" :href="`/topics/${entry.slug}`">{{ entry.title }}</a></p>
    </div>
    <div class="spines" aria-hidden="true" @pointerover="pointBook" @pointerleave="book = null" v-html="spines" />
    <div class="legend">
      <span><template v-if="book">{{ book[1] }} <em>· {{ book[2] }}</em></template><template v-else>Ancient Rome <em>· Panini, 1757</em></template></span>
      <a href="#topics" aria-label="Go to the topics"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M12 2v18m-7-7 7 7 7-7" /></svg></a>
      <button type="button" @click="randomBook">Pick a random book</button>
    </div>
  </section>

  <section id="topics" class="sec">
    <div :class="['ix', paperClass(current)]">
      <div class="ix-text">
        <h2>What are you working on?</h2>
        <ul>
          <li v-for="entry in index" :key="entry.slug"><a :class="{ at: entry.slug === wanted }" :href="`/topics/${entry.slug}`" @pointerenter="point(entry.slug, $event)" @focus="show(entry.slug)">{{ entry.title }}</a></li>
        </ul>
        <p class="now" aria-hidden="true">{{ topic.count }} sites. {{ topic.description }}</p>
        <a class="ix-all" href="/topics/">See all {{ topics.length }} topics</a>
      </div>
      <Transition name="turn" :duration="300"><AtlasPrint :key="current" :name="current" :sizes="PRINT_SIZES" /></Transition>
    </div>
  </section>

  <section class="paper-black shelf-home">
    <div class="lead2"><h2>{{ total }} sites, one spine each</h2><p>The colour is the topic. The taller the spine, the more useful we found it. <a href="/sites/">Search and filter them</a></p></div>
    <AtlasShelf rest="Point at a spine to see what it is." />
  </section>

  <section class="artist">
    <div>
      <h2>Then someone draws from it</h2>
      <p>An artist sits down in front of a statue and copies it. That’s what these five skills do for your agent: look closely, then make something that’s yours.</p>
      <ul class="five">
        <li v-for="skill in SKILLS" :key="skill.slug"><a :href="`/skills#${skill.slug}`"><span class="e">{{ skill.name }}</span><span>{{ skill.does }}</span></a></li>
      </ul>
      <slot />
      <p class="also"><a href="/skills/recommended">Skills and sites by other people that we’d use too</a></p>
    </div>
    <picture>
      <source type="image/avif" srcset="/art/artist-760.avif 760w, /art/artist-1100.avif 1100w" sizes="(max-width: 760px) 64vw, 50vw">
      <img src="/art/artist-760.webp" width="1100" height="1149" loading="lazy" decoding="async" alt="Engraving of an artist, pen in hand, sitting among book spines">
    </picture>
  </section>

  <section class="sec sec-row">
    <div class="top">
      <h2>Made with them</h2>
      <div class="row-nav">
        <a href="/skills">See how one is made</a>
        <button v-for="(label, i) in ['Previous sites', 'Next sites']" :key="label" type="button" :aria-label="label" :aria-disabled="ends[i]" @click="slide(i ? 1 : -1)"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path :d="i ? 'M3 12h18m-7-7 7 7-7 7' : 'M21 12H3m7-7-7 7 7 7'" /></svg></button>
      </div>
    </div>
    <div ref="row" class="made">
      <a v-for="[file, href, name, text] in MADE" :key="file" :href="href">
        <img class="shot" :src="`/shots/${file}-s.webp`" :srcset="`/shots/${file}-s.webp 720w, /shots/${file}.webp 1440w`" sizes="(max-width: 760px) 82vw, 600px" width="1440" height="900" loading="lazy" decoding="async" :alt="`${name}, home page`">
        <h3>{{ name }}</h3>
        <p>{{ text }}</p>
      </a>
    </div>
  </section>
</template>
