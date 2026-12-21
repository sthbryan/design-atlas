<script setup>
// Fills its positioned parent, which sets --paper and --ink with plateStyle(name).
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { PLATES } from '../plates.js';

const props = defineProps({ name: { type: String, required: true } });
defineEmits(['drawn']);
const canvas = ref(null);
// Light ink on a dark paper draws the lights of the artwork; dark ink draws its shadows.
const LIGHT_INK = ['green', 'ox', 'black', 'navy'];
const art = computed(() => {
  const plate = PLATES[props.name];
  const tone = LIGHT_INK.includes(plate.paper) ? 'lit' : 'lines';
  const options = { style: 'line', contrast: '1.15', 'tone-light': tone, 'tone-dark': tone, ...plate.art };
  return Object.fromEntries(Object.entries(options).map(([key, value]) => [`data-${key}`, value]));
});
let seen;

function draw() {
  if (!canvas.value) return;
  // The app bundle can run before plate.js does.
  if (!window.atlasPlate) return window.addEventListener('atlas-plate-ready', draw, { once: true });
  canvas.value.atlasDispose?.();
  window.atlasPlate.mountCanvas(canvas.value);
}

onMounted(() => {
  seen = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    seen.disconnect();
    draw();
  }, { rootMargin: '400px' });
  seen.observe(canvas.value);
});
watch(() => props.name, draw, { flush: 'post' });
onBeforeUnmount(() => {
  seen?.disconnect();
  window.removeEventListener('atlas-plate-ready', draw);
  canvas.value?.atlasDispose?.();
});
</script>

<template>
  <canvas
    ref="canvas"
    class="atlas-print"
    aria-hidden="true"
    @plate-drawn="$emit('drawn')"
    :data-src="`/plates/${name}.webp`"
    :data-src-wide="`/plates/${name}-wide.webp`"
    v-bind="art"
  />
</template>
