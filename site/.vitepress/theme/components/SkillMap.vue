<script setup>
// Which skill covers each step of a design job. 2 leads the step, 1 helps, 0 not covered.
const skills = [
  { id: 'studio', name: 'Studio' },
  { id: 'atlas', name: 'Research' },
  { id: 'ui', name: 'UI' },
  { id: 'slop', name: 'Slop' },
  { id: 'voice', name: 'Voice' },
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

const label = ['Not covered', 'Helps', 'Leads'];
</script>

<template>
  <figure class="skill-map">
    <div class="skill-map-scroll">
      <table>
        <caption>Which skill does what, step by step</caption>
        <thead>
          <tr>
            <th scope="col">Step</th>
            <th v-for="s in skills" :key="s.id" scope="col">{{ s.name }}</th>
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
.skill-map {
  margin: 1.5rem 0;
}

.skill-map-scroll {
  position: relative;
  max-width: 100%;
  overflow-x: auto;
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
  font-size: 0.875rem;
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
  font-size: 0.875rem;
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
