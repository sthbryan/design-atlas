import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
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

function start(args, tmp) {
  const child = spawn(process.execPath, [OWNER, ...args], { env: { ...process.env, TMPDIR: tmp, TMP: tmp, TEMP: tmp } });
  let stdout = '';
  let stderr = '';
  child.stdout.on('data', (d) => { stdout += d; });
  child.stderr.on('data', (d) => { stderr += d; });
  return { child, done: new Promise((resolve) => child.on('close', (status) => resolve({ status, stdout, stderr }))) };
}

function workspace(t) {
  const dir = mkdtempSync(join(tmpdir(), 'design-atlas-shot-'));
  t.after(() => rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }));
  const tmp = join(dir, 'tmp');
  mkdirSync(tmp);
  const profiles = () => readdirSync(tmp).filter((name) => name.startsWith('design-atlas-profile-'));
  const launch = (html, ...args) => {
    const file = join(dir, 'page.html');
    writeFileSync(file, `<!doctype html><html lang="en"><meta charset="utf-8"><title>fixture</title>${html}`);
    const at = args[0]?.startsWith('#') ? `file://${file}${args.shift()}` : file;
    return start([at, '--local', '--wait', '100', '--timeout', '60000', '--out', join(dir, 'shots'), ...args], tmp);
  };
  const capture = async (html, ...args) => {
    const res = await launch(html, ...args).done;
    if (res.status === 3) return null;
    assert.equal(res.status, 0, res.stderr);
    return JSON.parse(res.stdout).screenshots;
  };
  return { dir, tmp, profiles, launch, capture };
}

const PLAIN = '<style>body { margin: 0; font: 16px/1.5 sans-serif; }</style>';

const PAGES = [
  ['a white page with one dark footer is white', '#ffffff', '<body style="background: #fff"><div style="height: 900px">Text</div><footer style="background: #0b0b0c; color: #ff5a1f">Contact</footer>'],
  ['the body background is reported', '#0b0b0c', '<body style="background: #0b0b0c; color: #eee"><p>Text</p>'],
  ['the html background wins over a gradient on top of it', '#101010', '<html style="background: linear-gradient(red, blue) #101010"><p>Text</p>'],
  ['no background is white', '#ffffff', '<p>Text</p>'],
  ['a wrapper that covers the page hides the canvas', '#000000', '<body><div id="root"><main style="background: rgb(0, 0, 0); color: #fff; min-height: 100vh">Text</main></div>'],
  ['a dark hero one viewport high is not the page', '#ffffff', '<body><section style="background: #000; color: #fff; height: 100vh">Hero</section><div style="height: 1500px">Rest of the page</div>'],
  ['a modal scrim is not the page', '#ffffff', '<body><p>A paragraph with text that belongs to the page</p><div style="position: fixed; inset: 0; background: rgba(0, 0, 0, 0.8)">Hi</div>'],
];

describe('rendered measurements', { concurrency: 4 }, () => {
for (const [name, expected, html] of PAGES) {
  test(`page_background: ${name}`, { timeout: 90000 }, async (t) => {
    const shots = await workspace(t).capture(PLAIN + html, '--facts');
    if (!shots) return t.skip('no Chromium-based browser detected');
    assert.equal(shots[0].facts.page_background, expected);
  });
}

test('--facts reports colours as sRGB hex with alpha blended, and keeps black and red', { timeout: 90000 }, async (t) => {
  const shots = await workspace(t).capture(`${PLAIN}<style>div, button { width: 300px; height: 60px; border: 0; }</style>
<section><h1>Title</h1><button style="background: rgb(255, 0, 0)">Buy</button></section>
<div style="background: rgb(0, 0, 0); color: #fff">black</div>
<div style="background: oklch(0.145 0 none); color: #fff">oklch</div>
<div style="background: color(srgb 0.5 0 0.5); color: #fff">srgb</div>
<div style="background: lab(100% 1e-5 0); color: #000">lab</div><p style="color: rgba(0, 0, 0, 0.5)">Half</p>
<div style="background: transparent; color: transparent">clear</div>
<div style="background: #000"><div style="background: rgba(255, 255, 255, 0.2); color: #fff">over black</div></div>`, '--facts');
  if (!shots) return t.skip('no Chromium-based browser detected');
  const { background_colours: backgrounds, text_colours: texts, hero } = shots[0].facts;
  const found = backgrounds.map((item) => item.colour);
  for (const colour of [...found, ...texts]) assert.match(colour, /^#[0-9a-f]{6}$/);
  for (const colour of ['#ff0000', '#000000', '#0a0a0a', '#800080', '#ffffff', '#333333']) assert.ok(found.includes(colour), `${colour} missing from ${found}`);
  assert.equal(found.length, 6, String(found));
  assert.ok(texts.includes('#808080'), String(texts));
  assert.equal(hero.cta_count, 1);
});

test('--facts counts visible eyebrow labels and real arrows only', { timeout: 90000 }, async (t) => {
  const shots = await workspace(t).capture(`${PLAIN}<style>.e { text-transform: uppercase; font-size: 12px; letter-spacing: 0.1em; }</style>
<div class="e" style="display: none">Hidden</div><h2>One</h2>
<div><span class="e">Nested</span></div><h2>Two</h2>
<div class="e">Direct</div><h2>Three</h2>
<a href="/a"><span class="narrow">Narrow</span></a><a href="/b">Go <i class="icon-arrow">x</i></a><a href="/c">Go <i class="ArrowRight">x</i></a>`, '--facts');
  if (!shots) return t.skip('no Chromium-based browser detected');
  assert.equal(shots[0].facts.eyebrows, 2);
  assert.equal(shots[0].facts.arrow_controls, 2);
});

const DARK = 'background: linear-gradient(90deg, #202020, #303030)';
const CONTRAST_FIXTURE = `${PLAIN}<style>p, h2 { margin: 0 0 8px; } .on { position: relative; color: #fff; }</style><body style="background: #fff; color: #111">
<p id="solid" style="${DARK}; color: #fff">Solid white text on a dark gradient</p>
<p id="alpha" style="${DARK}; color: rgba(255, 255, 255, 0.3)">Thirty percent white on a dark gradient</p>
<p id="left" style="background: linear-gradient(90deg, #000 40%, #fff 80%); color: #fff">Short left</p>
<h2 id="clip" style="background: linear-gradient(90deg, #fff, #eee); -webkit-background-clip: text; -webkit-text-fill-color: transparent">Gradient text</h2>
<p id="faded" style="opacity: 0.2">Faded by opacity</p>
<button disabled style="color: #ccc; background: #fff">Disabled</button>
<pre><code><span>undefined</span></code></pre>
<div style="height: 1200px"></div>
<div style="position: relative; height: 200px"><div style="position: absolute; inset: 0; background: #000; pointer-events: none"></div><p id="below" class="on">White over a black sibling</p></div>
<div style="position: relative; height: 200px"><div style="position: absolute; inset: 0; background: #eee"></div><p id="pale" class="on">White over a pale sibling</p></div>
<p id="last" style="${DARK}; color: #fff; transition: all 2s; font-size: 30px; font-weight: 900; width: max-content">MMMMMMMM</p>`;

test('--probe contrast follows the text, its alpha and what is painted behind it', { timeout: 90000 }, async (t) => {
  const { capture } = workspace(t);
  for (const args of [[], ['#last']]) {
    const shots = await capture(CONTRAST_FIXTURE, ...args, '--probe', '--facts');
    if (!shots) return t.skip('no Chromium-based browser detected');
    const { contrast, placeholder_leaks: leaks } = shots[0].probe;
    const pixel = Object.fromEntries(contrast.pixel.map((item) => [item.selector.slice(1), item]));
    const detail = JSON.stringify(contrast);
    for (const id of ['solid', 'left', 'below', 'last']) assert.equal(pixel[id]?.pass, true, `${id} ${detail}`);
    for (const id of ['alpha', 'pale']) assert.equal(pixel[id]?.pass, false, `${id} ${detail}`);
    assert.equal(pixel.pale.bg_worst, '#eeeeee');
    assert.equal(pixel.clip, undefined, detail);
    assert.deepEqual(contrast.failures.map((item) => item.selector), ['#faded'], detail);
    assert.equal(contrast.failures_count, 3, detail);
    assert.equal(leaks.count, 0);
    assert.ok(shots[0].facts.text_colours.includes('#ffffff'));
  }
});

test('a URL with a fragment is captured in every viewport', { timeout: 90000 }, async (t) => {
  const shots = await workspace(t).capture('<h1 id="x">x</h1>', '#x', '--widths', '390,1280');
  if (!shots) return t.skip('no Chromium-based browser detected');
  assert.deepEqual(shots.map((shot) => shot.width), [390, 1280]);
});

test('a dialog does not block a capture and a busy page stops at --timeout', { timeout: 90000 }, async (t) => {
  const { capture, launch, profiles } = workspace(t);
  const shots = await capture("<h1>x</h1><script>addEventListener('load', () => setTimeout(() => alert(1), 50))</script>", '--facts');
  if (!shots) return t.skip('no Chromium-based browser detected');
  assert.deepEqual(shots[0].facts.h1, ['x']);
  const begin = Date.now();
  const res = await launch("<h1>x</h1><script>addEventListener('load', () => setTimeout(() => { while (true) {} }, 50))</script>", '--timeout', '6000').done;
  assert.equal(res.status, 4);
  assert.match(res.stderr, /--timeout/);
  assert.ok(Date.now() - begin < 20000);
  assert.deepEqual(profiles(), []);
});
});

test('--probe skips visually hidden text and label controls, and scales SVG text', { timeout: 90000 }, async (t) => {
  const shots = await workspace(t).capture(`${PLAIN}<style>.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; white-space: nowrap; } .cover { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; } label, .box { position: relative; display: block; width: 200px; height: 40px; }</style>
<div class="box"><span class="sr">One pixel box</span><div class="cover"></div></div>
<div class="box"><span style="position: absolute; clip: rect(0, 0, 0, 0)">Old clip</span><div class="cover"></div></div>
<div class="box"><span style="position: absolute; clip-path: inset(50%)">Clip path</span><div class="cover"></div></div>
<label><input type="radio" class="cover">Choice</label>
<div class="box"><span id="under">Really covered</span><div class="cover"></div></div>
<div class="box"><span>Card text</span><a href="#x" class="cover" style="opacity: 1"></a></div>
<div class="box"><span id="painted">Under a painted link</span><a href="#x" class="cover" style="opacity: 1; background: #fff"></a></div>
<svg width="100" height="50" viewBox="0 0 400 200"><text id="shrunk" x="0" y="40" font-size="20">Small</text></svg>
<svg width="400" height="200" viewBox="0 0 100 50"><text id="grown" x="0" y="20" font-size="8">Large</text></svg>`, '--probe');
  if (!shots) return t.skip('no Chromium-based browser detected');
  const { covered_text: covered, small_text: small } = shots[0].probe;
  assert.deepEqual(covered.samples.map((item) => item.selector), ['#under', '#painted']);
  assert.deepEqual(small.samples.map((item) => [item.selector, item.font_size]), [['#shrunk', 5]]);
});

test('the script exits after its output although a browser helper keeps the pipe open', { timeout: 90000, skip: process.platform === 'win32' }, async (t) => {
  const { dir, tmp, launch, profiles } = workspace(t);
  const first = await launch('<h1>x</h1>').done;
  if (first.status === 3) return t.skip('no Chromium-based browser detected');
  const wrapper = join(dir, 'browser.sh');
  writeFileSync(wrapper, `#!/bin/sh\n${JSON.stringify(process.execPath)} -e "require('child_process').spawn('sleep', ['60'], { detached: true, stdio: ['ignore', 'ignore', 'inherit'] }).unref()"\nexec ${JSON.stringify(JSON.parse(first.stdout).browser)} "$@"\n`, { mode: 0o755 });
  const begin = Date.now();
  const res = await launch('<h1>x</h1>', '--browser', wrapper).done;
  assert.equal(res.status, 0, res.stderr);
  assert.equal(JSON.parse(res.stdout).ok, true);
  assert.ok(Date.now() - begin < 40000);
  assert.deepEqual(profiles(), []);
  assert.equal(spawnSync('pgrep', ['-f', tmp], { encoding: 'utf8' }).stdout, '');
});

for (const [signal, code] of [['SIGTERM', 143], ['SIGINT', 130]]) {
  test(`${signal} stops the browser and removes its profile`, { timeout: 90000, skip: process.platform === 'win32' }, async (t) => {
    const { launch, profiles, tmp } = workspace(t);
    const { child, done } = launch('<h1>x</h1>', '--wait', '15000');
    const ended = done.then((res) => res.status);
    while (child.exitCode === null && !profiles().length) await new Promise((resolve) => setTimeout(resolve, 50));
    await new Promise((resolve) => setTimeout(resolve, 1500));
    if (child.exitCode === 3) return t.skip('no Chromium-based browser detected');
    child.kill(signal);
    assert.equal(await ended, code);
    await new Promise((resolve) => setTimeout(resolve, 500));
    assert.deepEqual(profiles(), []);
    assert.equal(spawnSync('pgrep', ['-f', tmp], { encoding: 'utf8' }).stdout, '');
  });
}

test('a redirect to a private address is refused and a loopback server still works', { timeout: 90000 }, async (t) => {
  const { dir, tmp } = workspace(t);
  const server = createServer((req, res) => {
    if (req.url === '/away') res.writeHead(302, { location: 'http://10.255.255.1/' });
    res.end('<title>local</title><h1>local</h1>');
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const go = (path) => start([`http://localhost:${server.address().port}${path}`, '--local', '--facts', '--wait', '0', '--out', join(dir, 'shots')], tmp).done;
  const fine = await go('/');
  if (fine.status === 3) return t.skip('no Chromium-based browser detected');
  assert.equal(fine.status, 0, fine.stderr);
  assert.equal(JSON.parse(fine.stdout).screenshots[0].facts.title, 'local');
  const away = await go('/away');
  assert.equal(away.status, 4);
  assert.match(away.stderr, /refusing 10\.255\.255\.1/);
});

test('a phone-width capture has a touch pointer, a desktop one does not', { timeout: 60000 }, async (t) => {
  const { dir, tmp } = workspace(t);
  const html = join(dir, 'touch.html');
  writeFileSync(html, "<!doctype html><title>Touch</title><h1></h1><script>document.querySelector('h1').textContent = matchMedia('(pointer: coarse)').matches ? 'coarse' : 'fine'</script>");
  const res = await start([`file://${html}`, '--local', '--both', '--facts', '--wait', '0', '--out', join(dir, 'shots')], tmp).done;
  if (res.status === 3) return t.skip('no Chromium-based browser detected');
  assert.equal(res.status, 0, res.stderr);
  assert.deepEqual(JSON.parse(res.stdout).screenshots.map((s) => [s.name, s.facts.headings[0]]), [['desktop', 'fine'], ['mobile', 'coarse']]);
});

test('a left-aligned heading in a centred column is not a centred hero', { timeout: 60000 }, async (t) => {
  const { dir, tmp } = workspace(t);
  const cases = { left: 'text-align: left', center: 'text-align: center', wrap: 'width: max-content; margin: 0 auto' };
  const results = await Promise.all(Object.entries(cases).map(([name, css]) => {
    const html = join(dir, `${name}.html`);
    writeFileSync(html, `<!doctype html><title>Hero</title><style>main { max-width: 900px; margin: 0 auto } h1 { ${css} }</style><main><h1>Bread for the week</h1></main>`);
    return start([`file://${html}`, '--local', '--both', '--facts', '--wait', '0', '--out', join(dir, name)], tmp).done;
  }));
  if (results[0].status === 3) return t.skip('no Chromium-based browser detected');
  assert.deepEqual(results.map((res) => JSON.parse(res.stdout).screenshots.map((s) => s.facts.hero.centred)), [[false, false], [true, true], [true, true]]);
});

test('a checkbox counts the label people can press, and a bare one does not pass', { timeout: 60000 }, async (t) => {
  const { dir, tmp } = workspace(t);
  const html = join(dir, 'targets.html');
  writeFileSync(html, '<!doctype html><title>Targets</title><label style="display: flex; align-items: center; height: 48px; width: 200px"><input id="row" type="radio"> Morning</label><input id="bare" type="checkbox" aria-label="Accept">');
  const res = await start([`file://${html}`, '--local', '--probe', '--wait', '0', '--out', join(dir, 'shots')], tmp).done;
  if (res.status === 3) return t.skip('no Chromium-based browser detected');
  assert.equal(res.status, 0, res.stderr);
  assert.deepEqual(JSON.parse(res.stdout).screenshots[0].probe.small_targets.samples.map((s) => s.selector), ['#bare']);
});

test('blocked pages and covering panels are reported, fixed page parts are not', { timeout: 90000 }, async (t) => {
  const { dir, tmp } = workspace(t);
  const page = (inner) => `<!doctype html><title>Shop</title><style>body { margin: 0 } .over { position: fixed; inset: 20% 10%; background: #fff }</style><h1>Shop</h1><p>${'Bread and cakes. '.repeat(80)}</p>${inner}`;
  const pages = {
    '/plain': [200, page('<div style="position: fixed; inset: 0; z-index: -1; background: #eee"></div><div style="position: fixed; inset: 0 0 auto; height: 200px">Menu</div>')],
    '/denied': [403, '<title>Shop</title>no'],
    '/check': [200, '<title>Just a moment...</title><p>Please wait</p>'],
    '/wall': [200, `<title>Shop</title><h2>Just a moment...</h2><footer>${'Terms and contact. '.repeat(60)}</footer>`],
    '/article': [200, page('<h2>Just a moment of rest</h2>')],
    '/cookies': [200, page('<div id="notice" class="over">We use cookies <button>Accept</button></div>')],
    '/modal': [200, page('<div id="modal" role="dialog" class="over">Hello</div>')],
  };
  const server = createServer((req, res) => {
    const [status, body] = pages[req.url] ?? [404, ''];
    res.writeHead(status, { 'content-type': 'text/html' });
    res.end(body);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const results = await Promise.all(Object.keys(pages).map((path) => start([`http://localhost:${server.address().port}${path}`, '--local', '--wait', '0', '--out', join(dir, `shots${path.slice(1)}`)], tmp).done));
  if (results[0].status === 3) return t.skip('no Chromium-based browser detected');
  const [plain, denied, check, wall, article, cookies, modal] = results.map((res) => JSON.parse(res.stdout).screenshots[0]);
  assert.deepEqual([plain.http_status, plain.blocked, plain.overlay], [200, undefined, undefined]);
  assert.match(denied.blocked, /403/);
  assert.match(check.blocked, /bot check/);
  assert.match(wall.blocked, /bot check/);
  assert.equal(article.blocked, undefined);
  assert.deepEqual([cookies.overlay.selector, cookies.blocked], ['#notice', undefined]);
  assert.equal(modal.overlay.selector, '#modal');
});

const MOTION_FIXTURE = `<style>
body { margin: 0; min-height: 2400px; }
div { position: absolute; left: 0; width: 80px; height: 30px; background: #333; }
@keyframes hop { 0% { transform: translateX(0); } 50%, 100% { transform: translateX(40px); } }
@keyframes glide { from { transform: translateX(0); } to { transform: translateX(300px); } }
#hop { animation: hop 0.8s steps(1) infinite; }
#glide { top: 40px; animation: glide 3s linear infinite alternate; }
#t60 { top: 80px; transition: transform 60ms linear; }
#t100 { top: 120px; transition: transform 100ms ease-out; }
#t200 { top: 160px; transition: transform 200ms ease-out; }
#t300 { top: 200px; transition: left 300ms ease; }
#hide { top: 240px; }
</style><div id="hop"></div><div id="glide"></div><div id="t60"></div><div id="t100"></div><div id="t200"></div><div id="t300"></div><div id="hide"></div>
<script>setInterval(() => {
  for (const el of [t60, t100, t200]) el.style.transform = el.style.transform ? '' : 'translateX(12px)';
  t300.style.left = t300.style.left ? '' : '12px';
  hide.style.display = hide.style.display ? '' : 'none';
}, 617);</script>`;

test('--motion finds stepped jumps and leaves out transitions and hidden elements', { timeout: 90000 }, async (t) => {
  const { capture } = workspace(t);
  const shots = await capture(MOTION_FIXTURE, '--motion');
  if (!shots) return t.skip('no Chromium-based browser detected');
  const { motion } = shots[0];
  const moved = [...motion.snaps, ...motion.unsure];
  assert.deepEqual([...new Set(moved.map((item) => item.selector))], ['#hop'], JSON.stringify(motion));
  assert.equal(Math.abs(moved[0].dx), 40);
  assert.equal(motion.scrolled_px, 800);
  assert.ok(motion.frame_gap_ms.max >= motion.frame_gap_ms.median);
  assert.equal(typeof motion.low_confidence, 'boolean');
});

test('--motion reports a scripted jump, also beside a running animation', { timeout: 90000 }, async (t) => {
  const { capture } = workspace(t);
  const shots = await capture(`<style>body { margin: 0; } div { position: absolute; width: 80px; height: 30px; } #g { top: 50px; animation: g 3s linear infinite; } @keyframes g { to { transform: translateX(300px); } }</style><div id="j"></div><div id="g"></div>
<script>setInterval(() => { j.style.left = j.style.left ? '' : '30px'; }, 700);</script>`, '--motion');
  if (!shots) return t.skip('no Chromium-based browser detected');
  const { snaps, unsure } = shots[0].motion;
  assert.deepEqual([snaps.map((item) => item.selector), unsure], [['#j'], []]);
});

test('--motion scrolls an app shell and groups elements that jump together', { timeout: 90000 }, async (t) => {
  const { capture } = workspace(t);
  const shots = await capture('<style>body { margin: 0; } main { height: 100vh; overflow: auto; } p { margin: 0; height: 40px; }</style><main><p id="gap">a</p><p>b</p><p>c</p><div style="height: 3000px"></div></main><script>setTimeout(() => gap.remove(), 2300)</script>', '--motion');
  if (!shots) return t.skip('no Chromium-based browser detected');
  const { motion } = shots[0];
  assert.equal(motion.scrolled_px, 800);
  const [jump, ...rest] = [...motion.snaps, ...motion.unsure];
  assert.deepEqual([jump?.dy, jump?.elements, rest.length], [-40, 3, 0], JSON.stringify(motion));
});

test('--help lists --motion', () => {
  assert.match(run('--help').stdout, /--motion\s/);
});

test('rows, hidden controls and arrows are not reported, and menus that open on press are not dead', { timeout: 90000 }, async (t) => {
  const shots = await workspace(t).capture(`${PLAIN}<style>.row { display: grid; grid-template-columns: 200px 600px 200px; width: 1200px } .sr { position: absolute; width: 1px; height: 1px; overflow: hidden }</style>
<a class="sr" href="#main">Skip to content</a>
<ul id="main"><li class="row"><a href="#a">Iconoir icon library</a><span>An open icon set with a consistent stroke, a Figma file and React packages.</span><span>Reviewed in December</span></li></ul>
<p id="real" style="width: 1100px">A real paragraph that runs the whole width of the page, so its lines are far longer than eighty characters each.</p>
<p>Docs <span>↗</span></p><p><span>🚀</span></p>
<button id="menu">Options</button><div id="m" hidden>Rename</div><button id="edit">Edit</button><p id="s"></p>
<script>menu.addEventListener('pointerdown', () => { m.hidden = !m.hidden }); edit.addEventListener('click', () => { s.textContent = 'You have unsaved changes' });</script>`, '--probe', '--facts', '--click-log');
  if (!shots) return t.skip('no Chromium-based browser detected');
  const [{ probe, facts, clicks }] = shots;
  assert.deepEqual(probe.long_lines.samples.map((item) => item.selector), ['#real']);
  assert.ok(!probe.small_targets.samples.some((item) => item.text === 'Skip to content'));
  assert.deepEqual(facts.emoji_icons.map((item) => item.text), ['🚀']);
  const by = Object.fromEntries(clicks.map((item) => [item.selector, item]));
  assert.equal(by['#menu'].dead, false);
  assert.equal(by['#edit'].fake_success, false);
});
