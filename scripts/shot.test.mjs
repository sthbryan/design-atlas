import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const OWNER = join(ROOT, 'skills', 'design-atlas', 'scripts', 'shot.mjs');
const COPIES = ['design-atlas-ui', 'design-atlas-studio'].map((name) => join(ROOT, 'skills', name, 'scripts', 'shot.mjs'));

const run = (...args) => spawnSync(process.execPath, [OWNER, ...args], { encoding: 'utf8' });

test('bundled copies match the design-atlas helper byte for byte', () => {
  const owner = readFileSync(OWNER);
  for (const copy of COPIES) assert.ok(readFileSync(copy).equals(owner), `${copy} is out of date; copy skills/design-atlas/scripts/shot.mjs over it`);
});

test('loopback and files need --local, private networks stay blocked', () => {
  assert.equal(run('http://localhost:3000').status, 2);
  assert.equal(run('file:///etc/hosts').status, 2);
  assert.equal(run('http://192.168.1.2', '--local').status, 2);
  assert.equal(run('http://10.0.0.1', '--local').status, 2);
});

test('rejects bad viewport, theme and combination arguments', () => {
  assert.equal(run('https://example.com', '--widths', '100').status, 2);
  assert.equal(run('https://example.com', '--widths', '320,390,480,768,1024,1280,1440').status, 2);
  assert.equal(run('https://example.com', '--widths', '320', '--both').status, 2);
  assert.equal(run('https://example.com', '--theme', 'sepia').status, 2);
});
