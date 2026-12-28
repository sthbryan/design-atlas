import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const SCRIPT = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'skills/design-atlas-studio/scripts/alike.mjs');
const SQUARE = { first_screen: [{ colour: '#e8eaeb', share: 0.8 }, { colour: '#7b1730', share: 0.2 }], text_colours: ['#222222'], largest_text: { size: 140, weight: 800 }, control_radii: { 0: 2, '1-5': 3 }, radii: { 0: 9 }, boxes: 9, shadowed_boxes: 0 };
const ROUND = { first_screen: [{ colour: '#14323a', share: 1 }], text_colours: ['#ffd447'], largest_text: { size: 40, weight: 400 }, control_radii: { pill: 4 }, radii: { pill: 4 }, boxes: 4, shadowed_boxes: 0 };

function workspace(t) {
  const dir = mkdtempSync(join(tmpdir(), 'alike-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const log = join(dir, 'home', 'directions.md');
  return {
    log,
    save: (name, facts) => {
      const file = join(dir, `${name}.json`);
      writeFileSync(file, JSON.stringify({ screenshots: [{ width: 390, facts: ROUND }, { width: 1280, facts }] }));
      return file;
    },
    run: (...args) => {
      const res = spawnSync(process.execPath, [SCRIPT, ...args, '--log', log], { encoding: 'utf8' });
      return { status: res.status, json: res.stdout ? JSON.parse(res.stdout) : null };
    },
  };
}

test('two versions with one look are a pair; different ones are not', (t) => {
  const { save, run } = workspace(t);
  const twins = run(save('a', SQUARE), save('b', SQUARE));
  assert.equal(twins.status, 1);
  assert.deepEqual(twins.json.pairs[0].versions, ['a', 'b']);
  assert.deepEqual(run(save('a', SQUARE), save('c', ROUND)).json.pairs, []);
});

test('three versions with one value in common are reported, two are not', (t) => {
  const { save, run } = workspace(t);
  const raised = { ...ROUND, first_screen: [{ colour: '#ffffff', share: 1 }], largest_text: { size: 40, weight: 300 } };
  const files = [save('a', SQUARE), save('b', ROUND), save('c', raised)];
  const three = run(...files);
  assert.equal(three.status, 1);
  assert.deepEqual(three.json.common, [{ depth: 'flat', versions: 3 }]);
  assert.deepEqual(run(...files.slice(0, 2)).json.common, []);
  assert.deepEqual(run(...files, '--same-look').json.common, []);
});

test('an axis the user chose is not compared', (t) => {
  const { save, run } = workspace(t);
  const files = [save('a', SQUARE), save('b', ROUND), save('c', { ...ROUND, first_screen: [{ colour: '#ffffff', share: 1 }], largest_text: { size: 40, weight: 300 } })];
  assert.deepEqual(run(...files, '--chosen', 'depth').json.common, []);
  assert.equal(run(...files, '--chosen', 'depth').json.looks[0].depth, 'flat');
  assert.equal(run(save('a', SQUARE), save('d', SQUARE), '--chosen', 'depth,corners').json.pairs.length, 1);
  assert.equal(run(...files, '--chosen', 'mood').status, 2);
});

test('square and rounded defaults are both reported, and a plain different look passes', (t) => {
  const { save, run } = workspace(t);
  assert.match(run(save('a', SQUARE)).json.defaults[0].look, /^flat poster/);
  assert.match(run(save('b', { ...ROUND, control_radii: { '12-19': 4 }, shadowed_boxes: 4 })).json.defaults[0].look, /^soft cards/);
  assert.equal(run(save('c', ROUND)).status, 0);
});

test('versions of one product may share its look', (t) => {
  const { save, run } = workspace(t);
  assert.equal(run(save('a', SQUARE), save('b', SQUARE), '--same-look').status, 0);
});

test('the log catches a repeated design and a value used three times in a row', (t) => {
  const { log, save, run } = workspace(t);
  const square = save('a', SQUARE);
  for (const sector of ['bakery, orders', 'gym | site', 'clinic, queue']) assert.equal(run(square, '--record', sector, '--signature', 'a big number').status, 0);
  assert.equal(readFileSync(log, 'utf8').split('\n').filter((l) => /^\d{4}/.test(l)).length, 3);
  const { json } = run(save('b', { ...SQUARE, largest_text: { size: 60, weight: 300 } }));
  assert.equal(json.past.length, 3);
  assert.ok(json.streaks.some((s) => s.corners === 'square'));
  assert.ok(!json.streaks.some((s) => s.type));
});

test('a coloured ground is reported the second time, a neutral one is not', (t) => {
  const { save, run } = workspace(t);
  const dark = save('a', ROUND);
  run(dark, '--record', 'florist, orders');
  assert.match(run(save('b', { ...ROUND, largest_text: { size: 60, weight: 800 }, control_radii: { 0: 4 } })).json.streaks[0].design, /florist/);
  run(save('c', SQUARE), '--record', 'clinic, queue');
  assert.deepEqual(run(save('d', { ...SQUARE, largest_text: { size: 60, weight: 300 }, control_radii: { pill: 4 } })).json.streaks, []);
});

test('window buttons are not the accent and a border drawn as a shadow is not depth', (t) => {
  const { save, run } = workspace(t);
  const facts = { ...ROUND, background_colours: [{ colour: '#ff5f57', area: 113 }], boxes: 4, shadowed_boxes: 4, raised_boxes: 0 };
  const [look] = run(save('a', facts)).json.looks;
  assert.equal(look.accent, 'yellow');
  assert.equal(look.depth, 'flat');
});

test('bad arguments exit 2', (t) => {
  const { save, run } = workspace(t);
  assert.equal(run().status, 2);
  assert.equal(run('/nowhere.json').status, 2);
  assert.equal(run(save('a', SQUARE), save('b', SQUARE), '--record', 'x').status, 2);
});
