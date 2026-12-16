<script setup>
// Which Design Atlas skill covers each step of a design job. 2 leads the step, 1 helps, 0 not covered.
const skills = [
  {
    id: 'studio',
    name: 'Design Atlas Studio',
    short: 'Studio',
    role: 'Designs the whole job',
    when: 'You have a brief, a screen or a flow to design, redesign, polish or review.',
    gives: 'Two mockups with the trade-offs, the build you choose, and rendered checks in both themes.',
    ask: 'Redesign our checkout. Show me two options first.',
  },
  {
    id: 'atlas',
    name: 'design-atlas',
    short: 'atlas',
    role: 'Finds the references',
    when: 'You need examples, a library, an icon set or a font, or want to know what a licence allows.',
    gives: 'A short brief: the atlas page, the live example, what to borrow, its licence and review date.',
    ask: 'Find three pricing pages that handle annual plans well.',
  },
  {
    id: 'ui',
    name: 'design-atlas-ui',
    short: 'ui',
    role: 'Keeps an Atlas DESIGN.md honest',
    when: 'Your project records its system in the strict Atlas DESIGN.md format.',
    gives: 'A validated DESIGN.md, UI built from its tokens only, and a ranked review.',
    ask: 'Add a dark theme and validate DESIGN.md.',
  },
];

const steps = [
  ['Find references and check licences', { atlas: 2, studio: 1, ui: 0 }],
  ['Frame the job and the decision', { atlas: 0, studio: 2, ui: 1 }],
  ['Mock up options, wait for a choice', { atlas: 0, studio: 2, ui: 1 }],
  ['Palette and contrast', { atlas: 0, studio: 2, ui: 1 }],
  ['Write or validate DESIGN.md', { atlas: 0, studio: 1, ui: 2 }],
  ['Build with the project’s tokens', { atlas: 0, studio: 2, ui: 2 }],
  ['Test widths, themes and keyboard', { atlas: 0, studio: 2, ui: 2 }],
  ['Review: Blocking, Important, Polish', { atlas: 0, studio: 2, ui: 2 }],
];

const label = ['Not covered', 'Helps', 'Leads'];
</script>

<template>
  <div class="skill-cards">
    <article v-for="s in skills" :key="s.id" :class="['skill-card', `skill-card--${s.id}`]">
      <p class="skill-role">{{ s.role }}</p>
      <h3>{{ s.name }}</h3>
      <dl>
        <dt>Use it when</dt>
        <dd>{{ s.when }}</dd>
        <dt>You get</dt>
        <dd>{{ s.gives }}</dd>
        <dt>Try</dt>
        <dd class="skill-ask">“{{ s.ask }}”</dd>
      </dl>
    </article>
  </div>

  <figure class="skill-map">
    <div class="skill-map-scroll">
      <table>
        <caption>Which skill covers each step of a design job</caption>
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
      <span class="mark mark--0" aria-hidden="true" /> Not covered.
      Research first with design-atlas, then design with Studio. Reach for design-atlas-ui only when the project keeps an Atlas DESIGN.md.
    </figcaption>
  </figure>
</template>

<style scoped>
.skill-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 0.75rem;
  margin: 1.5rem 0;
}

.skill-card {
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  background: var(--color-surface);
}

.skill-card--studio {
  grid-column: 1 / -1;
  border-color: var(--color-text);
}

.skill-role {
  margin: 0;
  font: 500 0.75rem/1.4 var(--vp-font-family-mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.skill-card h3 {
  margin: 0.25rem 0 0.75rem;
  padding: 0;
  border: 0;
  font-size: 1.125rem;
}

.skill-card dl {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
}

.skill-card dt {
  margin-top: 0.75rem;
  font-weight: 600;
}

.skill-card dd {
  margin: 0.125rem 0 0;
  color: var(--color-text-muted);
}

.skill-card .skill-ask {
  font-style: italic;
  color: var(--color-text);
}

.skill-map {
  margin: 1.5rem 0;
}

.skill-map-scroll {
  max-width: 100%;
  overflow-x: auto;
}

.skill-map .short {
  display: none;
}

@media (max-width: 40rem) {
  .skill-map .long {
    display: none;
  }

  .skill-map .short {
    display: inline;
  }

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
