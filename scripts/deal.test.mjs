import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const SCRIPT = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'skills/design-atlas-studio/scripts/deal.mjs');
const run = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
const deal = (...args) => JSON.parse(run(...args).stdout);

test('the same seed deals the same hand and a redeal changes only the named axes', () => {
  const a = deal('--seed', 'surf-school 2026-12-21');
  assert.deepEqual(deal('--seed', 'surf-school 2026-12-21'), a);
  const b = deal('--seed', 'surf-school 2026-12-21', '--redeal', 'ground,type');
  for (const axis of Object.keys(a.hand)) {
    if (['ground', 'type'].includes(axis)) assert.notEqual(b.hand[axis], a.hand[axis]);
    else assert.equal(b.hand[axis], a.hand[axis]);
  }
});

test('seeds that differ slightly spread over every option of every axis', () => {
  const options = deal('--list');
  const seen = Object.fromEntries(Object.keys(options).map((axis) => [axis, new Map()]));
  for (let i = 0; i < 100; i += 1) {
    const { hand } = deal('--seed', `project-${i} 2026-12-21`);
    for (const [axis, value] of Object.entries(hand)) seen[axis].set(value, (seen[axis].get(value) ?? 0) + 1);
  }
  for (const [axis, counts] of Object.entries(seen)) {
    assert.equal(counts.size, options[axis].length, axis);
    assert.ok(Math.max(...counts.values()) <= 35, `${axis} leans on one option`);
  }
});

test('a hand never asks for pictures and forbids them', () => {
  for (let i = 0; i < 60; i += 1) {
    const { hand } = deal('--seed', `studio-${i}`, ...(i % 2 ? ['--redeal', 'ground'] : []));
    if (/no pictures/.test(hand.treatment)) assert.doesNotMatch(`${hand.ground} ${hand.opening}`, /an image|shown large|an object or diagram/);
  }
});

test('a work screen gets no opening or composition, and the other axes match the full hand', () => {
  const page = deal('--seed', 'clinic 2026-12-27').hand;
  const { screen, hand } = deal('--seed', 'clinic 2026-12-27', '--screen', 'work');
  assert.equal(screen, 'work');
  assert.deepEqual(Object.keys(hand), ['ground', 'type', 'treatment', 'shape']);
  for (const axis of ['ground', 'type', 'shape']) assert.equal(hand[axis], page[axis]);
  assert.equal(run('--seed', 'x', '--screen', 'work', '--redeal', 'opening').status, 2);
});

test('bad arguments exit 2', () => {
  assert.equal(run('--seed', 'x', '--screen', 'poster').status, 2);
  assert.equal(run().status, 2);
  assert.equal(run('--seed', 'x', '--redeal', 'mood').status, 2);
  assert.equal(run('--seed', 'x', '--redeal', 'ground,type,opening').status, 2);
});
