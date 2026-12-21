<script setup>
import { useData, withBase } from 'vitepress';

const { page } = useData();
const links = [
  ['Ours', '/skills', 'skills.md'],
  ['By other people', '/skills/recommended', 'skills/recommended.md'],
];
</script>

<template>
  <nav class="skill-tabs" aria-label="Skills">
    <a v-for="[text, href, path] in links" :key="href" :href="withBase(href)" :aria-current="page.relativePath === path ? 'page' : undefined">{{ text }}</a>
  </nav>
</template>
