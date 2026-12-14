<script setup>
import { withBase } from 'vitepress';
import { data as topics } from '../topics.data.js';

defineProps({ featured: Boolean });
const highlights = ['inspiration', 'components', 'motion', 'typography-and-styles'];
const cards = topics.map((topic, index) => ({ ...topic, index }));
const selected = cards.filter(topic => highlights.includes(topic.slug));

const sentence = (text) => text.charAt(0).toUpperCase() + text.slice(1);
</script>

<template>
  <ul class="atlas-cards" aria-label="Topic hubs">
    <li v-for="topic in (featured ? selected : cards)" :key="topic.slug">
      <a class="atlas-card" :href="withBase(`/topics/${topic.slug}`)">
        <span class="atlas-card-title">{{ topic.title }}</span>
        <span v-if="!featured" class="atlas-card-desc">{{ sentence(topic.description) }}</span>
        <span class="atlas-card-count">
          {{ topic.count }} {{ topic.count === 1 ? 'site' : 'sites' }}
          <svg aria-hidden="true" viewBox="-25 -25 50 50" fill="none" stroke="currentColor">
            <ellipse
              v-for="n in 10"
              :key="n"
              :rx="5 + topic.index % 9"
              ry="22"
              :transform="'rotate(' + (topic.index * 37 + n * (6 + topic.index % 7 * 2)) + ')'"
            />
          </svg>
        </span>
      </a>
    </li>
  </ul>
</template>
