<script setup>
import { data as topics } from '../topics.data.js';
import { GROUPS } from '../groups.js';
import { paperClass } from '../papers.js';
import AtlasPrint from './AtlasPrint.vue';

const bySlug = Object.fromEntries(topics.map((topic) => [topic.slug, topic]));
// An odd group opens with a wide topic; every second pair turns its prints to the other side.
const groups = GROUPS.map(([name, slugs]) => {
  const odd = slugs.length % 2;
  return [name, slugs.map((slug, i) => ({ ...bySlug[slug], wide: odd === 1 && i === 0, flip: Math.floor((i - odd) / 2) % 2 === 1 }))];
});
</script>

<template>
  <template v-for="([name, list], g) in groups" :key="name">
    <h2 class="gh">{{ name }}</h2>
    <div class="tcs">
      <a v-for="topic in list" :key="topic.slug" :class="['tc', paperClass(topic.slug), { big: topic.wide, flip: topic.flip }]" :href="`/topics/${topic.slug}`">
        <span class="tc-text"><h3>{{ topic.title }}</h3><span class="tc-d">{{ topic.description }}</span><span class="tc-n">{{ topic.count }} sites</span></span>
        <AtlasPrint :name="topic.slug" :wide="topic.wide" :eager="g === 0 && topic.wide" :sizes="topic.wide ? '(max-width: 760px) 40vw, 680px' : '(max-width: 760px) 40vw, 290px'" />
      </a>
    </div>
  </template>
</template>
