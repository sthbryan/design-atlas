<script setup>
import { SKILLS } from '../skills.js';
import { data as release } from '../release.data.js';
import { PLATES, plateCredit, plateStyle } from '../plates.js';
import AtlasPlate from './AtlasPlate.vue';

const source = (slug) => `https://github.com/sthbryan/design-atlas/blob/v${release.version}/skills/${slug}/SKILL.md`;
</script>

<template>
  <section v-for="skill in SKILLS" :id="skill.slug" :key="skill.slug" class="skill-band" :style="plateStyle(skill.plate)">
    <div class="skill-band-text">
      <h2>{{ skill.name }}</h2>
      <p class="skill-band-ask">“{{ skill.ask }}”</p>
      <p class="skill-band-does">{{ skill.does }}</p>
      <dl>
        <div><dt>Use it when</dt><dd>{{ skill.when }}</dd></div>
        <div><dt>You get</dt><dd>{{ skill.gives }}</dd></div>
      </dl>
      <p><a :href="source(skill.slug)">Read the skill</a></p>
      <a class="atlas-credit" :href="PLATES[skill.plate].href">{{ plateCredit(skill.plate) }}</a>
    </div>
    <div class="skill-band-art"><AtlasPlate :name="skill.plate" /></div>
  </section>
</template>
