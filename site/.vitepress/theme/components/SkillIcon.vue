<script setup>
defineProps({ slug: { type: String, required: true } });
</script>

<template>
  <svg width="40" height="40" viewBox="0 0 50 50" fill="none" stroke="currentColor"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <g v-if="slug === 'design-atlas'">
      <circle cx="21" cy="21" r="15" />
      <ellipse cx="21" cy="21" rx="8" ry="15" transform="rotate(35 21 21)" />
      <path d="m32 32 12 12 2-2-12-12" />
    </g>
    <g v-else-if="slug === 'design-atlas-studio'">
      <ellipse cx="24" cy="34" rx="19" ry="8" />
      <path d="m10 34 12-24q3-6 6 0l11 24m-15-20-6 18m8-18 7 18M17 21q7 4 16 0" />
      <circle cx="25" cy="10" r="2" />
    </g>
    <g v-else-if="slug === 'design-atlas-ui'">
      <path d="M10 5h21l9 9v30H10ZM31 5v10h9M15 21h20v16H15ZM15 26h20m-13 0v11" />
    </g>
    <g v-else-if="slug === 'design-atlas-slop'">
      <path d="M5 36a20 20 0 0 1 40 0ZM10 32a16 16 0 0 1 30 0M25 16v5m-14 1 4 4m24-4-4 4m-9 5 7-8" />
      <circle cx="25" cy="32" r="2" />
    </g>
    <g v-else-if="slug === 'design-atlas-voice'">
      <path d="M12 35C7 32 4 28 4 22 4 12 14 6 25 6s21 6 21 16-10 17-21 17l-5-1-11 6Z" />
      <path d="M13 20q12-7 24 0m-24 6q8-4 16-1" />
    </g>
  </svg>
</template>
