import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../skills/design-atlas-studio/scripts/palette.mjs', import.meta.url));
const invoke = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });

function read(...args) {
  const result = invoke(...args);
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

test('contrast handles sRGB endpoints, shorthand and both pair orders', () => {
  const { checks } = read('check', '000', '#FFF', '#ffffff', '000000', 'abc', '#AABBCC', '#f00', 'fff');
  assert.deepEqual(checks.map(c => c.ratio).slice(0, 3), [21, 21, 1]);
  assert.equal(checks[2].nonTextAA, false);
  assert.ok(Math.abs(checks[3].ratio - 3.99848) < 0.00001);
});

test('normal text fails just below 4.5 even when the displayed ratio rounds up', () => {
  const { checks: [below, above] } = read('check', '#717783', '#fff', '#767676', '#fff');
  assert.equal(below.ratio.toFixed(2), '4.50');
  assert.equal(below.normalTextAA, false);
  assert.equal(below.largeTextAA, true);
  assert.equal(below.nonTextAA, true);
  assert.equal(above.normalTextAA, true);
});

test('generated role pairs clear their thresholds in both themes for varied seeds', () => {
  for (const seed of ['#000', '#FFF', '#ff0', '#00f', '#777', '#b7492e']) {
    const { light, dark } = read('generate', seed);
    assert.notEqual(light.tokens.ground, dark.tokens.ground);
    for (const { tokens, checks } of [light, dark]) {
      assert.equal(checks.length, 9);
      for (const { fg, bg, ratio, minimum, pass } of checks) {
        assert.match(tokens[fg], /^#[0-9a-f]{6}$/);
        assert.match(tokens[bg], /^#[0-9a-f]{6}$/);
        assert.equal(minimum, fg === 'border-strong' ? 3 : 4.5);
        assert.ok(pass && ratio >= minimum, JSON.stringify({ seed, fg, bg, ratio }));
      }
    }
  }
});

test('help is JSON and ambiguous or unsupported colours fail without partial output', () => {
  assert.equal(read('--help').usage.length, 2);
  for (const args of [['check', 'fff'], ['check', 'fff', '000', 'bad', 'red'], ['generate', '#0000'], ['generate', '#11223344'], ['generate', 'xyz']]) {
    const result = invoke(...args);
    assert.equal(result.status, 1);
    assert.ok(result.stderr);
    assert.equal(result.stdout, '');
  }
});
