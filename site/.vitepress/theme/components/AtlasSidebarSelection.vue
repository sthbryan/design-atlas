<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';

const marker = ref(null);
let mutations;
let resize;

onMounted(() => {
  const bar = marker.value;
  const nav = bar.closest('nav');
  const sidebar = nav.closest('.VPSidebar');
  let previous;

  function align() {
    const row = nav.querySelector('.level-1.is-active > .item');
    if (!row?.offsetHeight) {
      bar.hidden = true;
      previous = null;
      return;
    }

    // Measure inside the scrolling nav so scrolling never moves the target.
    const rect = row.getBoundingClientRect();
    const origin = nav.getBoundingClientRect();
    bar.style.width = rect.width + 'px';
    bar.style.height = rect.height + 'px';
    bar.style.transform = `translate(${rect.left - origin.left}px, ${rect.top - origin.top}px)`;

    bar.hidden = false;
    if (previous === row) return;
    const top = sidebar.getBoundingClientRect().top + parseFloat(getComputedStyle(sidebar).paddingTop);
    const bottom = sidebar.getBoundingClientRect().bottom;
    const delta = Math.min(0, rect.top - top) || Math.max(0, rect.bottom - bottom);
    if (delta) {
      const smooth = previous && matchMedia('(prefers-reduced-motion: no-preference)').matches;
      sidebar.scrollBy({ top: delta, behavior: smooth ? 'smooth' : 'instant' });
    }
    previous = row;
  }

  mutations = new MutationObserver(align);
  mutations.observe(nav, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  resize = new ResizeObserver(align);
  resize.observe(nav);
  align();
});

onBeforeUnmount(() => {
  mutations?.disconnect();
  resize?.disconnect();
});
</script>

<template>
  <div ref="marker" class="atlas-selection" aria-hidden="true" hidden />
</template>
