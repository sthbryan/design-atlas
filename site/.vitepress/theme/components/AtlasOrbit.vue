<script setup>
import { ref } from 'vue';

const paused = ref(false);
</script>

<template>
  <div class="atlas-orbit" :class="{ paused }">
    <svg aria-hidden="true" viewBox="-246 -190 492 380" fill="none" stroke="currentColor" stroke-width="1.35">
      <g transform="rotate(-24)">
        <g v-for="n in 56" :key="n" :transform="`translate(${(n - 28.5) * 3.8} 0) rotate(${(n - 28.5) * 2.8})`">
          <ellipse rx="89" ry="142" />
        </g>
      </g>
    </svg>
    <button type="button" :aria-label="paused ? 'Play animation' : 'Pause animation'" @click="paused = !paused">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path :d="paused ? 'M4 2L14 8L4 14Z' : 'M4 3h3v10H4zM9 3h3v10H9z'" />
      </svg>
    </button>
  </div>
</template>
