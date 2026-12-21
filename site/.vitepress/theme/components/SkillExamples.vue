<script setup>
// One shortened session per Design Atlas skill, drawn as a chat and switched with tabs.
import { nextTick, onMounted, ref, watch } from 'vue';

const tabs = [
  { id: 'studio', skill: 'design-atlas-studio', label: 'Studio', scene: 'A pottery studio gets the same message all week: is my piece out of the kiln yet?' },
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

const stages = ['Drying', 'Bisque', 'Glaze', 'Ready'];
const shapes = {
  mug: 'M18 24h34v38a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6z',
  bowl: 'M8 36h64c0 18-14 30-32 30S8 54 8 36z',
  vase: 'M34 10h12v9c0 7 14 13 14 30 0 12-8 19-20 19s-20-7-20-19c0-17 14-23 14-30z',
  plate: 'M6 58h68l-7 8H13z',
};
const before = [
  { piece: 'Mug', made: '2 Dec', status: 'In progress' },
  { piece: 'Bowl', made: '4 Dec', status: 'In progress' },
  { piece: 'Vase', made: '6 Dec', status: 'In progress' },
  { piece: 'Plate', made: '10 Dec', status: 'In progress' },
];
const pieces = [
  { name: 'Bud vase', shape: 'vase', stage: 1, clay: 'bisque', state: 'Waiting for your glaze', note: 'Glaze it by Thu 18:00 to make Friday', action: 'Book a slot', due: true },
  { name: 'Speckled mug', shape: 'mug', stage: 3, clay: 'glazed', state: 'Ready', note: 'On shelf C3 since Wed', action: 'Picked it up' },
  { name: 'Wide bowl', shape: 'bowl', stage: 2, clay: 'kiln', state: 'In the glaze firing', note: 'Out Fri 10:00' },
  { name: 'Side plate', shape: 'plate', stage: 0, clay: 'raw', state: 'Drying on the rack', note: 'Bisque firing Mon' },
];
const compare = ref('after');
const studioChecks = [
  'On a phone, a tablet and a desktop',
  'In light and dark mode',
  'With only a keyboard and a screen reader',
  'When the kiln log is late: the date says “waiting on the kiln log” instead of guessing',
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
          <p>Members of our pottery studio keep messaging to ask if their pieces are out of the kiln. Redesign the My pieces page in the members app. Show me options first.</p>
        </li>
        <li class="msg msg--skill">
          <p class="who">Studio</p>
          <ul class="steps">
            <li>Read the My pieces page, <code>DESIGN.md</code> and three weeks of member messages: 58 of 71 asked when a piece would be ready</li>
            <li>Read the kiln log: every piece goes through a bisque firing and a glaze firing, and each one ends at a known time</li>
            <li>Wrote down the stock answer, a grid of photo cards with status badges, so neither sketch is it</li>
          </ul>
          <p>Today the page says “In progress” for a mug cooling in the kiln and for a vase nobody has glazed yet. Members can't tell which wait is theirs.</p>
          <p>Clay already shows its own progress: raw clay is grey, bisque is pale and chalky, glaze is coloured and shiny. The page can show each piece in the colour it is now, with the one date that matters next. Two sketches:</p>
          <div class="versions">
            <div class="screen" role="img" aria-label="Sketch A: the member's four pieces standing on a shelf, each outlined in the shade of its clay stage, with the next date under it; the vase is marked as needing glaze by Thursday">
              <p class="screen-title">A · Your shelf <span>member first</span></p>
              <p class="screen-sub">4 pieces · 1 needs you</p>
              <ol class="sketch-shelf">
                <li v-for="p in pieces" :key="p.name" :class="[`clay--${p.clay}`, { 'is-due': p.due }]">
                  <svg viewBox="0 0 80 72" aria-hidden="true"><path :d="shapes[p.shape]" /></svg>
                  <span>{{ p.name.split(' ')[1] }}</span><small>{{ p.note.split(' to ')[0] }}</small>
                </li>
              </ol>
            </div>
            <div class="screen" role="img" aria-label="Sketch B: the studio's kiln schedule as three firings in a column, with the member's pieces listed under the firing they are in">
              <p class="screen-title">B · Kiln schedule <span>studio first</span></p>
              <p class="screen-sub">This week's firings</p>
              <ol class="sketch-kiln">
                <li><b>Glaze · Thu 18:00 → Fri 10:00</b><span>Bowl</span><small>kiln full</small></li>
                <li><b>Bisque · Mon 09:00 → Tue 08:00</b><span>Plate</span></li>
                <li class="is-out"><b>Not in a firing</b><span>Mug · on shelf C3</span><span>Vase · needs glaze</span></li>
              </ol>
            </div>
          </div>
          <p><strong>A</strong> answers the message members actually send: where is my mug. <strong>B</strong> is how the studio thinks, but a member has to find their own pieces inside it, and the vase that needs them sits at the bottom. I'd go with <strong>A</strong> and take B's firing times as its dates. Which one?</p>
        </li>
        <li class="msg msg--you msg--short"><p class="who">You</p><p>A.</p></li>
        <li class="msg msg--skill">
          <p class="who">Studio</p>
          <p>Built A with your app's own components. Here it is next to the page you had:</p>
          <div class="compare" role="radiogroup" aria-label="Compare the page">
            <button type="button" role="radio" :aria-checked="compare === 'before'" @click="compare = 'before'">Before</button>
            <button type="button" role="radio" :aria-checked="compare === 'after'" @click="compare = 'after'">After</button>
          </div>
          <div v-if="compare === 'before'" class="app" role="img" aria-label="Before: a table of four pieces by the date they were made, every one marked In progress">
            <div class="app-bar"><strong>My pieces</strong><span>4 pieces</span></div>
            <table class="app-table">
              <thead><tr><th>Piece</th><th>Made</th><th>Status</th></tr></thead>
              <tbody><tr v-for="b in before" :key="b.piece"><td>{{ b.piece }}</td><td>{{ b.made }}</td><td><span class="flat">{{ b.status }}</span></td></tr></tbody>
            </table>
          </div>
          <div v-else class="studio" role="img" aria-label="After: four pieces standing on a shelf, each drawn in the colour of its clay. The speckled mug is glazed green and ready on shelf C3. The wide bowl is in the glaze firing, out Friday 10:00. The bud vase comes first, larger and marked in cobalt: it is pale bisque and waiting for glaze by Thursday 18:00, with a Book a slot button. The side plate is grey raw clay, drying, bisque firing Monday.">
            <div class="studio-head">
              <strong>Your pieces</strong>
              <span class="studio-kiln"><i aria-hidden="true" />Kiln: glaze firing, out Fri 10:00</span>
            </div>
            <ol class="pots">
              <li v-for="p in pieces" :key="p.name" :class="['pot', `clay--${p.clay}`, { 'is-due': p.due }]">
                <svg class="pot-art" viewBox="0 0 80 72" aria-hidden="true">
                  <path :d="shapes[p.shape]" />
                  <path v-if="p.shape === 'mug'" class="pot-handle" d="M52 32h5a9 9 0 0 1 0 18h-5" />
                  <path v-if="p.clay === 'glazed'" class="pot-shine" d="M24 30v24" />
                </svg>
                <span class="pot-ledge" aria-hidden="true" />
                <strong class="pot-name">{{ p.name }}</strong>
                <span class="pot-state">{{ p.state }}</span>
                <span class="pot-note">{{ p.note }}</span>
                <span class="pot-track" aria-hidden="true"><span v-for="(st, n) in stages" :key="st" :class="{ 'is-on': n <= p.stage }" /></span>
                <span class="pot-step">{{ stages[p.stage] }} · step {{ p.stage + 1 }} of 4</span>
                <span v-if="p.action" class="pot-btn">{{ p.action }}</span>
              </li>
            </ol>
          </div>
          <p>Then I checked it:</p>
          <ul class="steps">
            <li><code>shot.mjs --widths 320,390,768,1280</code> in light and dark</li>
            <li><code>check-ui.mjs</code> on the changed files: 0 findings</li>
            <li><code>slop.mjs --local</code>: 8 out of 100</li>
          </ul>
          <ul class="checks"><li v-for="c in studioChecks" :key="c">{{ c }}</li></ul>
          <p class="finding"><span class="severity">Fixed</span> The stage was only in the colour of the clay, which a colour-blind member can't read. Each piece now also names its stage and shows it as step 1 to 4.</p>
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
small {
  font-size: 0.75rem;
}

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
  font-size: 0.75rem;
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


.sketch-shelf {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.5rem;
  margin: 0;
  padding: 0.75rem 0.75rem 0.875rem;
  list-style: none;
}

.sketch-shelf li {
  display: grid;
  justify-items: center;
  gap: 0.125rem;
  margin: 0 !important;
  font-size: 0.75rem;
  line-height: 1.3;
  text-align: center;
}

.sketch-shelf svg {
  width: 100%;
  height: 4.5rem;
  border-bottom: 2px solid var(--color-border-control);
}

.sketch-shelf path {
  fill: none;
  stroke: var(--color-text-muted);
  stroke-width: 2;
  stroke-dasharray: 4 3;
}

.sketch-shelf .clay--raw path { fill: color-mix(in srgb, var(--color-text-muted) 35%, transparent); }
.sketch-shelf .clay--bisque path { fill: color-mix(in srgb, var(--color-text-muted) 15%, transparent); }
.sketch-shelf .clay--glazed path,
.sketch-shelf .clay--kiln path { fill: color-mix(in srgb, var(--color-text) 55%, transparent); }

.sketch-shelf span {
  font-weight: 600;
  text-transform: capitalize;
}

.sketch-shelf small {
  color: var(--color-text-muted);
}

.sketch-shelf .is-due small {
  color: var(--color-warning);
}

.sketch-kiln {
  display: grid;
  gap: 0.375rem;
  margin: 0;
  padding: 0.75rem;
  list-style: none;
}

.sketch-kiln li {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.5rem;
  margin: 0 !important;
  padding: 0.5rem 0.625rem;
  border: 1px dashed var(--color-border-control);
  border-radius: 0.25rem;
  font-size: 0.75rem;
}

.sketch-kiln b {
  flex-basis: 100%;
  font-family: var(--vp-font-family-mono);
  font-size: 0.75rem;
  font-weight: 600;
}

.sketch-kiln span {
  padding: 0 0.375rem;
  border: 1px solid var(--color-border-control);
  border-radius: 999px;
}

.sketch-kiln small {
  color: var(--color-text-muted);
}

.sketch-kiln .is-out {
  opacity: 0.7;
}

/* The built page: the studio's own light plaster palette in both themes, like a real screenshot. */
.studio {
  --plaster: #eceeeb;
  --ink: #1f2321;
  --ink-soft: #565d59;
  --raw: #a29b91;
  --bisque: #ead0b8;
  --glaze: #7fae9c;
  --kiln: #c9b8a6;
  --due: #24479a;
  padding: 1.25rem 1.25rem 1.5rem;
  border-radius: 0.75rem;
  background: var(--plaster);
  color: var(--ink);
}

.studio-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 1rem;
  margin-bottom: 1rem;
}

.studio-head strong {
  font-size: 1.125rem;
}

.studio-kiln {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  color: var(--ink-soft);
  font-size: 0.8125rem;
}

.studio-kiln i {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: #d9792b;
  box-shadow: 0 0 0 3px rgb(217 121 43 / 0.25);
}

.pots {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) repeat(3, minmax(0, 1fr));
  gap: 1.5rem 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pot {
  display: grid;
  align-content: start;
  gap: 0.25rem;
  margin: 0 !important;
  font-size: 0.8125rem;
  line-height: 1.35;
}

.pot-art {
  width: 100%;
  height: 6.5rem;
}

.pot-art path {
  stroke: var(--ink);
  stroke-width: 1.5;
  stroke-linejoin: round;
}

.pot-handle {
  fill: none;
}

.clay--raw .pot-art path:first-child { fill: var(--raw); }
.clay--bisque .pot-art path:first-child { fill: var(--bisque); }
.clay--glazed .pot-art path:first-child { fill: var(--glaze); }
.clay--kiln .pot-art path:first-child { fill: var(--kiln); stroke-dasharray: 3 3; }

.pot-shine {
  fill: none;
  stroke: rgb(255 255 255 / 0.7) !important;
  stroke-width: 3 !important;
  stroke-linecap: round;
}

.pot-ledge {
  height: 0.375rem;
  margin: -0.125rem -0.5rem 0.5rem;
  border-radius: 2px;
  background: #c9ccc8;
}

.pot-name {
  font-size: 0.9375rem;
}

.pot-state {
  font-weight: 600;
}

.pot-note {
  color: var(--ink-soft);
  font-variant-numeric: tabular-nums;
}

.is-due .pot-state,
.is-due .pot-note {
  color: var(--due);
}

.pot.is-due {
  padding: 0 1rem 1rem;
  border-left: 3px solid var(--due);
}

.pot.is-due .pot-art {
  height: 8.5rem;
}

.pot.is-due .pot-name {
  font-size: 1.125rem;
}

.pot.is-due .pot-btn {
  background: var(--due);
}

.pot-track {
  display: flex;
  gap: 3px;
  margin-top: 0.375rem;
}

.pot-track span {
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: rgb(31 35 33 / 0.15);
}

.pot-track .is-on {
  background: var(--ink);
}

.pot-step {
  color: var(--ink-soft);
  font-size: 0.75rem;
}

.pot-btn {
  justify-self: start;
  margin-top: 0.375rem;
  padding: 0.375rem 0.75rem;
  border-radius: 0.375rem;
  background: var(--ink);
  color: var(--plaster);
  font-weight: 600;
  font-size: 0.8125rem;
  white-space: nowrap;
}

.clay--glazed .pot-btn {
  border: 1px solid var(--ink);
  background: transparent;
  color: var(--ink);
}

@media (max-width: 40rem) {
  .pots,
  .sketch-shelf {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pot.is-due {
    grid-column: 1 / -1;
  }
}
</style>
