<script setup>
import { ref } from 'vue';
import { SKILLS } from '../skills.js';

const [studio, research, ui, slop, voice] = SKILLS;
const at = ref(58);
const TOOK = [
  ['klim', 'Klim Type Foundry', 'Give each thing its own big space, and put its name in the corner.'],
  ['publicdomainreview', 'The Public Domain Review', 'Let old plates do the work of photographs.'],
  ['experimental-jetset', 'Experimental Jetset', 'The whole navigation can be one line of text.'],
];
const IDEAS = [['a', 'The one we built'], ['b', 'One bulb a day'], ['c', 'Choose by week']];
const shot = (name, sizes = '(max-width: 760px) 100vw, 440px') => ({ src: `/shots/${name}-s.webp`, srcset: `/shots/${name}-s.webp 720w, /shots/${name}.webp 1440w`, sizes, width: 1440, height: 900, decoding: 'async' });
const WIDE = '(max-width: 1400px) 96vw, 1360px';
</script>

<template>
  <section class="sec sec-top skills-top">
    <h1>Five skills for your coding agent</h1>
    <slot />
  </section>

  <div class="w">
    <div class="ba" :style="{ '--at': `${at}%` }">
      <img v-bind="shot('a', WIDE)" fetchpriority="high" alt="With the skills: six named tulips growing out of a dark bed on a pink page">
      <div class="ba-before"><img v-bind="shot('before', WIDE)" alt="Without them: a purple gradient, a vague headline and three identical cards"></div>
      <s aria-hidden="true"><svg width="22" height="13" viewBox="0 0 24 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 1 1 7l6 6M17 1l6 6-6 6" /></svg></s>
      <input v-model="at" type="range" min="0" max="100" aria-label="Compare the finished page with the usual one">
    </div>
    <p class="cap"><span>Made with these skills. <a href="/example/a.html" target="_self">Open the page</a></span><span>What you usually get</span></p>
    <p class="lead example">The shop is made up. The tulips are drawings from around 1645, Cleveland Museum of Art, CC0. Every score below comes from running the skill.</p>
  </div>

  <section :id="research.slug" class="sk">
    <div><h2>{{ research.name }}</h2><p>{{ research.does }}</p><q>{{ research.ask }}</q></div>
    <div class="took"><a v-for="[slug, name, text] in TOOK" :key="slug" :href="`/sites/${slug}`"><h3>{{ name }}</h3><p>{{ text }}</p></a></div>
  </section>

  <section :id="studio.slug" class="sk wide">
    <div><h2>{{ studio.name }}</h2><p>{{ studio.does }}</p><q>{{ studio.ask }}</q></div>
    <div class="trio"><a v-for="[file, text] in IDEAS" :key="file" :href="`/example/${file}.html`" target="_self"><img class="shot" v-bind="shot(file)" loading="lazy" alt="">{{ text }}</a></div>
  </section>

  <section :id="ui.slug" class="sk">
    <div><h2>{{ ui.name }}</h2><p>{{ ui.does }}</p><q>{{ ui.ask }}</q></div>
    <div class="sw">
      <div style="background:#f2b9c4;color:#17372c"><span class="aa">Aa</span><p>Gloock on petal pink<br>7.7 to 1, passes AA</p></div>
      <div style="background:#17372c;color:#f8dfe3"><span class="aa">Aa</span><p>Pale pink on leaf green<br>10.3 to 1, passes AA</p></div>
      <div style="background:#fff;color:#17372c"><b>€4.20</b><p>Plain sans for prices<br>13 to 1, passes AA</p></div>
    </div>
  </section>

  <section :id="voice.slug" class="sk">
    <div><h2>{{ voice.name }}</h2><p>{{ voice.does }}</p><q>{{ voice.ask }}</q></div>
    <div class="vo"><s>Elevate your garden with stunning tulips. Discover our curated collection of premium bulbs, crafted to bring joy and color to every outdoor space.</s><p>Plant by the first frost. Six tulips, from €3.60 a bulb.</p></div>
  </section>

  <section :id="slop.slug" class="sk">
    <div><h2>{{ slop.name }}</h2><p>{{ slop.does }}</p><q>{{ slop.ask }}</q></div>
    <div class="sc">
      <div><b>61</b><img class="shot" v-bind="shot('before')" loading="lazy" alt=""><p>A stock font, a violet gradient and three identical cards. Any shop could use it.</p></div>
      <div><b>17</b><img class="shot" v-bind="shot('a')" loading="lazy" alt=""><p>What’s left: links that go nowhere, because the shop is a sample, and no image for sharing.</p></div>
    </div>
  </section>

  <section class="sec">
    <h2>Two files your agent keeps</h2>
    <p class="lead">The skills write what they learn into your project, so the next session starts where this one ended.</p>
    <div class="files">
      <a href="/design"><h3>DESIGN.md</h3><p>What the design is: colours, type, spacing and rules.</p><pre>colors:
  paper-ochre: "#DBA63D"
  ink-ochre: "#2A1A06"
rounded: { md: 6px }</pre><span>See ours</span></a>
      <a href="/atlas"><h3>ATLAS.md</h3><p>How it got there: what you liked, what you turned down and why.</p><pre>## Avoid
- Coloured rail on the side.
  "it looks horrible"
- Several effects on one page.</pre><span>See ours</span></a>
    </div>
  </section>
</template>
