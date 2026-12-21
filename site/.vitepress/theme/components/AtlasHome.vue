<script setup>
import { computed, ref } from 'vue';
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
let timer;

function point(slug, event) {
  if (event.pointerType !== 'mouse') return;
  clearTimeout(timer);
  // A short wait, so crossing the list doesn't draw every plate on the way.
  timer = setTimeout(() => { current.value = slug; }, 90);
}

const LEAD = 8;
const day = computed(() => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(latest.date)));
</script>

<template>
  <section class="home-topics" aria-labelledby="home-topics">
    <figure class="home-plate" :style="plateStyle(current)">
      <div class="home-plate-art"><AtlasPlate :name="current" /></div>
      <figcaption>
        <b>{{ PLATES[current].why }}</b>
        <a class="atlas-credit" :href="PLATES[current].href">{{ plateCredit(current) }}</a>
      </figcaption>
    </figure>
    <div>
      <h2 id="home-topics">Index of topics</h2>
      <ul class="home-index" @pointerleave="timer && clearTimeout(timer)">
        <li
          v-for="topic in sorted"
          :key="topic.slug"
          :class="{ 'is-shown': topic.slug === current }"
          @pointerenter="point(topic.slug, $event)"
          @focusin="current = topic.slug"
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
