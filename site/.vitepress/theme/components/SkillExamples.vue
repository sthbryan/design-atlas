<script setup>
// One shortened session per Design Atlas skill, drawn as a chat and switched with tabs.
import { nextTick, onMounted, ref, watch } from 'vue';

const tabs = [
  { id: 'studio', skill: 'design-atlas-studio', label: 'Studio', scene: 'A bike repair shop keeps missing the pickup times it promised customers.' },
  { id: 'research', skill: 'design-atlas-research', label: 'Research', scene: 'A team wants a better 404 page than the default “Not found”.' },
  { id: 'ui', skill: 'design-atlas-ui', label: 'UI', scene: 'A project that keeps its design in DESIGN.md needs a dark theme.' },
  { id: 'slop', skill: 'design-atlas-slop', label: 'Slop', scene: 'A founder worries their new landing page looks like every other startup site.' },
  { id: 'voice', skill: 'design-atlas-voice', label: 'Voice', scene: 'An invoicing app is about to send its launch email, and the draft reads like an ad.' },
];
const active = ref('studio');
const tablist = ref(null);
const indicator = ref(null);

// Slide the underline to the selected tab. Until this runs (before hydration) the selected tab keeps its own border.
function moveIndicator() {
  const button = tablist.value?.querySelector('[aria-selected="true"]');
  if (!button) return;
  indicator.value = { transform: `translateX(${button.offsetLeft}px)`, width: `${button.offsetWidth}px` };
}
onMounted(() => {
  moveIndicator();
  document.fonts?.ready.then(moveIndicator);
});
watch(active, () => nextTick(moveIndicator));

function onKey(event, index) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  let next = step === undefined ? null : (index + step + tabs.length) % tabs.length;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = tabs.length - 1;
  if (next === null) return;
  event.preventDefault();
  active.value = tabs[next].id;
  document.getElementById(`skill-example-tab-${tabs[next].id}`)?.focus();
}

const versionA = [
  { time: '14:00', job: 'Brake bleed', who: 'Ana Ruiz · no cable yet', status: 'Late by 25 min', action: 'Call Ana', risk: true },
  { time: '14:30', job: 'Wheel true', who: 'Leo Park · Sam', status: 'Ready', action: 'Notify' },
  { time: '15:00', job: 'Tune-up', who: 'Mia Chen · Sam', status: '40 min left' },
  { time: '16:00', job: 'Chain swap', who: 'Tom Gil · not started', status: 'On time' },
];
const versionB = [
  { time: '15:00', job: 'Tune-up', who: 'Mia Chen', status: 'Next' },
  { time: '16:00', job: 'Chain swap', who: 'Tom Gil', status: 'Queued' },
  { time: '14:00', job: 'Brake bleed', who: 'Ana Ruiz', status: 'Waiting for cable', risk: true },
];
const compare = ref('after');
const before = [
  { id: '#1182', bike: 'Trek FX 2', job: 'Chain swap', status: 'In progress' },
  { id: '#1183', bike: 'Brompton C', job: 'Brake bleed', status: 'Waiting' },
  { id: '#1184', bike: 'Giant Escape', job: 'Wheel true', status: 'Done' },
  { id: '#1185', bike: 'Cannondale', job: 'Tune-up', status: 'In progress' },
];
const after = [
  { time: '14:00', customer: 'Ana Ruiz', job: 'Brake bleed', bike: 'Brompton C', state: 'late', stamp: 'Late 25 min', note: 'Cable arrives 15:10', action: 'Call Ana' },
  { time: '14:30', customer: 'Leo Park', job: 'Wheel true', bike: 'Giant Escape', state: 'ready', stamp: 'Ready', note: 'Done 13:52 · Sam', action: 'Text Leo' },
  { time: '15:00', customer: 'Mia Chen', job: 'Tune-up', bike: 'Cannondale', state: 'work', stamp: 'On the stand', note: '40 min left · Jo' },
  { time: '16:00', customer: 'Tom Gil', job: 'Chain swap', bike: 'Trek FX 2', state: 'wait', stamp: 'On time', note: 'Starts 15:15 · Jo' },
];
const studioChecks = [
  'On a phone, a tablet and a desktop',
  'In light and dark mode',
  'With only a keyboard',
  'When the stock check fails: the job stays where it was and a Retry button appears',
];
const finds = [
  { name: '404 Gallery', href: '/sites/404-gallery', take: 'Ninety 404s grouped by industry. Each joke is about what that company sells.', date: '30 Oct 2026' },
  { name: '404s', href: '/sites/404s', take: 'Filter by style and by what the page lets you do. A few are small games.', date: '15 Dec 2026' },
  { name: 'Checklist Design', href: '/sites/checklist-design', take: 'The minimum a 404 needs: your logo, a title, what went wrong and a way back.', date: '30 Oct 2026' },
];
const tokens = [
  { name: '--color-bg', value: '#121212', note: 'page' },
  { name: '--color-text', value: '#F5F6FA', note: '17.3:1 on page' },
  { name: '--color-text-muted', value: '#A8AFBF', note: '8.5:1 on page' },
];
const tells = [
  'One sans-serif font for everything, at default weights',
  'A purple-to-blue gradient behind the hero',
  'Three identical cards with an icon, a title and one line each',
];
</script>

<template>
  <div class="skill-examples">
    <div ref="tablist" :class="['tabs', { 'tabs--measured': indicator }]" role="tablist" aria-label="Examples">
      <span class="tab-indicator" :style="indicator" aria-hidden="true" />
      <button
        v-for="(tab, i) in tabs"
        :id="`skill-example-tab-${tab.id}`"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="active === tab.id"
        :aria-controls="`skill-example-${tab.id}`"
        :tabindex="active === tab.id ? 0 : -1"
        @click="active = tab.id"
        @keydown="onKey($event, i)"
      >{{ tab.label }}</button>
    </div>

    <section
      v-for="tab in tabs"
      v-show="active === tab.id"
      :id="`skill-example-${tab.id}`"
      :key="tab.id"
      role="tabpanel"
      :aria-labelledby="`skill-example-tab-${tab.id}`"
      tabindex="0"
      class="panel"
    >
      <p class="scene"><span class="tag">Example</span>{{ tab.scene }}</p>

      <div class="window">
        <p class="window-bar"><span>Your agent</span><code>{{ tab.skill }}</code></p>

      <ol v-if="tab.id === 'studio'" class="chat">
        <li class="msg msg--you">
          <p class="who">You</p>
          <p>Mechanics and the front desk share one tablet, and we keep missing pickup times. Redesign the repair queue. Show me two versions first.</p>
        </li>
        <li class="msg msg--skill">
          <p class="who">Studio</p>
          <ul class="steps">
            <li>Read the queue screen, <code>DESIGN.md</code> and last month's jobs: 31 of 212 pickups were missed, 24 of them waiting on a part</li>
            <li>Looked at three dispatch boards in the atlas, at phone and desktop size</li>
            <li>Wrote down the stock answer, a kanban of coloured cards, so neither sketch is it</li>
          </ul>
          <p>Your shop already has a system that works: the paper tag on every bike, with the time you promised. The screen should be that rail of tags, so a missed pickup looks like a tag hanging past “now”.</p>
          <p>Two people read it for different reasons. The front desk wants the customer about to be let down; the mechanic wants the next job. Two sketches:</p>
          <div class="versions">
            <div class="screen" role="img" aria-label="Sketch A: grey tags hung on a rail in pickup order, with a now line; the 14:00 tag hangs past it, marked late, with a call button">
              <p class="screen-title">A · Tag rail <span>front desk first</span></p>
              <p class="screen-sub">Today · 1 pickup at risk</p>
              <ol class="sketch-rail">
                <li v-for="(r, n) in versionA" :key="r.time" :class="{ 'is-risk': r.risk }">
                  <span v-if="n === 1" class="sketch-now" aria-hidden="true" />
                  <b>{{ r.time }}</b><span>{{ r.job }}</span><small>{{ r.status }}</small><i v-if="r.action">{{ r.action }}</i>
                </li>
              </ol>
            </div>
            <div class="screen" role="img" aria-label="Version B: Sam's next job, a wheel true for Leo Park due 14:30, shown large with a Start button; Ana Ruiz's brake bleed sits last, waiting for a cable">
              <p class="screen-title">B · By what's ready <span>mechanic first</span></p>
              <div class="next"><span class="next-label">Sam's next job · 20 min</span><strong>Wheel true for Leo Park</strong><small>Pickup 14:30 · rear wheel, 2 spokes</small><span class="fake-button">Start job</span></div>
              <p v-for="r in versionB" :key="r.time" :class="['row', { 'row--risk': r.risk }]">
                <span class="time">{{ r.time }}</span>
                <span class="job"><strong>{{ r.job }}</strong><small>{{ r.who }}</small></span>
                <span class="end"><span class="status">{{ r.status }}</span></span>
              </p>
            </div>
          </div>
          <p><strong>A</strong> hangs the 14:00 brake job past “now”, where nobody can miss it. <strong>B</strong> gets mechanics working sooner, but that brake job sinks to the bottom. You said the problem is missed pickups, so I'd go with <strong>A</strong>. Which one?</p>
        </li>
        <li class="msg msg--you msg--short"><p class="who">You</p><p>A.</p></li>
        <li class="msg msg--skill">
          <p class="who">Studio</p>
          <p>Built A with your app's own components. Here it is next to the screen you had:</p>
          <div class="compare" role="radiogroup" aria-label="Compare the queue">
            <button type="button" role="radio" :aria-checked="compare === 'before'" @click="compare = 'before'">Before</button>
            <button type="button" role="radio" :aria-checked="compare === 'after'" @click="compare = 'after'">After</button>
          </div>
          <div v-if="compare === 'before'" class="app" role="img" aria-label="Before: a list of repair tickets by ticket number, with no pickup times and every status in the same grey">
            <div class="app-bar"><strong>Repairs</strong><span>All tickets</span></div>
            <table class="app-table">
              <thead><tr><th>Ticket</th><th>Bike</th><th>Job</th><th>Status</th></tr></thead>
              <tbody><tr v-for="b in before" :key="b.id"><td>{{ b.id }}</td><td>{{ b.bike }}</td><td>{{ b.job }}</td><td><span class="flat">{{ b.status }}</span></td></tr></tbody>
            </table>
          </div>
          <div v-else class="shop" role="img" aria-label="After: a rail of paper repair tags in pickup order, with a now line at 14:25. Ana Ruiz's 14:00 brake bleed tag hangs past now, stamped Late 25 min, with the cable arriving 15:10 and a Call Ana button. Leo Park's wheel is stamped Ready with a Text Leo button.">
            <div class="shop-head">
              <span class="shop-day">Saturday 12 Dec</span>
              <span class="shop-now"><small>now</small>14:25</span>
              <span class="shop-alert">1 pickup will be missed</span>
            </div>
            <ol class="rail">
              <li v-for="(a, n) in after" :key="a.time" :class="['peg', `ticket--${a.state}`]">
                <span v-if="n === 1" class="now-line" aria-hidden="true"><span>14:25</span></span>
                <span class="ticket">
                <span class="ticket-hole" aria-hidden="true" />
                <span class="ticket-time">{{ a.time }}</span>
                <strong class="ticket-name">{{ a.customer }}</strong>
                <span class="ticket-job">{{ a.job }} · {{ a.bike }}</span>
                <span class="ticket-stamp">{{ a.stamp }}</span>
                <span class="ticket-note">{{ a.note }}</span>
                <span v-if="a.action" class="ticket-btn">{{ a.action }}</span>
                </span>
              </li>
            </ol>
          </div>
          <p>Then I checked it:</p>
          <ul class="steps">
            <li><code>shot.mjs --widths 320,390,768,1280</code> in light and dark</li>
            <li><code>check-ui.mjs</code> on the changed files: 0 findings</li>
            <li><code>slop.mjs --local</code>: 9 out of 100</li>
          </ul>
          <ul class="checks"><li v-for="c in studioChecks" :key="c">{{ c }}</li></ul>
          <p class="finding"><span class="severity">Fixed</span> At 320px four tags in a row were too narrow to read. On phones they now hang two by two, with the late tag first.</p>
        </li>
      </ol>

      <ol v-else-if="tab.id === 'research'" class="chat">
        <li class="msg msg--you">
          <p class="who">You</p>
          <p>Our 404 page just says “Not found”. Show me a few that actually help people.</p>
        </li>
        <li class="msg msg--skill">
          <p class="who">Research</p>
          <ul class="steps">
            <li><code>query.mjs --topic error-pages</code>: 22 reviewed sites</li>
            <li>Opened the top five at desktop and phone size; two had changed since review, so I left them out</li>
          </ul>
          <p>Start with these three:</p>
          <ul class="finds">
            <li v-for="f in finds" :key="f.name">
              <a :href="f.href">{{ f.name }}</a>
              <span>{{ f.take }}</span>
              <small>Reviewed {{ f.date }}</small>
            </li>
          </ul>
          <p>What carries over to you: a plain title, a search box and links to your three most visited pages. What to skip: the mini games. Your visitors arrive from old links in emails and want the page they were after.</p>
          <p>I wrote that up as a brief Studio or UI can build from.</p>
        </li>
      </ol>

      <ol v-else-if="tab.id === 'slop'" class="chat">
        <li class="msg msg--you">
          <p class="who">You</p>
          <p>How generic does our landing page look? Be honest.</p>
        </li>
        <li class="msg msg--skill">
          <p class="who">Slop</p>
          <ul class="steps">
            <li><code>slop.mjs</code> on desktop and phone: 68 from 7 signals</li>
            <li><code>jury.mjs</code>: three jurors with fresh context saw only the screenshots and scored 70, 74 and 78</li>
          </ul>
          <div class="score"><strong>72</strong><span>out of 100 · Vibe-coded</span><small>40% scan, 60% jury median</small></div>
          <p>What gave it away, with what the scan found:</p>
          <ul class="checks checks--tells"><li v-for="t in tells" :key="t">{{ t }}</li></ul>
          <p>Fix first: replace the gradient with a photo of the product in use, and turn the three cards into one customer story with a name. Studio can make those changes, then I'll score it again.</p>
        </li>
      </ol>

      <ol v-else-if="tab.id === 'voice'" class="chat">
        <li class="msg msg--you">
          <p class="who">You</p>
          <p>Our launch email says “We’re thrilled to unveil a seamless, powerful new way to get paid!” Make it sound like a person wrote it.</p>
        </li>
        <li class="msg msg--skill">
          <p class="who">Voice</p>
          <ul class="steps">
            <li><code>voice.mjs</code>: 89 out of 100. Three hype words, the team’s excitement instead of the change, one exclamation</li>
          </ul>
          <p>Here it is with only the facts you gave me:</p>
          <div class="voice-email"><p class="voice-subject"><span>Subject</span> Get paid by card from your invoices</p><p>Your clients can now pay any invoice by card. The money reaches your account in 2 working days.</p></div>
          <ul class="steps">
            <li><code>voice.mjs --before</code>: 0 out of 100. Every number and name kept, nothing added</li>
          </ul>
          <p>For a launch this size I'd skip the jury. If you have a customer who tried it early, I can add one line with their name.</p>
        </li>
      </ol>

      <ol v-else class="chat">
        <li class="msg msg--you">
          <p class="who">You</p>
          <p>Add a dark theme. Don't use anything that isn't in DESIGN.md.</p>
        </li>
        <li class="msg msg--skill">
          <p class="who">UI</p>
          <ul class="steps">
            <li><code>validate-design-md.mjs</code>: 15 of 15 sections, 0 errors</li>
          </ul>
          <p>DESIGN.md has no dark colours yet, so I added them there first and checked each one against the page colour:</p>
          <table class="tokens">
            <tbody>
              <tr v-for="t in tokens" :key="t.name">
                <td><span class="swatch" :style="{ background: t.value }" /><code>{{ t.name }}</code></td>
                <td><code>{{ t.value }}</code></td>
                <td>{{ t.note }}</td>
              </tr>
            </tbody>
          </table>
          <ul class="steps">
            <li>Built the theme from those tokens only</li>
            <li><code>shot.mjs --theme dark --widths 390,1280</code>, then compared each screen with the file</li>
          </ul>
          <p class="finding"><span class="severity">Important</span> The search box uses <code>#333</code>, which isn't in DESIGN.md. It should use <code>--color-surface-raised</code>.</p>
          <p>Want me to fix it?</p>
        </li>
      </ol>
      </div>
    </section>
  </div>
</template>

<style scoped>
.skill-examples {
  margin: 1.5rem 0 2rem;
}

.tabs {
  position: relative;
  display: flex;
  gap: 0.25rem;
  border-bottom: 1px solid var(--color-border);
}

@media (max-width: 29.999rem) {
  .tabs {
    gap: 0;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .tabs button {
    padding-inline: 0.625rem;
  }
}

.tabs button {
  margin-bottom: -1px;
  padding: 0.5rem 1rem;
  border: 0;
  border-bottom: 2px solid transparent;
  background: none;
  font: inherit;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-text-muted);
  cursor: pointer;
}

.tabs button:hover {
  color: var(--color-text);
}

.tabs button[aria-selected='true'] {
  border-bottom-color: var(--color-text);
  color: var(--color-text);
}

.tabs button:focus-visible,
.panel:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.panel {
  padding-top: 1.25rem;
}

.tab-indicator {
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-text);
}

.tabs--measured button[aria-selected='true'] {
  border-bottom-color: transparent;
}

@media (prefers-reduced-motion: no-preference) {
  .tab-indicator {
    transition: transform 240ms var(--ease-out), width 240ms var(--ease-out);
  }

  .tabs button {
    transition: color 150ms ease;
  }

  .panel {
    animation: panel-in 220ms var(--ease-out);
  }
}

@keyframes panel-in {
  from {
    opacity: 0;
    transform: translateY(0.375rem);
  }
}

.scene {
  margin: 0 0 1.25rem;
  color: var(--color-text-muted);
}

.tag {
  display: inline-block;
  margin-right: 0.5rem;
  padding: 0.125rem 0.5rem;
  border: 1px solid var(--color-border-control);
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text);
}

.chat {
  display: grid;
  gap: 1rem;
  max-width: 44rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.chat > li + li {
  margin-top: 0;
}

.msg {
  max-width: 75%;
  padding: 0.875rem 1rem;
  border-radius: 1rem;
  font-size: 0.9375rem;
  line-height: 1.55;
}

.msg p {
  margin: 0.5rem 0 0;
}

.msg .who {
  margin: 0;
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.msg--you {
  justify-self: end;
  border-bottom-right-radius: 0.25rem;
  background: var(--color-accent-soft);
}

.msg--short {
  max-width: none;
}

.msg--skill {
  justify-self: start;
  max-width: 90%;
  border: 1px solid var(--color-border);
  border-bottom-left-radius: 0.25rem;
  background: var(--color-surface);
}

.versions {
  display: grid;
  align-items: start;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: 0.75rem;
  margin: 0.875rem 0;
}

.screen {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  background: var(--color-bg);
  font-size: 0.8125rem;
}

.msg .screen-title {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  margin: 0;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--color-border);
  font-weight: 600;
}

.screen-title span {
  font-weight: 400;
  color: var(--color-text-muted);
}

.msg .screen-sub {
  margin: 0;
  padding: 0.375rem 0.75rem;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 0.75rem;
}

.msg .row {
  display: grid;
  grid-template-columns: 2.75rem 1fr auto;
  gap: 0.5rem;
  align-items: center;
  margin: 0;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.msg .row:last-child {
  border-bottom: 0;
}

.time {
  align-self: start;
  padding-top: 0.0625rem;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
}

.job {
  display: grid;
  min-width: 0;
}

.job strong {
  font-weight: 600;
}

.job small,
.next small {
  color: var(--color-text-muted);
  font-size: 0.75rem;
}

.end {
  display: grid;
  justify-items: end;
  gap: 0.25rem;
}

.status {
  color: var(--color-text-muted);
  font-size: 0.75rem;
  white-space: nowrap;
}

.mini-button {
  padding: 0.125rem 0.5rem;
  border-radius: 0.375rem;
  background: var(--color-text);
  color: var(--color-bg);
  font-size: 0.6875rem;
  font-weight: 600;
}

.row--risk {
  box-shadow: inset 3px 0 0 var(--color-warning);
  background: var(--color-warning-soft);
}

.row--risk .time,
.row--risk .status {
  font-weight: 600;
  color: var(--color-warning);
}

.next {
  display: grid;
  justify-items: start;
  gap: 0.125rem;
  padding: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.next-label {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.next strong {
  font-size: 0.9375rem;
}

.fake-button {
  margin-top: 0.375rem;
  padding: 0.25rem 0.625rem;
  border-radius: 0.375rem;
  background: var(--color-text);
  color: var(--color-bg);
  font-size: 0.75rem;
  font-weight: 600;
}

.checks,
.finds {
  margin: 0.5rem 0 0;
  padding: 0;
  list-style: none;
}

.checks li {
  position: relative;
  margin: 0.25rem 0 0;
  padding-left: 1.375rem;
}

.checks li::before {
  content: '✓';
  position: absolute;
  left: 0;
  font-weight: 700;
  color: var(--color-success);
}

.checks--tells li::before {
  content: '!';
  color: var(--color-warning);
}

.finds li {
  display: grid;
  gap: 0.125rem;
  margin: 0.625rem 0 0;
  padding: 0.625rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  background: var(--color-bg);
}

.finds a {
  font-weight: 600;
}

.finds small {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.tokens {
  display: table;
  width: 100%;
  margin: 0.75rem 0;
  border-collapse: collapse;
  font-size: 0.8125rem;
}

.tokens tr {
  background: none;
}

.finding code {
  white-space: nowrap;
}

.tokens td {
  padding: 0.375rem 0.5rem;
  border: 0;
  border-bottom: 1px solid var(--color-border);
  background: none;
}

.tokens tr:last-child td {
  border-bottom: 0;
}

.swatch {
  display: inline-block;
  width: 0.875rem;
  height: 0.875rem;
  margin-right: 0.5rem;
  border: 1px solid var(--color-border-control);
  border-radius: 0.25rem;
  vertical-align: -0.125rem;
}

.finding {
  padding: 0.625rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  background: var(--color-bg);
}

.severity {
  display: inline-block;
  margin-right: 0.375rem;
  padding: 0 0.4rem;
  border-radius: 0.25rem;
  background: var(--color-warning-soft);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-warning);
}

@media (max-width: 40rem) {
  .msg {
    max-width: 92%;
  }
}
.voice-email {
  margin-top: 0.75rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  background: var(--color-surface-raised);
}

.voice-email p {
  margin: 0;
}

.voice-email .voice-subject {
  margin-bottom: 0.375rem;
  font-weight: 600;
}

.voice-subject span {
  margin-right: 0.375rem;
  color: var(--color-text-muted);
  font-weight: 400;
}
.window {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 0.875rem;
  background: var(--color-surface);
}

.window-bar {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin: 0;
  padding: 0.625rem 1rem;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 0.8125rem;
}

.window-bar code {
  padding: 0;
  background: none;
  font-size: 0.75rem;
}

.window .chat {
  max-width: none;
  padding: 1.25rem 1rem;
}

.window .msg--skill {
  max-width: 100%;
  border: 0;
  background: transparent;
  padding-left: 0;
}

.steps {
  display: grid;
  gap: 0.25rem;
  margin: 0.5rem 0 0.75rem;
  padding: 0.5rem 0.75rem;
  border-left: 2px solid var(--color-border);
  list-style: none;
  color: var(--color-text-muted);
  font-size: 0.8125rem;
}

.steps li {
  margin: 0;
}

.steps code {
  font-size: 0.75rem;
}

.score {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.5rem;
  margin: 0.75rem 0;
}

.score strong {
  font-size: 2rem;
  line-height: 1;
}

.score small {
  flex-basis: 100%;
  color: var(--color-text-muted);
}
.compare {
  display: inline-flex;
  gap: 0.25rem;
  margin: 0.25rem 0 0.75rem;
  padding: 0.1875rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
}

.compare button {
  min-height: 2rem;
  padding: 0 0.75rem;
  border-radius: 0.375rem;
  color: var(--color-text-muted);
  font-size: 0.8125rem;
}

.compare button[aria-checked='true'] {
  background: var(--color-text);
  color: var(--color-bg);
  font-weight: 600;
}

.compare button:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.app {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  background: #f7f7f5;
  color: #1b1b1a;
  font-size: 0.8125rem;
}

.app-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 1rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #e3e3df;
  background: #fff;
}

.app-bar strong {
  font-size: 0.9375rem;
}

.app-bar span {
  color: #6b6b66;
}

.app-bar em {
  font-style: normal;
  font-weight: 600;
  color: #b4430f;
}

.app-table {
  display: table;
  width: 100%;
  margin: 0;
  border-collapse: collapse;
}

.app-table th,
.app-table td {
  padding: 0.5rem 1rem;
  border: 0;
  border-bottom: 1px solid #e3e3df;
  background: transparent;
  color: #1b1b1a;
  text-align: left;
  font-size: 0.8125rem;
}

.app-table th {
  color: #6b6b66;
  font-weight: 500;
}

.app-table tr {
  background: transparent !important;
  border: 0;
}

.flat {
  color: #6b6b66;
}

@media (max-width: 40rem) {
  .app-table th:nth-child(2),
  .app-table td:nth-child(2) {
    display: none;
  }
}

.shop {
  overflow: hidden;
  border-radius: 0.75rem;
  background-color: #2b2925;
  background-image: radial-gradient(#3b3833 1.5px, transparent 1.6px);
  background-size: 18px 18px;
  color: #f1ead9;
}

.shop-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 1rem;
  padding: 0.875rem 1rem 0;
}

.shop-day {
  color: #b9b09c;
  font-size: 0.8125rem;
}

.shop-now {
  font-family: var(--vp-font-family-mono);
  font-size: 1.375rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.shop-now small {
  margin-right: 0.375rem;
  color: #b9b09c;
  font-size: 0.6875rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.shop-alert {
  margin-left: auto;
  color: #ff9a6b;
  font-size: 0.8125rem;
  font-weight: 600;
}

.rail {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
  margin: 0;
  padding: 2.25rem 1rem 1.25rem;
  list-style: none;
}

.rail::before {
  content: '';
  position: absolute;
  top: 1rem;
  right: 0.5rem;
  left: 0.5rem;
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(#8d8676, #5d584e);
}

.peg {
  position: relative;
  display: grid;
  margin: 0 !important;
}

.peg::before {
  content: '';
  position: absolute;
  top: -1.25rem;
  left: 50%;
  width: 1px;
  height: 1.75rem;
  background: #cfc6b2;
}

.ticket {
  position: relative;
  display: grid;
  align-content: start;
  gap: 0.125rem;
  padding: 1.375rem 0.75rem 0.75rem;
  border-radius: 0.25rem 0.25rem 0.375rem 0.375rem;
  background: #ecdfc1;
  color: #2a241b;
  box-shadow: 0 6px 12px rgb(0 0 0 / 0.35);
  clip-path: polygon(14% 0, 86% 0, 100% 10%, 100% 100%, 0 100%, 0 10%);
}

.ticket-hole {
  position: absolute;
  top: 0.4375rem;
  left: 50%;
  width: 0.5rem;
  height: 0.5rem;
  margin-left: -0.25rem;
  border-radius: 50%;
  background: #2b2925;
}

.ticket-time {
  font-family: var(--vp-font-family-mono);
  font-size: 1.25rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.ticket-name {
  margin-top: 0.25rem;
  font-size: 0.875rem;
}

.ticket-job,
.ticket-note {
  color: #6a604f;
  font-size: 0.6875rem;
  line-height: 1.35;
}

.ticket-stamp {
  justify-self: start;
  margin: 0.5rem 0 0.125rem;
  padding: 0.0625rem 0.375rem;
  border: 1.5px solid currentColor;
  border-radius: 0.1875rem;
  color: #6a604f;
  font-family: var(--vp-font-family-mono);
  font-size: 0.625rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.ticket-btn {
  justify-self: start;
  margin-top: 0.5rem;
  padding: 0.3125rem 0.625rem;
  border-radius: 0.25rem;
  background: #2a241b;
  color: #ecdfc1;
  font-size: 0.75rem;
  font-weight: 600;
}

.ticket--late .ticket {
  transform: rotate(-2.5deg) translateY(4px);
}

.ticket--late .ticket-stamp {
  color: #b3360f;
  transform: rotate(-4deg);
}

.ticket--late .ticket-time,
.ticket--late .ticket-note {
  color: #b3360f;
}

.ticket--ready .ticket-stamp {
  color: #2f6b3a;
}

.now-line {
  position: absolute;
  top: -2.25rem;
  bottom: -1.25rem;
  left: -0.4375rem;
  width: 2px;
  background: #ff9a6b;
}

.now-line span {
  position: absolute;
  top: 0.125rem;
  left: 0.375rem;
  color: #ff9a6b;
  font-family: var(--vp-font-family-mono);
  font-size: 0.625rem;
  font-weight: 700;
}

@media (max-width: 40rem) {
  .rail {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 2.25rem;
  }

  .rail::before {
    display: none;
  }

  .peg::before {
    display: none;
  }

  .now-line {
    display: none;
  }

  .shop-alert {
    margin-left: 0;
    flex-basis: 100%;
  }
}

.sketch-rail {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.375rem;
  margin: 0;
  padding: 1.25rem 0.625rem 0.75rem;
  list-style: none;
}

.sketch-rail::before {
  content: '';
  position: absolute;
  top: 0.625rem;
  right: 0.375rem;
  left: 0.375rem;
  height: 2px;
  background: var(--color-border-control);
}

.sketch-rail li {
  position: relative;
  display: grid;
  align-content: start;
  gap: 0.125rem;
  min-height: 7rem;
  margin: 0 !important;
  padding: 0.5rem 0.375rem;
  border: 1px dashed var(--color-border-control);
  border-radius: 0.25rem;
  font-size: 0.6875rem;
  line-height: 1.3;
}

.sketch-rail b {
  font-family: var(--vp-font-family-mono);
  font-size: 0.8125rem;
}

.sketch-rail small {
  color: var(--color-text-muted);
}

.sketch-rail i {
  justify-self: start;
  margin-top: 0.25rem;
  padding: 0 0.25rem;
  border: 1px solid var(--color-text);
  border-radius: 0.1875rem;
  font-style: normal;
  font-size: 0.625rem;
}

.sketch-rail .is-risk {
  border-style: solid;
  border-color: var(--color-warning);
  transform: rotate(-2deg);
}

.sketch-rail .is-risk b,
.sketch-rail .is-risk small {
  color: var(--color-warning);
}

.sketch-now {
  position: absolute;
  top: -0.875rem;
  bottom: -0.5rem;
  left: -0.25rem;
  width: 1px;
  background: var(--color-warning);
}
</style>
