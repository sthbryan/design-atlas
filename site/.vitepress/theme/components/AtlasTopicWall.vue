<script setup>
import { withBase } from 'vitepress';
import { data as topics } from '../topics.data.js';
import { plateStyle } from '../plates.js';
import AtlasPlate from './AtlasPlate.vue';

// Rows of the wall on a wide screen; sizes per row add up to twelve columns. A topic that is
// missing here hangs at the end in the smallest size.
const HUNG = [
  ['inspiration', 'large'], ['motion', 'tall'], ['typography-and-styles', 'tall'],
  ['ux-patterns', 'tall'], ['components', 'tall'], ['galleries', 'large'],
  ['icons'], ['email'], ['documentation'], ['ai-interfaces'],
  ['3d-and-shaders', 'wide'], ['color', 'wide'], ['assets', 'wide'],
  ['design-md', 'large'], ['sound', 'tall'], ['data-viz', 'tall'],
  ['agent-skills'], ['accessibility'], ['design-tokens'], ['agents-and-prompts'],
  ['landing-pages', 'wide'], ['navigation', 'wide'], ['page-sections', 'wide'],
];
const bySlug = new Map(topics.map((topic) => [topic.slug, topic]));
const wall = [
  ...HUNG.filter(([slug]) => bySlug.has(slug)).map(([slug, size = 'small']) => ({ ...bySlug.get(slug), size })),
  ...topics.filter((topic) => !HUNG.some(([slug]) => slug === topic.slug)).map((topic) => ({ ...topic, size: 'small' })),
];
const sentence = (text) => text.charAt(0).toUpperCase() + text.slice(1);
</script>

<template>
  <ul class="topic-wall" aria-label="Topics">
    <li v-for="topic in wall" :key="topic.slug" :class="`topic-print topic-print--${topic.size}`" :style="plateStyle(topic.slug)">
      <a :href="withBase(`/topics/${topic.slug}`)">
        <span class="topic-print-title"><b>{{ topic.title }}</b> <span>{{ topic.count }}<span class="atlas-sr"> sites</span></span></span>
        <span class="topic-print-art"><AtlasPlate :name="topic.slug" /></span>
        <span class="topic-print-note">{{ sentence(topic.description) }}</span>
      </a>
    </li>
  </ul>
</template>
