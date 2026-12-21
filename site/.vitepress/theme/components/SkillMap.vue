<script setup>
import SkillIcon from './SkillIcon.vue';

// Which Design Atlas skill covers each step of a design job. 2 leads the step, 1 helps, 0 not covered.
const skills = [
  {
    id: 'studio',
    name: 'Design Atlas Studio',
    slug: 'design-atlas-studio',
    version: '4.0.0',
    short: 'Studio',
    role: 'Design and build',
    when: 'You don’t know yet what the screen should look like, or what you have looks like every other app.',
    gives: 'A mockup of each idea and the one it would pick. It builds nothing until you choose.',
    ask: 'Our checkout feels generic. Show me five ways it could look.',
  },
  {
    id: 'atlas',
    name: 'Design Atlas Research',
    slug: 'design-atlas-research',
    version: '4.0.0',
    short: 'Research',
    role: 'Look it up',
    when: 'You want to see how other people solved the same problem before you start.',
    gives: 'Real sites from the atlas and what to copy from each.',
    ask: 'Find pricing pages that make annual plans easy to compare.',
  },
  {
    id: 'ui',
    name: 'Design Atlas UI',
    slug: 'design-atlas-ui',
    version: '4.0.0',
    short: 'UI',
    role: 'Stick to the plan',
    when: 'You have an Atlas brief ready to build or a project DESIGN.md to follow.',
    gives: 'Screens built to your brief or your project’s design rules.',
    ask: 'Add a dark theme without leaving DESIGN.md.',
  },
  {
    id: 'slop',
    name: 'Design Atlas Slop',
    slug: 'design-atlas-slop',
    version: '4.0.0',
    short: 'Slop',
    role: 'Check for slop',
    when: 'You suspect your site looks like every other template, or like an AI made it.',
    gives: 'A 0–100 score and the first changes to make. The score includes a blind jury when available. Otherwise it comes from the automated scan alone.',
    ask: 'How generic does our landing page look?',
  },
  {
    id: 'voice',
    name: 'Design Atlas Voice',
    slug: 'design-atlas-voice',
    version: '4.0.0',
    short: 'Voice',
    role: 'Say it plainly',
    when: 'Your copy sounds like an ad, a template or a chatbot, or you need the words for a button or an error.',
    gives: 'Copy in plain words that keeps every fact, and a score when you want one.',
    ask: 'Rewrite our launch email so it doesn’t sound like AI.',
  },
];

const steps = [
  ['Find examples', { atlas: 2, studio: 1, ui: 0, slop: 0, voice: 0 }],
  ['Work out who the screen is for', { atlas: 0, studio: 2, ui: 1, slop: 0, voice: 1 }],
  ['Sketch versions, wait for your pick', { atlas: 0, studio: 2, ui: 1, slop: 0, voice: 0 }],
  ['Choose readable colours', { atlas: 0, studio: 2, ui: 1, slop: 0, voice: 0 }],
  ['Write or check DESIGN.md', { atlas: 0, studio: 1, ui: 2, slop: 0, voice: 0 }],
  ['Write the words on the page', { atlas: 0, studio: 1, ui: 0, slop: 0, voice: 2 }],
  ['Build with your project’s styles', { atlas: 0, studio: 2, ui: 2, slop: 0, voice: 0 }],
  ['Test on phone, desktop and keyboard', { atlas: 0, studio: 2, ui: 2, slop: 0, voice: 0 }],
  ['Review a finished screen', { atlas: 0, studio: 2, ui: 2, slop: 1, voice: 1 }],
  ['Score how generic it looks', { atlas: 0, studio: 1, ui: 0, slop: 2, voice: 0 }],
  ['Score how AI the copy sounds', { atlas: 0, studio: 0, ui: 0, slop: 1, voice: 2 }],
];

const source = (slug) => `https://github.com/sthbryan/design-atlas/blob/main/skills/${slug}/SKILL.md`;

const label = ['Not covered', 'Helps', 'Leads'];
</script>

<template>
  <div class="skill-cards">
    <article v-for="s in skills" :id="s.slug" :key="s.id" :class="['skill-card', `skill-card--${s.id}`]">
      <div>
        <SkillIcon :slug="s.slug" class="skill-row-icon" />
        <p class="skill-role">{{ s.role }}</p>
        <h3>{{ s.name }}</h3>
        <p class="skill-slug"><code>{{ s.slug }}</code> · {{ s.version }}</p>
        <p class="skill-source"><a :href="source(s.slug)">Read the skill</a></p>
      </div>
      <dl>
        <div><dt>Use it when</dt><dd>{{ s.when }}</dd></div>
        <div><dt>You get</dt><dd>{{ s.gives }}</dd></div>
        <div><dt>Try</dt><dd class="skill-ask">“{{ s.ask }}”</dd></div>
      </dl>
    </article>
  </div>

  <figure class="skill-map">
    <div class="skill-map-scroll">
      <table>
        <caption>Which skill does what, step by step</caption>
        <thead>
          <tr>
            <th scope="col">Step</th>
            <th v-for="s in skills" :key="s.id" scope="col"><span class="long">{{ s.name }}</span><span class="short" :title="s.name">{{ s.short }}</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[step, cover] in steps" :key="step">
            <th scope="row">{{ step }}</th>
            <td v-for="s in skills" :key="s.id">
              <span :class="['mark', `mark--${cover[s.id]}`]" :title="label[cover[s.id]]">
                <span class="mark-text">{{ label[cover[s.id]] }}</span>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <figcaption>
      <span class="mark mark--2" aria-hidden="true" /> Leads the step
      <span class="mark mark--1" aria-hidden="true" /> Helps
      <span class="mark mark--0" aria-hidden="true" /> Not covered
    </figcaption>
  </figure>
</template>

<style scoped>
.skill-cards {
  margin: 1.5rem 0;
  border-top: 1px solid var(--color-border);
}

.skill-card {
  display: grid;
  grid-template-columns: minmax(12rem, 1fr) minmax(0, 2.4fr);
  gap: 0.5rem 2rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--color-border);
  scroll-margin-top: calc(var(--vp-nav-height) + 1rem);
}

.skill-row-icon {
  display: block;
  margin-bottom: var(--space-sm);
}

.skill-role {
  margin: 0;
  font: 500 0.75rem/1.4 var(--vp-font-family-mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.skill-card h3 {
  margin: 0.25rem 0;
  padding: 0;
  border: 0;
  font-size: 1.25rem;
}

.skill-slug {
  margin: 0;
  font-size: 0.8125rem;
}

.skill-card dl {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0 1.5rem;
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
}

.skill-card dl > div {
  margin: 0;
}

.skill-card dt {
  margin: 0;
  font-weight: 600;
}

.skill-card dd {
  margin: 0.125rem 0 0;
  color: var(--color-text-muted);
}

.skill-source {
  margin: 0.75rem 0 0;
  font-size: 0.875rem;
}

.skill-card .skill-ask {
  font-style: italic;
  color: var(--color-text);
}

@media (max-width: 47.999rem) {
  .skill-card {
    grid-template-columns: 1fr;
  }

  .skill-card dl {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
}

.skill-map {
  margin: 1.5rem 0;
}

.skill-map-scroll {
  position: relative;
  max-width: 100%;
  overflow-x: auto;
}

.skill-map .long {
  display: none;
}

@media (max-width: 40rem) {
  .skill-map th,
  .skill-map td {
    padding: 0.5rem 0.375rem;
  }

  .mark {
    width: 1.5rem;
  }
}

.skill-map table {
  display: table;
  width: 100%;
  margin: 0;
  border-collapse: collapse;
}

.skill-map caption {
  padding-bottom: 0.5rem;
  font-weight: 600;
  text-align: left;
}

.skill-map th,
.skill-map td {
  padding: 0.5rem 0.75rem;
  border: 0;
  border-bottom: 1px solid var(--color-border);
  background: none;
  font-size: 0.875rem;
}

.skill-map thead th {
  font-size: 0.8125rem;
  white-space: nowrap;
}

.skill-map tbody th {
  font-weight: 400;
  text-align: left;
}

.skill-map td {
  text-align: center;
}

.mark {
  display: inline-block;
  width: 2.25rem;
  height: 0.75rem;
  border-radius: 999px;
  vertical-align: middle;
}

.mark--2 {
  background: var(--color-text);
}

.mark--1 {
  background: repeating-linear-gradient(135deg, var(--color-text-muted) 0 2px, transparent 2px 5px);
  box-shadow: inset 0 0 0 1px var(--color-text-muted);
}

.mark--0 {
  box-shadow: inset 0 0 0 1px var(--color-border);
}

.mark-text {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.skill-map figcaption {
  margin-top: 0.75rem;
  font-size: 0.8125rem;
  line-height: 1.8;
  color: var(--color-text-muted);
}

.skill-map figcaption .mark {
  width: 1.5rem;
  margin: 0 0.25rem 0 0.5rem;
}

.skill-map figcaption .mark:first-child {
  margin-left: 0;
}
</style>
