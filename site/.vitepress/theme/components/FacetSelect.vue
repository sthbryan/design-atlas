<script setup>
// A single-choice filter: a trigger that shows the facet and its value, and a listbox with counts.
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  options: { type: Array, required: true },
  modelValue: { type: String, default: '' },
});
const emit = defineEmits(['update:modelValue']);

const open = ref(false);
const active = ref(0);
const alignEnd = ref(false);
const root = ref(null);
const trigger = ref(null);
const list = ref(null);

const items = computed(() => [{ value: '', name: 'Any', count: null }, ...props.options]);
const current = computed(() => items.value.find((o) => o.value === props.modelValue));
const shown = computed(() => (props.modelValue ? current.value?.name ?? props.modelValue : 'Any'));

function show() {
  active.value = Math.max(0, items.value.findIndex((o) => o.value === props.modelValue));
  alignEnd.value = false;
  open.value = true;
  nextTick(() => {
    alignEnd.value = list.value?.getBoundingClientRect().right > document.documentElement.clientWidth;
    list.value?.focus();
    list.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  });
}

function hide(refocus = true) {
  open.value = false;
  if (refocus) trigger.value?.focus();
}

function pick(value) {
  emit('update:modelValue', value);
  hide();
}

function onTriggerKey(event) {
  if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
    event.preventDefault();
    show();
  }
}

let typed = '';
let typedAt = 0;
function typeAhead(event) {
  typed = event.timeStamp - typedAt > 500 ? event.key : typed + event.key;
  typedAt = event.timeStamp;
  // The same letter again moves to the next match; more letters narrow the current one.
  const text = [...typed].every((char) => char === typed[0]) ? typed[0] : typed;
  const from = active.value + (text.length === 1 ? 1 : 0);
  const order = items.value.map((_, i) => (from + i) % items.value.length);
  const found = order.find((i) => items.value[i].name.toLowerCase().startsWith(text.toLowerCase()));
  if (found !== undefined) moveTo(found);
}

function moveTo(index) {
  active.value = index;
  nextTick(() => list.value?.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' }));
}

function onListKey(event) {
  const last = items.value.length - 1;
  const moves = { ArrowDown: active.value + 1, ArrowUp: active.value - 1, Home: 0, End: last, PageDown: active.value + 5, PageUp: active.value - 5 };
  if (event.key in moves) {
    event.preventDefault();
    moveTo(Math.min(last, Math.max(0, moves[event.key])));
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    pick(items.value[active.value].value);
  } else if (event.key === 'Escape') {
    event.preventDefault();
    hide();
  } else if (event.key === 'Tab') {
    hide(false);
  } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    typeAhead(event);
  }
}

function onOutside(event) {
  if (open.value && !root.value?.contains(event.target)) hide(false);
}

onMounted(() => document.addEventListener('pointerdown', onOutside));
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutside));
</script>

<template>
  <div ref="root" :class="['facet', { 'is-set': modelValue, 'is-open': open }]">
    <button
      :id="`${id}-trigger`"
      ref="trigger"
      type="button"
      class="facet-trigger"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-controls="`${id}-list`"
      @click="open ? hide() : show()"
      @keydown="onTriggerKey"
    >
      <span class="facet-label">{{ label }}</span>
      <span class="facet-value">{{ shown }}</span>
      <svg class="facet-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </button>
    <button v-if="modelValue" type="button" class="facet-clear" :aria-label="`Clear ${label}`" @click="emit('update:modelValue', '')">
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5l7 7m0-7l-7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" /></svg>
    </button>
    <ul
      v-show="open"
      :id="`${id}-list`"
      ref="list"
      :class="['facet-list', { 'is-end': alignEnd }]"
      role="listbox"
      tabindex="-1"
      :aria-labelledby="`${id}-trigger`"
      :aria-activedescendant="`${id}-opt-${active}`"
      @keydown="onListKey"
    >
      <li
        v-for="(o, i) in items"
        :id="`${id}-opt-${i}`"
        :key="o.value || 'any'"
        role="option"
        :aria-selected="o.value === modelValue"
        :class="{ 'is-active': i === active }"
        @pointerenter="active = i"
        @click="pick(o.value)"
      >
        <span>{{ o.name }}</span>
        <span v-if="o.count !== null" class="facet-count">{{ o.count }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.facet {
  position: relative;
  display: inline-flex;
  align-items: stretch;
  border: var(--rule-width) solid var(--color-border-control);
  border-radius: var(--radius-md);
  background-color: var(--color-surface-raised);
  transition: background-color var(--dur-hover) ease;
}

.facet:hover {
  background-color: var(--color-accent-soft);
}

.facet.is-set {
  border-color: var(--color-text);
}

.facet-trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  min-height: calc(var(--control-height) - 2 * var(--rule-width));
  padding: 0 var(--space-sm) 0 var(--space-md);
  border-radius: var(--radius-md);
  color: var(--color-text);
  font-size: var(--text-sm);
  line-height: var(--leading-label);
  white-space: nowrap;
  cursor: pointer;
}

.facet.is-set .facet-trigger {
  padding-right: var(--space-xs);
}

.facet-label {
  color: var(--color-text-muted);
}

.facet-value {
  font-weight: var(--weight-strong);
}

.facet-chevron {
  width: 1rem;
  height: 1rem;
  color: var(--color-text-muted);
}

.facet.is-set .facet-chevron {
  display: none;
}

.facet-clear {
  display: grid;
  place-items: center;
  width: 1.75rem;
  margin-right: 2px;
  color: var(--color-text-muted);
  cursor: pointer;
}

.facet-clear svg {
  width: 1rem;
  height: 1rem;
}

.facet-clear:hover {
  color: var(--color-text);
}

.facet-trigger:focus-visible,
.facet-clear:focus-visible {
  outline: var(--ring-width) solid var(--color-focus);
  outline-offset: var(--ring-offset);
}

.facet-list {
  position: absolute;
  z-index: 20;
  top: calc(100% + var(--space-xs));
  left: calc(-1 * var(--rule-width));
  min-width: max(100%, 14rem);
  max-height: 18rem;
  margin: 0;
  padding: var(--space-xs) 0;
  overflow-y: auto;
  border: var(--rule-width) solid var(--color-border-control);
  border-radius: var(--radius-md);
  background-color: var(--color-surface-raised);
  list-style: none;
}

.facet-list.is-end {
  right: calc(-1 * var(--rule-width));
  left: auto;
}

.facet-list:focus {
  outline: none;
}

.facet-list li {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  min-height: var(--control-height);
  margin: 0;
  padding: 0 var(--space-md);
  font-size: var(--text-sm);
  cursor: pointer;
}

.facet-list li.is-active {
  background-color: var(--color-accent-soft);
}

.facet-list li[aria-selected='true'] {
  font-weight: var(--weight-strong);
}

.facet-list:focus-visible li.is-active {
  outline: var(--ring-width) solid var(--color-focus);
  outline-offset: calc(-1 * var(--ring-width));
}

.facet-count {
  margin-left: auto;
  color: var(--color-text-muted);
  font-weight: 400;
  font-variant-numeric: tabular-nums;
}

@media (forced-colors: active) {
  .facet-list li.is-active {
    outline: var(--ring-width) solid Highlight;
  }
}
</style>
