<script setup>
import { onBeforeUnmount, onMounted } from 'vue';
import { useData, useRouter } from 'vitepress';
import moon from '@phosphor-icons/core/assets/regular/moon.svg?raw';
import sun from '@phosphor-icons/core/assets/regular/sun.svg?raw';
import { installPrefetch } from './prefetch.js';
import { installViewTransitions } from './view-transitions.js';

const { frontmatter, isDark, page } = useData();
const router = useRouter();
const NAV = [
  ['Topics', '/topics/', /^topics\//],
  ['Sites', '/sites/', /^sites\//],
  ['Skills', '/skills', /^skills\.md$/],
  ['Recommended', '/skills/recommended', /^skills\/recommended/],
  ['DESIGN.md', '/design', /^design\.md$/],
];
const FOOTER = [
  ['Browse', [['Topics', '/topics/'], ['Sites', '/sites/'], ['Skills', '/skills'], ['Recommended', '/skills/recommended']]],
  ['Files', [['DESIGN.md', '/design'], ['ATLAS.md', '/atlas'], ['llms.txt', '/llms.txt'], ['sites.json', '/sites.json']]],
  ['Project', [['By sthbryan', 'https://justcallmebryan.com/'], ['GitHub', 'https://github.com/sthbryan/design-atlas'], ['Guide', '/readme'], ['Contribute', '/contributing']]],
];
// Plain files live outside the router.
const target = (href) => (/\.(txt|json)$/.test(href) ? '_self' : undefined);
const teardown = [];

onMounted(() => teardown.push(installViewTransitions(router), installPrefetch()));
onBeforeUnmount(() => teardown.forEach((stop) => stop?.()));
</script>

<template>
  <div :class="['atlas', frontmatter.pageClass]">
    <a class="skip" href="#content">Skip to content</a>
    <header class="hd">
      <a class="brand" href="/"><svg width="31" height="29" viewBox="0 0 32 30" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" aria-hidden="true"><path d="M16 25Q10 21 2 23V6Q10 4 16 9Q22 4 30 6V23Q22 21 16 25ZM16 9V25" /><path d="M16 23Q12 18 6 18V2Q12 3 16 9M16 23Q20 18 26 18V2Q20 3 16 9" /></svg>Design Atlas</a>
      <nav aria-label="Main">
        <a v-for="[text, href, match] in NAV" :key="href" :href="href" :aria-current="match.test(page.relativePath) ? 'page' : undefined">{{ text }}</a>
      </nav>
      <button class="theme" type="button" aria-label="Dark theme" :aria-pressed="isDark" @click="isDark = !isDark">
        <span class="on-light" v-html="moon" /><span class="on-dark" v-html="sun" />
      </button>
    </header>
    <main id="content" tabindex="-1">
      <section v-if="page.isNotFound" class="sec sec-top">
        <h1>Page not found</h1>
        <p class="lead">The address may be mistyped, or the review was removed or renamed. Look for it by name in <a href="/sites/">Sites</a>, or start from a <a href="/topics/">topic</a>.</p>
      </section>
      <Content v-else />
    </main>
    <footer class="ft">
      <div class="cols">
        <p class="say">Take what works.<br>Leave the rest on the shelf.</p>
        <nav v-for="[label, links] in FOOTER" :key="label" :aria-label="label">
          <a v-for="[text, href] in links" :key="href" :href="href" :target="target(href)">{{ text }}</a>
        </nav>
        <p class="credit">Below: <a href="https://clevelandart.org/art/1950.199">Windsor Castle</a>, Wenceslaus Hollar, 1644, Cleveland Museum of Art, CC0. Home: <a href="https://www.metmuseum.org/art/collection/search/437244">Ancient Rome</a>, Giovanni Paolo Panini, 1757, and the artist from <a href="https://www.metmuseum.org/art/collection/search/937065">Apollo Belvedere</a>, Hendrick Goltzius, 1590–94, The Met, CC0. Each topic page credits its own print.</p>
      </div>
      <div class="scene">
        <picture v-for="name in ['windsor', 'windsor-night']" :key="name" :class="name === 'windsor' ? 'on-light' : 'on-dark'">
          <source type="image/avif" :srcset="`/art/${name}-1280.avif 1280w, /art/${name}-2560.avif 2560w`" sizes="(max-width: 760px) 250vw, (max-width: 1000px) 150vw, 100vw">
          <img :src="`/art/${name}-1280.webp`" width="2560" height="1379" alt="" loading="lazy" decoding="async">
        </picture>
      </div>
    </footer>
  </div>
</template>
