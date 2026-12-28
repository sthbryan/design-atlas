<script setup>
import { computed } from 'vue';
import { useData } from 'vitepress';
import { VERDICTS, agentText, dateText, licenceGroup, words } from '../legend.js';

const { frontmatter } = useData();
const host = computed(() => {
  try {
    return new URL(frontmatter.value.url).host.replace(/^www\./, '');
  } catch {
    return frontmatter.value.url;
  }
});
const licence = computed(() => licenceGroup(frontmatter.value.licence_class));
const STATUS_TEXT = { stale: 'This review may be out of date.', broken: 'It failed to load on two separate checks.' };
const plain = (text) => String(text ?? '').replace(/`([^`]*)`/g, '$1');
const cap = (text) => text.charAt(0).toUpperCase() + text.slice(1);
</script>

<template>
  <p v-if="frontmatter.status === 'removed'" class="atlas-visit">The atlas no longer links to {{ host }}.</p>
  <p v-else class="atlas-visit">
    <a :href="frontmatter.url" target="_blank" rel="noopener noreferrer">Open {{ host }}</a>
    <span v-if="STATUS_TEXT[frontmatter.status]">{{ STATUS_TEXT[frontmatter.status] }}</span>
  </p>
  <section class="atlas-facts" aria-label="Site facts">
    <dl>
      <div class="atlas-facts-wide">
        <dt>Can you reuse it?</dt>
        <dd>
          {{ licence.label }}: {{ licence.meaning }}.
          <span class="atlas-facts-text">{{ cap(words(frontmatter.licence_class)) }}. {{ cap(plain(frontmatter.licence)) }}</span>
        </dd>
      </div>
      <div>
        <dt>Verdict</dt>
        <dd>{{ VERDICTS[frontmatter.verdict] ?? words(frontmatter.verdict) }}</dd>
      </div>
      <div>
        <dt>Type</dt>
        <dd>{{ cap(words(frontmatter.type)) }}</dd>
      </div>
      <div>
        <dt>Price</dt>
        <dd>{{ cap(words(frontmatter.pricing)) }}</dd>
      </div>
      <div>
        <dt>Agent channels</dt>
        <dd>{{ cap(agentText(frontmatter.agent)) }}</dd>
      </div>
      <div>
        <dt>Reviewed</dt>
        <dd><time :datetime="frontmatter.reviewed">{{ dateText(frontmatter.reviewed) }}</time></dd>
      </div>
      <div v-if="frontmatter.note" class="atlas-facts-note">
        <dt>Note</dt>
        <dd>{{ plain(frontmatter.note) }}</dd>
      </div>
    </dl>
  </section>
</template>
