<script setup>
import { onBeforeUnmount, onMounted } from 'vue';

// Every plate renders on the server; the head script in config.js picks one per browser
// session before first paint and /plate.js (public/) draws it before hydration. After
// client-side navigation the module is already loaded, so mount again here. To add a plate,
// list it here, in the head script in config.js and in the visibility rules in style.css.
// layout: side (copy left, art right) or band (centred copy, art across the lower half).
const plates = [
  {
    name: 'belvedere',
    layout: 'side',
    art: {
      src: '/apollo-goltzius.webp',
      focus: '0.3 0.3',
      cell: '2',
      gamma: '0.8',
      contrast: '2.2',
      'tone-light': 'lines',
      'tone-dark': 'lit',
      fade: '0.12 0.3 0.24 0.2',
    },
    caption: ['Plate I · Apollo Belvedere', 'Hendrick Goltzius · 1590–94 · The Met, CC0'],
    source: 'https://www.metmuseum.org/art/collection/search/937065',
  },
  {
    name: 'parnassus',
    layout: 'band',
    art: {
      src: '/apollo-parnassus.webp',
      crop: '0.15 0.03 0.7 0.97',
      focus: '0.5 0.45',
      cell: '2',
      gamma: '1.1',
      contrast: '2.2',
      'tone-light': 'lines',
      'tone-dark': 'lines',
      fade: '0.58 0.16 0 0',
    },
    caption: ['Plate II · Apollo on Parnassus', 'Marcantonio Raimondi after Raphael · c. 1517 · The Met, CC0'],
    source: 'https://www.metmuseum.org/art/collection/search/345269',
  },
  {
    name: 'minerva',
    layout: 'side',
    art: {
      src: '/minerva-della-bella.webp',
      focus: '0.5 0.35',
      cell: '2',
      gamma: '1.3',
      contrast: '2.4',
      'tone-light': 'lines',
      'tone-dark': 'lines',
      fade: '0 0.28 0.12 0',
    },
    caption: ['Plate III · Head of Minerva', 'Stefano della Bella · 1650 · The Met, CC0'],
    source: 'https://www.metmuseum.org/art/collection/search/376866',
  },
  {
    name: 'athens',
    layout: 'band',
    art: {
      src: '/school-of-athens-volpato.webp',
      crop: '0.26 0 0.48 1',
      focus: '0.5 0.3',
      cell: '2',
      gamma: '0.9',
      contrast: '1.8',
      sharpen: '2.5',
      'tone-light': 'lines',
      'tone-dark': 'lines',
      fade: '0.58 0.16 0 0',
    },
    caption: ['Plate IV · The School of Athens', 'Giovanni Volpato after Raphael · c. 1781 · The Met, CC0'],
    source: 'https://www.metmuseum.org/art/collection/search/716834',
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
    :class="['atlas-plate', `atlas-plate--${plate.layout}`, `atlas-plate--${plate.name}`]"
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
