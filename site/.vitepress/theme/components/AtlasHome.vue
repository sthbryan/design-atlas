<script setup>
import { computed, onBeforeUnmount, ref } from 'vue';
import { withBase } from 'vitepress';
import { data as topics } from '../topics.data.js';
import { data as latest } from '../latest.data.js';
import { data as release } from '../release.data.js';
import { describe } from '../legend.js';
import { SKILLS } from '../skills.js';
import { PLATES, plateCredit, plateStyle } from '../plates.js';
import AtlasPlate from './AtlasPlate.vue';

const sorted = [...topics].sort((a, b) => a.title.localeCompare(b.title, 'en'));
const current = ref('inspiration');
// Prints stack like sheets: a new one is drawn unseen, fades in whole over the one below, and
// then the sheets under it are taken away.
let id = 0;
const sheets = ref([{ id, slug: current.value, shown: true }]);
let timer;

function show(slug) {
  if (slug === current.value) return;
  current.value = slug;
  sheets.value = [...sheets.value.filter((sheet) => sheet.shown), { id: ++id, slug, shown: false }];
}

function settle(sheet) {
  const at = sheets.value.findIndex(({ id }) => id === sheet.id);
  if (at > 0) sheets.value = sheets.value.slice(at);
}

function drawn(sheet) {
  if (sheet.shown) return;
  // Let the browser paint the finished print first: a fade that starts in the same frame drops
  // most of its own frames.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    sheet.shown = true;
    // For reduced motion, where no transition ends.
    setTimeout(settle, 1000, sheet);
  }));
}

const loaded = new Set();
function preload(slug) {
  if (loaded.has(slug)) return;
  loaded.add(slug);
  new Image().src = `/plates/${slug}.webp`;
}

function point(slug, event) {
  if (event.pointerType !== 'mouse') return;
  // This print and its neighbours, so the next one is ready when the pointer gets there.
  const at = sorted.findIndex((topic) => topic.slug === slug);
  for (const topic of sorted.slice(Math.max(0, at - 1), at + 3)) preload(topic.slug);
  clearTimeout(timer);
  // A short wait, so crossing the list doesn't draw every plate on the way.
  timer = setTimeout(show, 90, slug);
}

onBeforeUnmount(() => clearTimeout(timer));

const LEAD = 8;
const day = computed(() => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(latest.date)));
</script>

<template>
  <section class="home-topics" aria-labelledby="home-topics">
    <div class="home-plates">
      <figure
        v-for="sheet in sheets"
        :key="sheet.id"
        :class="['home-plate', { 'is-in': sheet.shown }]"
        :style="plateStyle(sheet.slug)"
        :inert="sheet.slug !== current"
        @transitionend.self="settle(sheet)"
      >
        <div class="home-plate-art"><AtlasPlate :name="sheet.slug" @drawn="drawn(sheet)" /></div>
        <figcaption>
          <b>{{ PLATES[sheet.slug].why }}</b>
          <a class="atlas-credit" :href="PLATES[sheet.slug].href">{{ plateCredit(sheet.slug) }}</a>
        </figcaption>
      </figure>
    </div>
    <div>
      <h2 id="home-topics">Index of topics</h2>
      <ul class="home-index" @pointerleave="timer && clearTimeout(timer)">
        <li
          v-for="topic in sorted"
          :key="topic.slug"
          :class="{ 'is-shown': topic.slug === current }"
          @pointerenter="point(topic.slug, $event)"
          @focusin="show(topic.slug)"
        >
          <a class="home-index-topic" :href="withBase(`/topics/${topic.slug}`)">{{ topic.title }}</a>{{ ' ' }}
          <span class="home-index-count">{{ topic.count }}</span>{{ ' ' }}
          <span class="home-index-sites">
            <template v-for="(site, i) in topic.start" :key="site.slug"><template v-if="i">, </template><a :href="withBase(`/sites/${site.slug}`)">{{ site.title }}</a></template>
          </span>
        </li>
      </ul>
    </div>
  </section>

  <section class="home-latest paper-green" aria-labelledby="home-latest">
    <h2 id="home-latest">{{ latest.verb }} on <time :datetime="latest.date">{{ day }}</time></h2>
    <ul>
      <li v-for="site in latest.sites.slice(0, LEAD)" :key="site.slug">
        <a :href="withBase(`/sites/${site.slug}`)">{{ site.title }}</a>
        <p>{{ describe(site) }}</p>
      </li>
    </ul>
    <p v-if="latest.sites.length > LEAD" class="home-latest-more">
      The same day: <template v-for="(site, i) in latest.sites.slice(LEAD, LEAD + 24)" :key="site.slug"><template v-if="i">, </template><a :href="withBase(`/sites/${site.slug}`)">{{ site.title }}</a></template><template v-if="latest.sites.length > LEAD + 24"> and {{ latest.sites.length - LEAD - 24 }} more</template>.
    </p>
  </section>

  <section class="home-skills" aria-labelledby="home-skills">
    <div>
      <h2 id="home-skills">Skills for your coding agent</h2>
      <ul>
        <li v-for="skill in SKILLS" :key="skill.slug">
          <a :href="withBase(`/skills#${skill.slug}`)">{{ skill.name }}</a>{{ ' ' }}
          {{ skill.does }} Ask it: “{{ skill.ask }}”
        </li>
      </ul>
      <slot />
      <p class="home-version">Version <a :href="release.href">{{ release.version }}</a>, for all five. <a :href="withBase('/skills#install')">Other ways to install</a></p>
    </div>
    <div class="home-skills-art" :style="plateStyle('studio')"><AtlasPlate name="studio" /></div>
  </section>
</template>
