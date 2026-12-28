<script setup>
import { ref } from 'vue';

const props = defineProps({ href: { type: String, required: true }, name: { type: String, required: true } });
const said = ref('');

async function copy() {
  try {
    // Safari only allows a copy that starts inside the click, so it gets the promise.
    const text = fetch(props.href).then((response) => (response.ok ? response.blob() : Promise.reject(response.status)));
    await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text.then((blob) => new Blob([blob], { type: 'text/plain' })) })]);
    said.value = 'Copied';
  } catch {
    said.value = 'Couldn’t copy it. Use Open the file';
  }
  setTimeout(() => (said.value = ''), 2400);
}
</script>

<template>
  <span class="copy-file"><button class="btn" type="button" @click="copy">{{ said || `Copy ${name}` }}</button> <a :href="href" target="_self">Open the file</a></span>
</template>
