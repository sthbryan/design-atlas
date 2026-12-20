<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';

// Every plate renders on the server, but only the first holds a real <h1>: the others carry
// role="heading", which is exposed only while their plate is displayed. The head script
// picks one plate in config.js per browser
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
      'focus-narrow': '0.22 0',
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
    name: 'pantheon',
    layout: 'side',
    art: {
      src: '/pantheon-piranesi.webp',
      focus: '0.4 0.5',
      gamma: '0.55',
      contrast: '1.9',
      'tone-light': 'lines',
      'tone-dark': 'lit',
      fade: '0.15 0.25 0.2 0.2',
    },
    caption: ['Plate IV · The Pantheon', 'Giovanni Battista Piranesi · Vedute di Roma · The Met, CC0'],
    source: 'https://www.metmuseum.org/art/collection/search/348799',
  },
];

// Preview switcher: on the dev server and Vercel previews only, to compare every plate in
// every style without query parameters. Choices last for the browser session.
const preview = ref(false);
const current = ref({ plate: '', style: '' });
const styleNames = { coarse: 'Coarse', fine: 'Fine', line: 'Line art', screen: 'Line screen' };

function read() {
  let style = '';
  try { style = sessionStorage.getItem('atlas-plate-style') || ''; } catch {}
  current.value = { plate: document.documentElement.dataset.plate, style };
}

function nextPlate() {
  const names = plates.map((p) => p.name);
  const next = names[(names.indexOf(current.value.plate) + 1) % names.length];
  document.documentElement.dataset.plate = next;
  try { sessionStorage.setItem('atlas-plate', next); } catch {}
  window.atlasPlate?.remount();
  read();
}

function setStyle(style) {
  try {
    if (style) sessionStorage.setItem('atlas-plate-style', style);
    else sessionStorage.removeItem('atlas-plate-style');
  } catch {}
  window.atlasPlate?.remount();
  read();
}

onMounted(() => {
  window.atlasPlate?.mount();
  preview.value = import.meta.env.DEV || location.hostname.endsWith('.vercel.app');
  read();
});

onBeforeUnmount(() => {
  for (const canvas of document.querySelectorAll('.atlas-plate canvas')) canvas.atlasDispose?.();
});
</script>

<template>
  <section
    v-for="(plate, i) in plates"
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
      <h1 v-if="i === 0" :id="`atlas-plate-${plate.name}`" class="atlas-plate-title">The library of <em>design</em></h1>
      <p v-else :id="`atlas-plate-${plate.name}`" class="atlas-plate-title" role="heading" aria-level="1">The library of <em>design</em></p>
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
  <div v-if="preview" class="atlas-plate-lab" role="group" aria-label="Plate preview">
    <button type="button" @click="nextPlate">{{ current.plate }} ↻</button>
    <button
      v-for="(label, key) in { '': 'Default', ...styleNames }"
      :key="key"
      type="button"
      :aria-pressed="current.style === key"
      @click="setStyle(key)"
    >{{ label }}</button>
  </div>
</template>
