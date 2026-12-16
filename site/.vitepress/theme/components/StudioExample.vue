<script setup>
// A shortened Design Atlas Studio session, drawn as a chat so people can tell it is an example.
const versionA = [
  { time: '14:00', job: 'Brake', state: 'waiting for cable', action: 'At risk', risk: true },
  { time: '14:30', job: 'Wheel', state: 'ready', action: 'Start' },
  { time: '16:00', job: 'Chain', state: 'in progress', action: 'Resume' },
];
const versionB = [
  { time: '16:00', job: 'Chain', state: 'in progress', action: 'Resume' },
  { time: '14:00', job: 'Brake', state: 'waiting', action: 'Blocked' },
];
const checks = [
  'On a phone, a tablet and a desktop',
  'In light and dark mode',
  'With only a keyboard',
  'When the stock check fails: the job stays where it was and a Retry button appears',
];
</script>

<template>
  <figure class="studio-example">
    <figcaption>
      <span class="studio-example-tag">Example</span>
      A bike repair shop keeps missing the pickup times it promised customers.
    </figcaption>

    <ol class="chat">
      <li class="msg msg--you">
        <p class="who">You</p>
        <p>Mechanics and the front desk share one tablet, and we keep missing pickup times. Redesign the repair queue. Show me two versions first.</p>
      </li>

      <li class="msg msg--studio">
        <p class="who">Studio</p>
        <p>Two people read this screen for different reasons. The mechanic wants the next job. The front desk wants to know which customer is about to be let down. Each version puts one of them first.</p>

        <div class="versions">
          <section class="screen" aria-label="Version A, sorted by pickup time">
            <h4>A · By pickup time <span>front desk first</span></h4>
            <p v-for="r in versionA" :key="r.time" :class="['row', { 'row--risk': r.risk }]">
              <span class="time">{{ r.time }}</span>
              <span>{{ r.job }} · {{ r.state }}</span>
              <span class="pill">{{ r.action }}</span>
            </p>
          </section>
          <section class="screen" aria-label="Version B, sorted by what is ready">
            <h4>B · By what's ready <span>mechanic first</span></h4>
            <div class="next">
              <span class="next-label">Next job</span>
              <strong>Wheel · due 14:30</strong>
              <span class="fake-button">Start job</span>
            </div>
            <p v-for="r in versionB" :key="r.time" class="row">
              <span class="time">{{ r.time }}</span>
              <span>{{ r.job }} · {{ r.state }}</span>
              <span class="pill">{{ r.action }}</span>
            </p>
          </section>
        </div>

        <p><strong>A</strong> makes the 14:00 brake job impossible to miss. <strong>B</strong> gets mechanics working sooner, but that brake job sinks to the bottom.</p>
        <p>You said the problem is missed pickups, so I'd go with <strong>A</strong>. Which one do you want?</p>
      </li>

      <li class="msg msg--you msg--short">
        <p class="who">You</p>
        <p>A.</p>
      </li>

      <li class="msg msg--studio">
        <p class="who">Studio</p>
        <p>Built version A with your app's own components. Before calling it done, I tried it:</p>
        <ul class="checks">
          <li v-for="c in checks" :key="c">{{ c }}</li>
        </ul>
      </li>
    </ol>
  </figure>
</template>

<style scoped>
.studio-example {
  margin: 1.5rem 0 2rem;
}

.studio-example figcaption {
  margin-bottom: 1.25rem;
  color: var(--color-text-muted);
}

.studio-example-tag {
  display: inline-block;
  margin-right: 0.5rem;
  padding: 0.125rem 0.5rem;
  border: 1px solid var(--color-border-control);
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text);
}

.chat {
  display: grid;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.chat > li + li {
  margin-top: 0;
}

.msg {
  max-width: 85%;
  padding: 0.875rem 1rem;
  border-radius: 1rem;
  font-size: 0.9375rem;
  line-height: 1.55;
}

.msg p {
  margin: 0.5rem 0 0;
}

.msg .who {
  margin: 0;
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.msg--you {
  justify-self: end;
  border-bottom-right-radius: 0.25rem;
  background: var(--color-accent-soft);
}

.msg--short {
  max-width: none;
}

.msg--studio {
  justify-self: start;
  max-width: 100%;
  border: 1px solid var(--color-border);
  border-bottom-left-radius: 0.25rem;
  background: var(--color-surface);
}

.versions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: 0.75rem;
  margin: 0.875rem 0;
}

.screen {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  background: var(--color-bg);
  font-size: 0.8125rem;
}

.screen h4 {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  margin: 0;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.8125rem;
}

.screen h4 span {
  font-weight: 400;
  color: var(--color-text-muted);
}

.msg .row {
  display: grid;
  grid-template-columns: 3rem 1fr auto;
  gap: 0.5rem;
  align-items: center;
  margin: 0;
  padding: 0.45rem 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.msg .row:last-child {
  border-bottom: 0;
}

.time {
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
}

.pill {
  padding: 0.0625rem 0.45rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  font-size: 0.6875rem;
  color: var(--color-text-muted);
}

.row--risk {
  background: var(--color-warning-soft);
}

.row--risk .time,
.row--risk .pill {
  font-weight: 600;
  color: var(--color-warning);
}

.row--risk .pill {
  border-color: var(--color-warning);
}

.next {
  display: grid;
  justify-items: start;
  gap: 0.125rem;
  padding: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.next-label {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.next strong {
  font-size: 0.9375rem;
}

.fake-button {
  margin-top: 0.375rem;
  padding: 0.25rem 0.625rem;
  border-radius: 0.375rem;
  background: var(--color-text);
  color: var(--color-bg);
  font-size: 0.75rem;
  font-weight: 600;
}

.checks {
  margin: 0.5rem 0 0;
  padding: 0;
  list-style: none;
}

.checks li {
  margin: 0.25rem 0 0;
  padding-left: 1.375rem;
  position: relative;
}

.checks li::before {
  content: '✓';
  position: absolute;
  left: 0;
  font-weight: 700;
  color: var(--color-success);
}

@media (max-width: 40rem) {
  .msg {
    max-width: 92%;
  }
}
</style>
