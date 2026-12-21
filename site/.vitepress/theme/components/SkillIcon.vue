<script setup>
import { computed } from 'vue';

const props = defineProps({ slug: { type: String, required: true } });
const orbits = {
  'design-atlas': { radius: 6, angle: 20, step: 5 },
  'design-atlas-studio': { radius: 8, angle: 0, step: 18 },
  'design-atlas-ui': { radius: 13, angle: -50, step: 5 },
  'design-atlas-slop': { radius: 12, angle: 5, step: 15 },
  'design-atlas-voice': { radius: 7, angle: 55, step: 8 },
};
const orbit = computed(() => orbits[props.slug]);
</script>

<template>
  <svg v-if="orbit" width="40" height="40" viewBox="-25 -25 50 50"
    fill="none" stroke="currentColor" aria-hidden="true" focusable="false">
    <ellipse v-for="n in 10" :key="n" :rx="orbit.radius" ry="22"
      :transform="`rotate(${orbit.angle + (n - 1) * orbit.step})`" />
  </svg>
</template>
