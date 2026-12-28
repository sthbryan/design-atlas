<script setup>
import { computed } from 'vue';
import { printHtml } from '../plates.js';

const props = defineProps({ name: { type: String, required: true }, wide: Boolean, eager: Boolean, sizes: { type: String, default: undefined } });
const html = computed(() => printHtml(props.name, props));
</script>

<template><div class="print-box" v-html="html" /></template>
