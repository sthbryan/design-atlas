<script setup>
defineProps({ slug: { type: String, required: true } });
</script>

<template>
  <svg width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="currentColor"
    stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false">
    <g v-if="slug === 'design-atlas-research'">
      <path d="m2 16 8-7 6-2 7 3 7 6-8 7-6 2-7-3Z M2 16h7l5-8 M30 16h-7l-5 8" />
      <path d="m16 10 6 6-6 6-6-6Z" />
      <path d="m16 13 3 3-3 3-3-3Z" fill="currentColor" stroke="none" />
    </g>
    <g v-else-if="slug === 'design-atlas-studio'">
      <path d="m3 18 8-4v-5l8-4 10 5v11l-16 8-10-5Z M3 18l10 5 8-4v-5l8-4 M11 9l10 5 M11 14l10 5 M13 23v6" />
    </g>
    <g v-else-if="slug === 'design-atlas-ui'">
      <path d="m3 9 7-4 19 3-7 4Z M3 9l19 3v17L3 26Z M22 12l7-4v17l-7 4" />
      <path d="m7 14 11 2v8l-11-2Z M11 15v8" />
    </g>
    <g v-else-if="slug === 'design-atlas-slop'">
      <path d="m3 10 6-3 6 3-6 3Z M3 10v6l6 3 6-3v-6 M9 13v6
               M10 21l6-3 6 3-6 3Z M10 21v6l6 3 6-3v-6 M16 24v6" />
      <path d="m20 4 5-2 5 5-5 2Z M20 4l-1 6 5 5 6-2V7 M25 9l-1 6" />
    </g>
    <g v-else-if="slug === 'design-atlas-voice'">
      <path d="m3 14 6-4 5 1 11-7 4 17-14-3-5 2-6-2Z M9 10l1 10 M14 11l1 7 M25 4l-5 9 9 8 M7 19l4 9 4-2-3-7" />
    </g>
  </svg>
</template>
