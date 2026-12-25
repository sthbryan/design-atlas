<script setup>
import { onBeforeUnmount, onMounted } from 'vue';
import { useRouter } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import AtlasIcons from './components/AtlasIcons.vue';
import AtlasMissing from './components/AtlasMissing.vue';
import { installViewTransitions } from './view-transitions.js';

const { Layout } = DefaultTheme;

const router = useRouter();
let teardownTransitions;
let searchTrigger = null;

function warmSearch() {
  const href = document.querySelector('meta[name="atlas-search-index"]')?.content;
  if (!href || document.querySelector('link[data-atlas-search]')) return;
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.as = 'script';
  link.href = href;
  link.dataset.atlasSearch = '';
  document.head.append(link);
}

onMounted(() => {
  teardownTransitions = installViewTransitions(router);
  searchTrigger = document.querySelector('.VPNavBarSearch');
  if (!searchTrigger) return;
  searchTrigger.addEventListener('pointerenter', warmSearch, { once: true });
  searchTrigger.addEventListener('focusin', warmSearch, { once: true });
  searchTrigger.addEventListener('pointerdown', warmSearch, { once: true });
});

onBeforeUnmount(() => {
  teardownTransitions?.();
  searchTrigger?.removeEventListener('pointerenter', warmSearch);
  searchTrigger?.removeEventListener('focusin', warmSearch);
  searchTrigger?.removeEventListener('pointerdown', warmSearch);
});
</script>

<template>
  <Layout>
    <template #layout-top>
      <AtlasIcons />
    </template>
    <template #not-found>
      <AtlasMissing />
    </template>
    <template #doc-after>
      <footer class="atlas-footer">
        <a href="/">Design Atlas</a>
        <a href="/readme">Guide</a>
        <a href="/skills/recommended">Recommended skills</a>
        <a href="/contributing">Contribute</a>
        <a href="/llms.txt" target="_self">llms.txt</a>
        <a href="https://github.com/sthbryan/design-atlas/blob/main/sites.json">sites.json</a>
      </footer>
    </template>
  </Layout>
</template>
