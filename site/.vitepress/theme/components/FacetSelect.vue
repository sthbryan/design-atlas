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
const root = ref(null);
const trigger = ref(null);
const list = ref(null);

const items = computed(() => [{ value: '', name: 'Any', count: null }, ...props.options]);
const current = computed(() => items.value.find((o) => o.value === props.modelValue));
const shown = computed(() => (props.modelValue ? current.value?.name ?? props.modelValue : 'Any'));

function show() {
  active.value = Math.max(0, items.value.findIndex((o) => o.value === props.modelValue));
  open.value = true;
  nextTick(() => {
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

function onListKey(event) {
  const last = items.value.length - 1;
  const moves = { ArrowDown: active.value + 1, ArrowUp: active.value - 1, Home: 0, End: last, PageDown: active.value + 5, PageUp: active.value - 5 };
  if (event.key in moves) {
    event.preventDefault();
    active.value = Math.min(last, Math.max(0, moves[event.key]));
    nextTick(() => list.value?.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' }));
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    pick(items.value[active.value].value);
  } else if (event.key === 'Escape') {
    event.preventDefault();
    hide();
  } else if (event.key === 'Tab') {
    hide(false);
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
      class="facet-list"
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
  border: 1px solid var(--color-border-control);
  border-radius: 999px;
  background: var(--color-surface-raised);
}

.facet.is-set {
  border-color: var(--color-text);
}

.facet-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 2.75rem;
  padding: 0 0.75rem 0 1rem;
  border-radius: 999px;
  color: var(--color-text);
  font-size: 0.875rem;
  white-space: nowrap;
  cursor: pointer;
}

.facet.is-set .facet-trigger {
  padding-right: 0.25rem;
}

.facet-label {
  color: var(--color-text-muted);
}

.facet-value {
  font-weight: 600;
}

.facet-chevron {
  width: 1rem;
  height: 1rem;
  color: var(--color-text-muted);
  transition: transform 120ms ease;
}

.facet.is-open .facet-chevron {
  transform: rotate(180deg);
}

.facet-clear {
  display: grid;
  place-items: center;
  width: 2.25rem;
  border-radius: 999px;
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
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.facet-list {
  position: absolute;
  z-index: 20;
  top: calc(100% + 0.375rem);
  left: 0;
  min-width: max(100%, 13rem);
  max-height: 18rem;
  margin: 0;
  padding: 0.25rem;
  overflow-y: auto;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  background: var(--color-surface-raised);
  box-shadow: 0 12px 32px rgb(0 0 0 / 0.28);
  list-style: none;
}

.facet-list:focus {
  outline: none;
}

.facet-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 2.5rem;
  margin: 0;
  padding: 0 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  cursor: pointer;
}

.facet-list li.is-active {
  background: var(--color-accent-soft);
}

.facet-list li[aria-selected='true'] {
  font-weight: 600;
}

.facet-list li[aria-selected='true']::after {
  content: '';
  order: 3;
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 50%;
  background: currentColor;
}

.facet-list:focus-visible li.is-active {
  box-shadow: inset 0 0 0 2px var(--color-focus);
}

.facet-count {
  margin-left: auto;
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
}
</style>
