import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const OWNER = join(ROOT, 'skills', 'design-atlas-research', 'scripts', 'shot.mjs');
const COPIES = ['design-atlas-ui', 'design-atlas-studio', 'design-atlas-slop'].map((name) => join(ROOT, 'skills', name, 'scripts', 'shot.mjs'));

const run = (...args) => spawnSync(process.execPath, [OWNER, ...args], { encoding: 'utf8', timeout: 110000 });

test('bundled copies match the design-atlas-research helper byte for byte', () => {
  const owner = readFileSync(OWNER);
  for (const copy of COPIES) assert.ok(readFileSync(copy).equals(owner), `${copy} is out of date; copy skills/design-atlas-research/scripts/shot.mjs over it`);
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

test('--help lists --probe and --click-log', () => {
  const res = run('--help');
  assert.equal(res.status, 0);
  assert.match(res.stdout, /--probe\s/);
  assert.match(res.stdout, /--click-log\s/);
  assert.doesNotMatch(res.stdout, /—/);
});

test('--click-log refuses targets that are not --local', () => {
  const plain = run('https://example.com', '--click-log');
  assert.notEqual(plain.status, 0);
  assert.match(plain.stderr, /--click-log/);
  assert.notEqual(run('https://example.com', '--click-log', '--local').status, 0);
});

const FIXTURE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>probe fixture</title>
<style>body { margin: 0; font: 16px/1.5 sans-serif; background: #fff; color: #111; }</style>
</head><body>
<h1>Fixture</h1>
<h2>Section</h2>
<h4 id="skipped">Skipped level</h4>
<div id="wide" style="width: 3000px; height: 20px">wide</div>
<p id="tiny" style="font-size: 10px">Tiny text here</p>
<p id="faint" style="color: #bbbbbb">Low contrast grey text</p>
<button id="small" style="width: 16px; height: 16px; padding: 0; border: 0">x</button>
<p id="leak">Total: NaN items</p>
<p id="described" aria-describedby="nowhere">Described</p>
<button id="closed" aria-expanded="false" aria-controls="unmounted">Menu</button>
<input id="smallfield" style="font-size: 14px" aria-label="Small field"><input id="go" type="submit" value="Go" style="font-size: 12px">
<img id="broken" src="missing-image.png" alt="missing">
<button id="fake" onclick="document.getElementById('msg').textContent = 'Saved!'">Save</button><span id="msg"></span>
<script>console.error('planted console error')</script>
</body></html>`;

test('--probe and --click-log find planted problems in a local page', { timeout: 120000 }, (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'design-atlas-shot-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const page = join(dir, 'fixture.html');
  writeFileSync(page, FIXTURE);
  const res = run(page, '--local', '--probe', '--click-log', '--wait', '0', '--timeout', '90000', '--out', join(dir, 'shots'));
  if (res.status === 3) {
    t.skip('no Chromium-based browser detected');
    return;
  }
  assert.equal(res.status, 0, res.stderr);
  const shot = JSON.parse(res.stdout).screenshots[0];
  const { probe, clicks } = shot;
  assert.equal(shot.overflow_x, true);
  assert.ok(probe.overflow_elements.some((item) => item.selector === '#wide'), JSON.stringify(probe.overflow_elements));
  assert.ok(probe.heading_skips.some((item) => item.from === 'h2' && item.to === 'h4'), JSON.stringify(probe.heading_skips));
  assert.equal(probe.h1_count, 1);
  assert.ok(probe.small_text.samples.some((item) => item.selector === '#tiny' && item.font_size === 10), JSON.stringify(probe.small_text));
  const faint = probe.contrast.failures.find((item) => item.selector === '#faint');
  assert.ok(faint, JSON.stringify(probe.contrast));
  assert.ok(faint.ratio < 4.5);
  assert.equal(faint.bg, '#ffffff');
  assert.ok(probe.small_targets.samples.some((item) => item.selector === '#small' && item.width === 16 && item.height === 16), JSON.stringify(probe.small_targets));
  assert.ok(probe.small_targets.under_44 >= probe.small_targets.count);
  assert.ok(probe.broken_images.some((item) => item.selector === '#broken'), JSON.stringify(probe.broken_images));
  assert.ok(probe.placeholder_leaks.samples.some((item) => item.selector === '#leak' && item.match === 'NaN'), JSON.stringify(probe.placeholder_leaks));
  assert.ok(probe.broken_references.some((item) => item.selector === '#described' && item.missing_id === 'nowhere'), JSON.stringify(probe.broken_references));
  assert.ok(!probe.broken_references.some((item) => item.selector === '#closed'), JSON.stringify(probe.broken_references));
  assert.equal(probe.input_zoom.count, 0);
  const phone = run(page, '--local', '--probe', '--widths', '390', '--wait', '0', '--timeout', '90000', '--out', join(dir, 'phone'));
  assert.equal(phone.status, 0, phone.stderr);
  const zoom = JSON.parse(phone.stdout).screenshots[0].probe.input_zoom;
  assert.ok(zoom.samples.some((item) => item.selector === '#smallfield' && item.font_size === 14), JSON.stringify(zoom));
  assert.ok(!zoom.samples.some((item) => item.selector === '#go'), JSON.stringify(zoom));
  assert.ok(probe.console_errors.some((line) => line.includes('planted console error')), JSON.stringify(probe.console_errors));
  const small = clicks.find((item) => item.selector === '#small');
  assert.equal(small?.dead, true, JSON.stringify(clicks));
  const fake = clicks.find((item) => item.selector === '#fake');
  assert.equal(fake?.dom_changed, true, JSON.stringify(clicks));
  assert.equal(fake?.fake_success, true, JSON.stringify(clicks));
});

const PIXEL_FIXTURE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>pixel fixture</title>
<style>body { margin: 0; font: 16px/1.5 sans-serif; } p { margin: 0; padding: 24px; color: #fff; }</style>
</head><body>
<p id="light" style="background: linear-gradient(90deg, #f4f4f4, #dcdcdc)">White text over a light gradient</p>
<p id="dark" style="background: linear-gradient(90deg, #101820, #2a2a3a)">White text over a dark gradient</p>
</body></html>`;

test('--probe measures text over gradients from pixels', { timeout: 120000 }, (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'design-atlas-shot-pixel-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const page = join(dir, 'pixel.html');
  writeFileSync(page, PIXEL_FIXTURE);
  const res = run(page, '--local', '--probe', '--wait', '0', '--timeout', '90000', '--out', join(dir, 'shots'));
  if (res.status === 3) {
    t.skip('no Chromium-based browser detected');
    return;
  }
  assert.equal(res.status, 0, res.stderr);
  const { contrast } = JSON.parse(res.stdout).screenshots[0].probe;
  const light = contrast.pixel.find((item) => item.selector === '#light');
  const dark = contrast.pixel.find((item) => item.selector === '#dark');
  assert.ok(light && dark, JSON.stringify(contrast));
  assert.equal(light.pass, false);
  assert.ok(light.ratio < 4.5, JSON.stringify(light));
  assert.equal(dark.pass, true, JSON.stringify(dark));
  assert.ok(contrast.failures_count >= 1);
});

const MOTION_FIXTURE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>motion fixture</title>
<style>
body { margin: 0; font: 16px/1.5 sans-serif; min-height: 2400px; }
div { width: 80px; height: 40px; background: #333; margin: 20px; }
@keyframes jump { 0% { transform: translateX(0); } 50% { transform: translateX(40px); } 100% { transform: translateX(40px); } }
@keyframes glide { from { transform: translateX(0); } to { transform: translateX(300px); } }
#snap { animation: jump 0.8s steps(1) infinite; }
#smooth { animation: glide 3s linear infinite alternate; }
</style>
</head><body>
<div id="snap"></div>
<div id="smooth"></div>
</body></html>`;

test('--motion reports a stepped jump as a snap and ignores a smooth glide', { timeout: 120000 }, (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'design-atlas-shot-motion-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const page = join(dir, 'motion.html');
  writeFileSync(page, MOTION_FIXTURE);
  const res = run(page, '--local', '--motion', '--wait', '0', '--timeout', '90000', '--out', join(dir, 'shots'));
  if (res.status === 3) {
    t.skip('no Chromium-based browser detected');
    return;
  }
  assert.equal(res.status, 0, res.stderr);
  const { motion } = JSON.parse(res.stdout).screenshots[0];
  assert.ok(motion.frames > 20, JSON.stringify(motion));
  const snap = motion.snaps.find((item) => item.selector === '#snap');
  assert.ok(snap, JSON.stringify(motion));
  assert.equal(Math.abs(snap.dx), 40);
  assert.ok(!motion.snaps.some((item) => item.selector === '#smooth'), JSON.stringify(motion));
});

test('--help lists --motion', () => {
  assert.match(run('--help').stdout, /--motion\s/);
});
