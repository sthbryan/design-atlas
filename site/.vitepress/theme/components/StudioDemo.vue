<script setup>
// The page the Studio example builds: a terminal's tabs before and after, playing the same
// eighteen seconds of work. Modelled on Lena, an open source terminal.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

const LENGTH = 18;
const ASKS = 5;
const MOVES_ON = 13;
const sessions = [
  { id: 'claude', project: 'shop-api', name: 'claude' },
  { id: 'tests', project: 'shop-api', name: 'bun test' },
  { id: 'web', project: 'shop-web', name: 'bun dev' },
  { id: 'deploy', project: 'shop-web', name: 'deploy' },
  { id: 'db', project: 'infra', name: 'postgres' },
  { id: 'zsh', project: 'infra', name: 'zsh' },
];

const view = ref('after');
const selected = ref('tests');
// Without scripts, or with reduced motion, the clock stays at the moment that matters.
const clock = ref(ASKS + 3);
const answeredAt = ref(null);
const playing = ref(false);
// Until someone picks a tab, the demo opens the question by itself.
const guided = ref(true);
const root = ref(null);
const list = ref(null);
const marker = ref(null);

const passed = computed(() => Math.min(206, Math.round(clock.value * 52)));
const answered = computed(() => answeredAt.value ?? (clock.value >= MOVES_ON ? MOVES_ON : null));
const asking = computed(() => clock.value >= ASKS && answered.value === null);
const migrated = computed(() => answered.value !== null && clock.value > answered.value + 2.5);

const states = computed(() => ({
  claude: asking.value ? ['waiting', 'Run the migration?'] : migrated.value ? ['done', 'Done'] : ['busy', answered.value === null ? 'Editing refunds.ts' : 'Migrating staging'],
  tests: passed.value < 206 ? ['busy', `${passed.value} of 206`] : ['done', '206 passed'],
  web: ['idle', 'localhost:5173'],
  deploy: clock.value < 9 ? ['busy', 'Uploading'] : ['done', 'Live in 41s'],
  db: ['idle', 'Port 5432'],
  zsh: ['idle', 'Idle'],
}));

const rows = computed(() => {
  const out = [];
  if (asking.value) out.push({ key: 'needs', title: 'Needs you' }, { key: 'claude', ...sessions[0] });
  for (const project of ['shop-api', 'shop-web', 'infra']) {
    out.push({ key: project, title: project });
    for (const session of sessions) if (session.project === project && !(asking.value && session.id === 'claude')) out.push({ key: session.id, ...session });
  }
  return out;
});

const output = computed(() => {
  const at = clock.value;
  const lines = {
    claude: [
      ['prompt', '> refund an order in part, not only in full'],
      [at > 0.8, 'Read refunds.ts and 3 files that use it'],
      [at > 2, 'Edited refunds.ts, 48 lines added'],
      [at > 3.4, 'Wrote 0042_partial_refunds.sql'],
      [at >= ASKS, 'The new column needs a migration. Run it on staging?'],
      [answered.value !== null, 'Running 0042_partial_refunds.sql'],
      [migrated.value, 'Done. Partial refunds work on staging.', 'good'],
    ],
    tests: [
      ['prompt', '$ bun test'],
      [at > 0.6, 'cart.test.ts        38 passed'],
      [at > 1.6, 'checkout.test.ts    71 passed'],
      [at > 2.8, 'refunds.test.ts     54 passed'],
      [at > 3.6, 'webhooks.test.ts    43 passed'],
      [passed.value === 206, '206 passed in 4.0s', 'good'],
    ],
    web: [['prompt', '$ bun dev'], [true, 'Ready on localhost:5173'], [at > 4, 'Reloaded /checkout'], [at > 10, 'Reloaded /orders']],
    deploy: [['prompt', '$ bun run deploy'], [true, 'Built 64 files'], [at > 3, 'Uploading to the edge'], [at >= 9, 'Live in 41s', 'good']],
    db: [['prompt', '$ postgres -D data'], [true, 'Ready to accept connections on port 5432'], [answered.value !== null, 'ALTER TABLE orders ADD COLUMN refunded']],
    zsh: [['prompt', '$']],
  }[selected.value];
  return lines.filter(([on]) => on).map(([kind, text, tone]) => ({ text, tone: tone ?? (kind === 'prompt' ? 'prompt' : '') }));
});

function mark() {
  const row = list.value?.$el.querySelector('[aria-pressed="true"]')?.closest('li');
  if (row) marker.value = { transform: `translateY(${row.offsetTop}px)`, height: `${row.offsetHeight}px` };
}
watch([rows, selected, view], () => nextTick(mark));

function pick(id) {
  selected.value = id;
  guided.value = false;
}

function answer() {
  guided.value = false;
  answeredAt.value = clock.value;
  if (!playing.value) clock.value += 3;
  // The button is gone once it is pressed, so the keyboard goes back to the tab.
  nextTick(() => root.value.querySelector('.term [aria-pressed="true"]').focus({ preventScroll: true }));
}

let timer;
let onScreen = false;
let last = 0;
function tick() {
  const now = performance.now();
  clock.value += Math.min(0.3, (now - last) / 1000);
  last = now;
  if (guided.value) selected.value = clock.value > ASKS + 2.5 ? 'claude' : 'tests';
  if (clock.value < LENGTH) return;
  clock.value = 0;
  answeredAt.value = null;
}
function run() {
  clearInterval(timer);
  if (!playing.value || !onScreen) return;
  last = performance.now();
  timer = setInterval(tick, 100);
}
watch(playing, run);

let seen;
let sized;
onMounted(() => {
  mark();
  sized = new ResizeObserver(mark);
  sized.observe(root.value);
  seen = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; run(); }, { threshold: 0.2 });
  seen.observe(root.value);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  clock.value = 0;
  playing.value = true;
});
onBeforeUnmount(() => { clearInterval(timer); seen?.disconnect(); sized?.disconnect(); });
</script>

<template>
  <figure ref="root" class="demo">
    <div class="demo-controls">
      <div :class="['demo-switch', `is-${view}`]" role="group" aria-label="Which version to show">
        <button type="button" :aria-pressed="view === 'before'" @click="view = 'before'">Before</button>
        <button type="button" :aria-pressed="view === 'after'" @click="view = 'after'">After</button>
      </div>
      <button type="button" class="demo-play" @click="playing = !playing">{{ playing ? 'Pause' : 'Play' }}</button>
    </div>

    <div :class="['term', `term--${view}`]">
      <div v-if="view === 'before'" class="term-tabs">
        <button v-for="(session, i) in sessions" :key="session.id" type="button" :aria-pressed="selected === session.id" :aria-label="`zsh, tab ${i + 1}`" @click="pick(session.id)">zsh</button>
      </div>
      <div v-else class="term-side">
        <span class="term-marker" :style="marker" aria-hidden="true" />
        <TransitionGroup ref="list" tag="ul" name="row">
          <li v-for="row in rows" :key="row.key" :class="{ 'is-title': row.title, 'is-needs': row.key === 'needs' }">
            <template v-if="row.title">{{ row.title }}</template>
            <button v-else type="button" :class="`is-${states[row.id][0]}`" :aria-pressed="selected === row.id" @click="pick(row.id)">
              <i aria-hidden="true" /><span>{{ row.name }}</span><small>{{ states[row.id][1] }}</small>
            </button>
          </li>
        </TransitionGroup>
      </div>

      <div class="term-pane">
        <p v-for="line in output" :key="selected + line.text" :class="line.tone && `is-${line.tone}`">{{ line.text }}</p>
        <p v-if="selected === 'claude' && asking" class="term-answer"><button type="button" @click="answer">Yes, run it</button></p>
        <span class="term-cursor" aria-hidden="true" />
      </div>
    </div>

    <figcaption>
      <template v-if="view === 'before'">Six tabs called zsh. After five seconds, one of them is waiting for an answer. Which one?</template>
      <template v-else>The tab that needs you moves to the top and says what it wants. Click any tab, or answer it.</template>
      Modelled on <a href="https://github.com/Zovaris/lena">Lena</a>, an open source terminal.
    </figcaption>
  </figure>
</template>

<style scoped>
/* The terminal is the example's own product, so it keeps its own colours in both themes. */
.demo {
  --term-bg: #111214;
  --term-pane: #1a1b1d;
  --term-line: #2c2e32;
  --term-text: #dcdee0;
  --term-muted: #979ca4;
  --term-wait: #e6b45e;
  --term-good: #a8bd92;
  --term-busy: #93b1c8;
  margin: 0 0 2.5rem;
}

.demo-controls {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.demo-switch {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: 6px;
  background: var(--color-surface);
}

.demo-switch::before {
  content: '';
  position: absolute;
  inset: 0 50% 0 0;
  border-radius: 6px;
  background: var(--color-text);
}

.demo-switch.is-after::before {
  transform: translateX(100%);
}

.demo-controls button {
  position: relative;
  min-height: 2.5rem;
  padding: 0 1rem;
  border-radius: 6px;
  color: var(--color-text-muted);
  font-size: 0.875rem;
  font-weight: 600;
}

.demo-controls button:hover {
  color: var(--color-text);
}

.demo-switch button[aria-pressed='true'] {
  color: var(--color-bg);
}

.term {
  display: grid;
  height: 27rem;
  overflow: hidden;
  border: 1px solid var(--term-line);
  border-radius: 10px;
  background: var(--term-bg);
  color: var(--term-text);
  font-size: 0.9375rem;
}

.term--after {
  grid-template-columns: 21rem minmax(0, 1fr);
}

.term--before {
  grid-template-rows: auto minmax(0, 1fr);
}

.term :focus-visible {
  outline: 2px solid var(--term-text);
  outline-offset: -2px;
}

.term-tabs {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
}

.term-tabs button {
  height: 2.75rem;
  border-right: 1px solid var(--term-line);
  color: var(--term-muted);
  font: 400 0.8125rem/1 var(--vp-font-family-mono);
}

.term-tabs button[aria-pressed='true'] {
  background: var(--term-pane);
  color: var(--term-text);
}

.term-side {
  position: relative;
  padding: 0.25rem 0.75rem 0.75rem;
}

.term-side ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.term-side li {
  position: relative;
  margin: 0;
}

.term-side .is-title {
  padding: 0.75rem 0.75rem 0.25rem;
  color: var(--term-muted);
  font-size: 0.8125rem;
  font-weight: 600;
}

.term-side .is-needs {
  color: var(--term-wait);
}

.term-side button {
  display: grid;
  grid-template-columns: 0.625rem auto minmax(0, 1fr);
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  min-height: 2.5rem;
  padding: 0 0.75rem;
  border-radius: 6px;
  color: var(--term-text);
  text-align: left;
}

.term-side small {
  overflow: hidden;
  color: var(--term-muted);
  font-size: 0.8125rem;
  font-variant-numeric: tabular-nums;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.term-side i {
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 50%;
}

.is-idle i {
  border: 1.5px solid var(--term-muted);
}

.is-done i {
  background: var(--term-good);
}

.is-waiting i {
  background: var(--term-wait);
}

.term-side .is-waiting small {
  color: var(--term-wait);
}

.is-busy i {
  border: 2px solid var(--term-line);
  border-top-color: var(--term-busy);
}

.term-marker {
  position: absolute;
  top: 0;
  right: 0.75rem;
  left: 0.75rem;
  border-radius: 6px;
  background: var(--term-line);
}

.term-pane {
  overflow: hidden;
  padding: 1.25rem 1.5rem;
  background: var(--term-pane);
  font: 400 0.875rem/1.7 var(--vp-font-family-mono);
}

.term .term-pane p {
  margin: 0;
  white-space: pre-wrap;
}

.term-pane .is-prompt {
  color: var(--term-busy);
}

.term-pane .is-good {
  color: var(--term-good);
}

.term .term-pane .term-answer {
  margin-block: 0.75rem;
}

.term-answer button {
  min-height: 2.5rem;
  padding: 0 1rem;
  border-radius: 6px;
  background: var(--term-wait);
  color: var(--term-bg);
  font-weight: 600;
}

.term-cursor {
  display: inline-block;
  width: 0.55rem;
  height: 1.1rem;
  background: var(--term-text);
  vertical-align: middle;
}

.demo figcaption {
  max-width: 68ch;
  margin-top: 0.75rem;
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

@media (prefers-reduced-motion: no-preference) {
  .demo-switch::before,
  .term-marker {
    transition: transform 260ms var(--ease-out), height 260ms var(--ease-out);
  }

  .demo-controls button {
    transition: color var(--dur-hover) ease;
  }

  .row-move {
    transition: transform 420ms var(--ease-out);
  }

  .row-enter-active {
    transition: opacity 260ms ease;
  }

  .row-enter-from {
    opacity: 0;
  }

  .row-leave-active {
    display: none;
  }

  .is-busy i {
    animation: turn 900ms linear infinite;
  }

  .is-waiting i {
    animation: call 1.6s ease-out infinite;
  }

  .term-pane p {
    animation: line 200ms var(--ease-out);
  }

  .term-cursor {
    animation: blink 1.1s steps(2, jump-none) infinite;
  }
}

@keyframes turn {
  to { transform: rotate(1turn); }
}

@keyframes call {
  from { box-shadow: 0 0 0 0 rgb(230 180 94 / 0.6); }
  70%, to { box-shadow: 0 0 0 0.5rem rgb(230 180 94 / 0); }
}

@keyframes line {
  from { opacity: 0; transform: translateY(0.25rem); }
}

@keyframes blink {
  to { opacity: 0; }
}

@media (max-width: 47.999rem) {
  .term {
    height: auto;
  }

  .term--after {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 27.5rem 17rem;
  }

  .term--before {
    grid-template-rows: auto 17rem;
  }

  .term-pane {
    padding: 1rem;
    font-size: 0.8125rem;
  }
}
</style>
