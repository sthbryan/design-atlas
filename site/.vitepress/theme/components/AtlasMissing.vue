<script setup>
import { withBase } from 'vitepress';
</script>

<template>
  <main class="atlas-missing vp-doc">
    <h1>Page not found</h1>
    <p>The address may be mistyped, or the review was removed or renamed. Look for the site by name on the shelves, or start from a topic.</p>
    <p><a :href="withBase('/sites/')">All sites</a> <a :href="withBase('/topics/')">Topics</a> <a :href="withBase('/')">Home</a></p>
  </main>
</template>

<style scoped>
.atlas-missing {
  padding: var(--space-4xl) var(--gutter);
}

.atlas-missing p {
  max-width: var(--measure);
  margin: var(--space-xl) 0 0;
}

.atlas-missing a {
  display: inline-block;
  margin-right: var(--space-lg);
}
</style>
