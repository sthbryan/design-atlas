<script setup>
// One design job from start to finish: who leads each step and who helps.
import { SKILLS } from '../skills.js';
import { plateStyle } from '../plates.js';

const bySlug = Object.fromEntries(SKILLS.map((skill) => [skill.plate, skill]));
const steps = [
  ['Find examples', ['research'], ['studio']],
  ['Work out who the screen is for', ['studio'], ['ui', 'voice']],
  ['Sketch versions and wait for your pick', ['studio'], ['ui']],
  ['Choose readable colours', ['studio'], ['ui']],
  ['Write or check DESIGN.md', ['ui'], ['studio']],
  ['Write the words on the page', ['voice'], ['studio']],
  ['Build with your project’s styles', ['studio', 'ui'], []],
  ['Test on phone, desktop and keyboard', ['studio', 'ui'], []],
  ['Review a finished screen', ['studio', 'ui'], ['slop', 'voice']],
  ['Score how generic it looks', ['slop'], ['studio']],
  ['Score how AI the copy sounds', ['voice'], ['slop']],
];
</script>

<template>
  <table class="skill-steps">
    <caption class="atlas-sr">Which skill leads each step of a design job, and which ones help</caption>
    <thead>
      <tr><th scope="col">Step</th><th scope="col">Who leads</th><th scope="col">Who helps</th></tr>
    </thead>
    <tbody>
      <tr v-for="[step, leads, helps] in steps" :key="step">
        <th scope="row">{{ step }}</th>
        <td class="skill-steps-lead"><a v-for="id in leads" :key="id" :href="`#${bySlug[id].slug}`" :style="plateStyle(id)">{{ bySlug[id].name }}</a></td>
        <td class="skill-steps-help">{{ helps.map((id) => bySlug[id].name).join(', ') }}</td>
      </tr>
    </tbody>
  </table>
</template>
