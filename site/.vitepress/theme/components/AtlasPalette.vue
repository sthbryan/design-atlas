<script setup>
import { computed, ref } from 'vue';
import { theme } from '../../../../skills/design-atlas-studio/scripts/colour.mjs';

const seed = ref('#b7492e');
const examples = computed(() => [false, true].map(dark => {
  const { tokens, checks } = theme(seed.value, dark);
  return { name: dark ? 'Dark' : 'Light', tokens, ratio: checks.find(c => c.fg === 'accent' && c.bg === 'ground').ratio };
}));
</script>

<template>
  <section class="palette" aria-label="Palette preview">
    <label>Starting colour <input v-model="seed" type="color"> <code>{{ seed }}</code></label>
    <div class="examples" aria-live="polite" aria-atomic="true">
      <div v-for="{ name, tokens, ratio } in examples" :key="name" class="sample"
        :style="{ backgroundColor: tokens.ground, color: tokens.text }">
        <span :style="{ color: tokens['text-muted'] }">{{ name }} · Due at 14:00</span>
        <strong>Brake repair</strong>
        <span :style="{ color: tokens.accent }">Waiting for cable</span>
        <small>Accent {{ tokens.accent }}<br>on {{ tokens.ground }} · {{ ratio.toFixed(2) }}:1</small>
      </div>
    </div>
  </section>
</template>

<style scoped>
.palette label { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem; }
.palette input { width: 3.5rem; height: 2.75rem; padding: .25rem; border: 1px solid var(--vp-c-border); cursor: pointer; }
.palette input:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.examples { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); gap: .75rem; margin: 1rem 0; }
.sample { display: grid; gap: .25rem; padding: 1.25rem; border: 1px solid var(--vp-c-divider); }
.sample strong { font-size: 1.25rem; color: inherit; }
.sample small { font-variant-numeric: tabular-nums; margin-top: 1rem; line-height: 1.5; }
</style>
