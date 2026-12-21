<script setup>
import { withBase } from 'vitepress';

const skills = [
  { name: 'Studio', role: 'Sketches options, builds the chosen one and tests it on phone and desktop.' },
  { name: 'Research', role: 'Looks up real sites and DESIGN.md styles in this atlas.' },
  { name: 'UI', role: 'Builds and checks screens against the project’s DESIGN.md.' },
  { name: 'Slop', role: 'Scores how generic a page looks, from 0 to 100.' },
  { name: 'Voice', role: 'Writes and checks the words on the page so they sound like a person.' },
];
</script>

<template>
  <ol class="atlas-index atlas-index--prose" aria-label="Agent skills">
    <li v-for="(skill, i) in skills" :key="skill.name">
      <a class="atlas-index-row" :href="withBase('/skills')">
        <span class="atlas-index-no">No. {{ String(i + 1).padStart(2, '0') }}</span>
        <span class="atlas-index-title">{{ skill.name }}</span>
        <span class="atlas-index-note">{{ skill.role }}</span>
      </a>
    </li>
  </ol>
</template>
