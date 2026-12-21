<script setup>
import { withBase } from 'vitepress';
import { data as groups } from '../recommended.data.js';
</script>

<template>
  <ul class="atlas-rows">
    <li v-for="group in groups" :key="group.title">
      <span class="atlas-row-name">{{ group.title }}</span>
      <span class="atlas-row-text"><template v-for="(skill, i) in group.skills" :key="skill.slug"><template v-if="i">, </template><a :href="withBase(`/sites/${skill.slug}`)">{{ skill.name }}</a></template></span>
    </li>
  </ul>
</template>
