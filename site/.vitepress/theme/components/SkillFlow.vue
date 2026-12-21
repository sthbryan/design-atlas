<script setup>
import SkillIcon from './SkillIcon.vue';

// How the five Design Atlas skills hand work to each other on one design job.
const stages = [
  {
    no: '01',
    verb: 'Look',
    skills: [{ name: 'Research', slug: 'design-atlas-research', note: 'Real sites that solved the same problem.' }],
  },
  {
    no: '02',
    verb: 'Design and build',
    skills: [
      { name: 'Studio', slug: 'design-atlas-studio', note: 'Decides the design, shows options, builds the one you pick.' },
      { name: 'UI', slug: 'design-atlas-ui', note: 'Builds from your Atlas brief or follows your project’s DESIGN.md.', or: true },
    ],
  },
  {
    no: '03',
    verb: 'Write',
    skills: [{ name: 'Voice', slug: 'design-atlas-voice', note: 'The words on the page, in plain language, with every fact kept.' }],
  },
  {
    no: '04',
    verb: 'Check',
    skills: [
      { name: 'Slop', slug: 'design-atlas-slop', note: 'Scores how generic the page looks.' },
      { name: 'Voice', slug: 'design-atlas-voice', note: 'Scores how AI the copy sounds.' },
    ],
  },
];
</script>

<template>
  <figure class="skill-flow">
    <ol>
      <li v-for="stage in stages" :key="stage.no" class="skill-flow-stage">
        <p class="skill-flow-step"><span>{{ stage.no }}</span> {{ stage.verb }}</p>
        <ul>
          <li v-for="s in stage.skills" :key="s.name + stage.no" :class="{ 'skill-flow-or': s.or }">
            <a :href="`#${s.slug}`"><SkillIcon width="24" height="24" :slug="s.slug" />{{ s.name }}</a>
            <span>{{ s.note }}</span>
          </li>
        </ul>
      </li>
    </ol>
    <figcaption>Each skill works on its own. When the check finds something, the fix goes back to step 02 or 03, then you check again.</figcaption>
  </figure>
</template>

<style scoped>
.skill-flow {
  margin: 1.5rem 0 2rem;
}

.skill-flow > ol {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: none;
}

.skill-flow-stage {
  position: relative;
  margin: 0;
  padding: 0 1rem 0 0;
  border-top: 1px solid var(--color-text);
}

.skill-flow-stage + .skill-flow-stage {
  padding-left: 1rem;
  border-left: 1px solid var(--color-border);
}

.skill-flow-stage:not(:last-child)::after {
  content: '';
  position: absolute;
  top: -5px;
  right: -5px;
  width: 9px;
  height: 9px;
  border-top: 1px solid var(--color-text);
  border-right: 1px solid var(--color-text);
  transform: rotate(45deg);
  background: var(--vp-c-bg);
  z-index: 1;
}

.skill-flow-step {
  margin: 0.75rem 0 0.75rem;
  font: 500 0.75rem/1.4 var(--vp-font-family-mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.skill-flow-step span {
  color: var(--color-sepia, var(--color-text-muted));
}

.skill-flow ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.skill-flow ul li {
  margin: 0 0 0.875rem;
  font-size: 0.875rem;
  line-height: 1.45;
}

.skill-flow ul a {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  min-height: 2rem;
  align-items: center;
  font-size: 1.0625rem;
  font-weight: 600;
}

.skill-flow ul span {
  display: block;
  color: var(--color-text-muted);
}

.skill-flow-or::before {
  content: 'or, with a brief or DESIGN.md';
  display: block;
  margin-bottom: 0.125rem;
  font: 500 0.6875rem/1.4 var(--vp-font-family-mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.skill-flow figcaption {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

@media (max-width: 47.999rem) {
  .skill-flow > ol {
    grid-template-columns: 1fr;
  }

  .skill-flow-stage,
  .skill-flow-stage + .skill-flow-stage {
    padding: 0 0 0.25rem 1rem;
    border-top: 0;
    border-left: 1px solid var(--color-text);
  }

  .skill-flow-stage:not(:last-child)::after {
    top: auto;
    right: auto;
    bottom: -5px;
    left: -5px;
    transform: rotate(135deg);
  }
}
</style>
