<script setup>
import { onBeforeUnmount, onMounted } from 'vue';

// Both plates render on the server; the head script in config.js picks one before first paint
// and /plate.js (public/) draws it before hydration. After client-side navigation the module
// is already loaded, so mount again here.
const plates = [
  {
    name: 'belvedere',
    art: {
      src: '/apollo-belvedere.webp',
      focus: '0.35 0.2',
      cell: '3',
      'cell-light': '2',
      gamma: '1.9',
      contrast: '1.55',
      'tone-light': 'shadow',
      'tone-dark': 'lit',
      fade: '0 0.2 0.14 0',
    },
    caption: ['Plate I · Apollo Belvedere', 'Vatican Museums · c. 120–140 CE · Public domain'],
    source: 'https://commons.wikimedia.org/wiki/File:Belvedere_Apollo_Pio-Clementino_Inv1015.jpg',
  },
  {
    name: 'parnassus',
    art: {
      src: '/apollo-parnassus.webp',
      crop: '0.03 0.03 0.94 0.97',
      focus: '0.5 0.3',
      cell: '2',
      gamma: '1.1',
      contrast: '2.2',
      'tone-light': 'lines',
      'tone-dark': 'lines',
      fade: '0.45 0.22 0 0',
    },
    caption: ['Plate II · Apollo on Parnassus', 'Marcantonio Raimondi after Raphael · c. 1517 · The Met, CC0'],
    source: 'https://www.metmuseum.org/art/collection/search/345269',
  },
];

onMounted(() => window.atlasPlate?.mount());

onBeforeUnmount(() => {
  for (const canvas of document.querySelectorAll('.atlas-plate canvas')) canvas.atlasDispose?.();
});
</script>

<template>
  <section
    v-for="plate in plates"
    :key="plate.name"
    :class="['atlas-plate', `atlas-plate--${plate.name}`]"
    :data-plate-name="plate.name"
    :aria-labelledby="`atlas-plate-${plate.name}`"
  >
    <canvas
      aria-hidden="true"
      v-bind="Object.fromEntries(Object.entries(plate.art).map(([k, v]) => [`data-${k}`, v]))"
      data-reveal="1100"
      data-spotlight
    />
    <div class="atlas-plate-copy">
      <p class="atlas-plate-welcome">Welcome to</p>
      <h1 :id="`atlas-plate-${plate.name}`">The library of <em>design</em></h1>
      <p class="atlas-plate-lede">Websites, interface patterns, tools and agent skills, each reviewed for what works, where it falls short and what you can reuse.</p>
      <div class="atlas-plate-ways">
        <a href="/sites/">Explore sites <span aria-hidden="true">→</span></a>
        <a href="/topics/">Browse topics</a>
      </div>
    </div>
    <p class="atlas-plate-caption">
      {{ plate.caption[0] }}<br>
      <a :href="plate.source">{{ plate.caption[1] }}</a>
    </p>
  </section>
</template>
