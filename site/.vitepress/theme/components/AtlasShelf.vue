<script setup>
// One spine per site: neighbours share a topic, taller ones are more useful. It is a picture of
// the list in /sites/ for people with a pointer, so it stays out of the accessibility tree.
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vitepress';
import { data as shelf } from '../shelf.data.js';
import { PAPERS } from '../plates.js';
import { loadCatalog, unpackHeight } from '../shelf.js';

// `on` holds the positions to keep lit, or null for all of them.
const props = defineProps({ on: { type: Set, default: null }, rest: { type: String, required: true } });
const router = useRouter();
const canvas = ref(null);
const pointed = ref(null);

// The dark papers need a lighter cloth to stand out on a black shelf.
const CLOTH = { black: '#8D8A83', green: '#3F7A62', ox: '#A8483C', navy: '#4A66AD' };
const total = shelf.heights.length;
const colours = shelf.runs.flatMap(([paper, count]) => Array(count).fill(CLOTH[paper] ?? PAPERS[paper].paper));
const GAP = 10;
const LIFT = 8;

let context, width, height, now, frame, observer, sites;
let hover = -1;

// Names are only needed once someone points at a spine.
const names = async () => { sites ??= await loadCatalog(); };

// Four numbers per spine: left, width, height, opacity.
function layout() {
  const out = new Float32Array(total * 4);
  const shelves = innerWidth < 760 ? 7 : 5;
  const size = Math.ceil(total / shelves);
  const tall = height / shelves - GAP;
  const lit = props.on && Math.min(14, 1 + (total / Math.max(props.on.size, 1)) * 0.35);
  const weight = (i) => (!props.on ? 1 : props.on.has(i) ? lit : 0.5);
  for (let from = 0; from < total; from += size) {
    const to = Math.min(total, from + size);
    let sum = 0;
    for (let i = from; i < to; i++) sum += weight(i);
    let x = 0;
    for (let i = from; i < to; i++) {
      const w = (weight(i) / sum) * width;
      out.set([x, w, unpackHeight(shelf.heights.charCodeAt(i)) * tall, !props.on || props.on.has(i) ? 1 : 0.16], i * 4);
      x += w;
    }
  }
  return Object.assign(out, { size, step: height / shelves });
}

const bottom = (i) => (Math.floor(i / now.size) + 1) * now.step;

function draw() {
  context.clearRect(0, 0, width, height);
  for (let i = 0; i < total; i++) {
    const [x, w, h, alpha] = now.subarray(i * 4, i * 4 + 4);
    context.globalAlpha = alpha;
    context.fillStyle = colours[i];
    context.fillRect(x, bottom(i) - h - (i === hover ? LIFT : 0), Math.max(w - Math.min(1, w * 0.2), 0.6), h);
  }
}

function resize() {
  if (canvas.value.clientWidth === width) return;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  width = canvas.value.clientWidth;
  height = canvas.value.clientHeight;
  canvas.value.width = width * ratio;
  canvas.value.height = height * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  now = layout();
  draw();
}

function move() {
  const from = now;
  const to = layout();
  cancelAnimationFrame(frame);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { now = to; draw(); return; }
  const start = performance.now();
  const step = (time) => {
    const done = Math.min(1, Math.max(0, (time - start) / 260));
    const eased = 1 - (1 - done) ** 3;
    now = Object.assign(from.map((value, i) => value + (to[i] - value) * eased), { size: to.size, step: to.step });
    draw();
    if (done < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
}

function find(event) {
  const box = canvas.value.getBoundingClientRect();
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;
  const from = Math.floor(y / now.step) * now.size;
  for (let i = Math.max(0, from); i < Math.min(total, from + now.size); i++) {
    const [left, w, h, alpha] = now.subarray(i * 4, i * 4 + 4);
    if (x >= left && x < left + w) return alpha > 0.5 && y >= bottom(i) - h - LIFT ? i : -1;
  }
  return -1;
}

async function point(event) {
  if (event.pointerType === 'touch') return;
  const i = find(event);
  if (i === hover) return;
  hover = i;
  draw();
  await names();
  pointed.value = hover < 0 ? null : sites[hover];
}

function leave() {
  hover = -1;
  pointed.value = null;
  draw();
}

async function open(event) {
  const i = find(event);
  if (i < 0) return;
  await names();
  router.go(`/sites/${sites[i].slug}`);
}

onMounted(() => {
  context = canvas.value.getContext('2d');
  resize();
  observer = new ResizeObserver(resize);
  observer.observe(canvas.value);
});
watch(() => props.on, () => now && move());
onBeforeUnmount(() => { observer?.disconnect(); cancelAnimationFrame(frame); });
</script>

<template>
  <div class="shelf" aria-hidden="true">
    <canvas ref="canvas" :class="{ 'is-over': pointed }" @pointermove="point" @pointerleave="leave" @click="open" />
    <p class="tip"><template v-if="pointed"><b>{{ pointed.title }}</b> {{ pointed.description }}</template><template v-else>{{ rest }}</template></p>
  </div>
</template>
