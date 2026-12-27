import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = join(ROOT, 'skills/design-atlas-studio/scripts/check-ui.mjs');
const TELLS = readFileSync(join(ROOT, 'skills/design-atlas-studio/references/tells.md'), 'utf8');

function run(args, cwd) {
  const res = spawnSync(process.execPath, [SCRIPT, ...args], { cwd, encoding: 'utf8' });
  return { status: res.status, json: JSON.parse(res.stdout), stderr: res.stderr };
}

function scan(files, args = [], paths = Object.keys(files).filter((n) => !n.startsWith('_'))) {
  const dir = mkdtempSync(join(tmpdir(), 'check-ui-'));
  for (const [name, body] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true });
    writeFileSync(join(dir, name), body);
  }
  return { dir, ...run([...args, ...paths], dir) };
}

const rulesHit = (json, rule) => json.candidates.filter((c) => c.rule === rule);

const TRAPS = {
  'placeholder-link': { hit: ['a.html', '<a href="#">Home</a>'], miss: ['a.html', '<a href="#orders">Orders</a>\n<a href="/home">Home</a>'] },
  'dead-handler': { hit: ['a.jsx', 'export const B = () => <button onClick={() => {}}>Save</button>;'], miss: ['a.jsx', 'export const B = () => <button onClick={() => save()}>Save</button>;'] },
  'focus-reset': { hit: ['a.jsx', '<button className="outline-none px-2">Go</button>'], miss: ['a.jsx', '<button className="focus:outline-none focus-visible:ring-2 px-2">Go</button>'] },
  'clickable-div': { hit: ['a.vue', '<template><div class="card" @click="open">Open</div></template>'], miss: ['a.vue', '<template><div role="button" tabindex="0" @click="open">Open</div><button @click="open">Open</button></template>'] },
  'zoom-blocked': { hit: ['a.html', '<meta name="viewport" content="width=device-width, user-scalable=no">'], miss: ['a.html', '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5">'] },
  'img-alt': { hit: ['a.html', '<img src="a.png"\n  width="10" height="10">'], miss: ['a.html', '<img src="a.png" alt="">\n<img alt src="b.png">'] },
  'placeholder-only-label': { hit: ['a.html', '<input type="email" placeholder="you@example.com">'], miss: ['a.html', '<label for="e">Email</label><input id="e" placeholder="you@example.com">\n<label>Name <input placeholder="Ada"></label>\n<input aria-label="Search" placeholder="Search orders">'] },
  'loose-label': { hit: ['a.tsx', '<label>Email</label>\n<input type="text" />'], miss: ['a.tsx', '<label htmlFor="e">Email</label><input id="e" />\n<label>Phone <input /></label>\n<label className="row">{label}<Field /></label>\n<label {...props}>Name</label>\n<label>{children}</label>'] },
  'unsourced-proof': { hit: ['a.html', '<p>Trusted by 10,000+ teams</p><p>Rated 4.9 stars</p>'], miss: ['a.html', '<p>Used by the finance team at Ledger since 2021</p>'] },
  'placeholder-copy': { hit: ['a.md', 'Lorem ipsum dolor sit amet.'], miss: ['a.md', 'Real copy for the invoices page.'] },
  'guilt-decline': { hit: ['a.html', '<button>No thanks, I prefer to pay full price</button>'], miss: ['a.html', '<button>No thanks</button>\n<button>No thanks, I prefer email</button>\n<button>No, I\'ll pay later</button>\n<button>No, I prefer to pay by card</button>\n<button>No, I don\'t want to save this card</button>\n<button>No thanks, I already have an account</button>'] },
  'prechecked-consent': { hit: ['a.html', '<label><input type="checkbox" checked> Send me the newsletter</label>'], miss: ['a.html', '<label><input type="checkbox"> Send me the newsletter</label>\n<label><input type="checkbox" checked> Remember this address</label>\n<label><input type="checkbox" checked disabled> Needed for the insurance claim</label>'] },
  'transition-all': { hit: ['a.tsx', '<a className="transition-all duration-200">x</a>'], miss: ['a.tsx', '<a className="transition duration-200 transition-colors">x</a>'] },
  'scale-zero-entrance': { hit: ['a.css', '.pop { transform: scale(0); }'], miss: ['a.css', '.pop { transform: scale(0.96); }\n.line { transform: scaleX(0); }'] },
  'overshoot-easing': { hit: ['a.css', '.a { transition: transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1); }'], miss: ['a.css', '.a { transition: transform 200ms cubic-bezier(0.2, 0, 0, 1); }'] },
  'infinite-animation': { hit: ['a.jsx', '<span className="h-2 w-2 rounded-full animate-ping" />'], miss: ['a.jsx', '<div className="skeleton h-4 animate-pulse" />\n<svg className="animate-spin" />'] },
  'motion-no-reduced': { hit: ['a.css', '@keyframes rise { from { opacity: 0 } }'], miss: ['a.css', '@keyframes rise { from { opacity: 0 } }\n@media (prefers-reduced-motion: reduce) { * { animation: none } }'] },
  'gradient-text': { hit: ['a.jsx', '<h1 className="bg-clip-text text-transparent">Hi</h1>'], miss: ['a.jsx', '<h1 className="bg-clip-padding">Hi</h1>'] },
  'stock-gradient': { hit: ['a.jsx', '<div className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500" />'], miss: ['a.jsx', '<div className="bg-gradient-to-r from-stone-100 to-amber-50" />'] },
  'stock-indigo': { hit: ['a.jsx', '<button className="bg-indigo-600 text-white">Buy</button>'], miss: ['a.jsx', '<button className="bg-emerald-700 text-white">Buy</button>'] },
  'side-stripe': { hit: ['a.css', '.alert { border-left: 4px solid red; }'], miss: ['a.css', 'blockquote { border-left: 4px solid gray; }\n.alert { border-left: 1px solid red; }'] },
  'backdrop-no-webkit': { hit: ['a.css', '.bar {\n  backdrop-filter: blur(8px);\n}'], miss: ['a.css', '.bar {\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}'] },
  'viewport-height': { hit: ['a.jsx', '<section className="h-screen">x</section>'], miss: ['a.css', '.hero { min-height: 100vh; min-height: 100svh; }\n.x { height: 1100vh2; }'] },
  'emoji-icon': { hit: ['a.html', '<li>🚀 Fast deploys</li>'], miss: ['a.html', '<li>Fast deploys</li>\n<p>© 2026 Ledger™</p>'] },
  'generic-claim': { hit: ['a.html', '<p>Approve requests seamlessly from your phone</p>'], miss: ['a.html', '<h1>Send invoices in two clicks</h1>\n<p>The texture tiles seamlessly.</p>'] },
  'disabled-submit': { hit: ['a.jsx', '<button type="submit" disabled={!isValid}>Send</button>'], miss: ['a.jsx', '<button type="submit" disabled={isSubmitting}>Send</button>'] },
  'light-small-text': { hit: ['a.jsx', '<p className="font-light text-sm">x</p>'], miss: ['a.jsx', '<h1 className="font-light text-5xl">x</h1><style>{`h1 span { font-weight: 300; font-size: .56em }`}</style>'] },
  'sparkle-icon': { hit: ['a.tsx', '<button><Sparkles /> Summarize</button>'], miss: ['a.tsx', '<button>Summarize</button>\n<SparklineChart />\n<Wander />\n<input name="spark" />'] },
  'mixed-icon-sets': { hit: ['a.jsx', "import { X } from 'lucide-react';\nimport { CheckIcon } from '@heroicons/react/24/solid';"], miss: ['a.jsx', "import { X } from 'lucide-react';\nimport { Check } from 'lucide-react';"] },
  'assertive-live': { hit: ['a.html', '<div aria-live="assertive">Saved</div>'], miss: ['a.html', '<div aria-live="polite">Saved</div>'] },
  'ease-in': { hit: ['a.css', '.a { transition: opacity 200ms ease-in; }'], miss: ['a.css', '.a { transition: opacity 200ms ease-in-out; }'] },
  'hover-scale': { hit: ['a.jsx', '<div className="hover:scale-105">x</div>'], miss: ['a.jsx', '<div className="hover:scale-100 hover:bg-stone-100">x</div>'] },
  'eyebrow-overuse': { hit: ['a.jsx', '<p className="uppercase tracking-wide text-xs">One</p>\n<p className="uppercase tracking-widest text-xs">Two</p>'], miss: ['a.jsx', '<p className="uppercase tracking-wide text-xs">One</p>\n<p className="uppercase">KPI</p>'] },
  'generic-table-headers': { hit: ['a.html', '<tr><th>Name</th><th>Status</th><th>Date</th><th>Actions</th></tr>'], miss: ['a.html', '<tr><th>Invoice</th><th>Status</th><th>Due</th><th>Amount</th></tr>'] },
  'glass-glow-cap': { hit: ['a.jsx', '<a className="backdrop-blur-md" />\n<b className="backdrop-blur" />\n<i className="shadow-[0_0_40px_rgba(0,0,0,.2)]" />'], miss: ['a.jsx', '<a className="backdrop-blur-md" />\n<b className="backdrop-blur" />'] },
  'money-precision': { hit: ['a.jsx', 'export const p = "$0.4200 per run";'], miss: ['a.jsx', 'export const p = "$0.42 per run, 1.125 GB, €1.250, 12.500 EUR";'] },
  'em-dash-copy': { hit: ['a.jsx', 'export const t = "Invoices \u2014 all of them";'], miss: ['a.jsx', '// Invoices \u2014 a comment\nexport const t = "Invoices, all of them";'] },
  'staccato-copy': { hit: ['a.html', '<p>One price. No surprises.</p>'], miss: ['a.html', '<p>One price covers every seat, and nothing is added later.</p>'] },
  'debug-leftover': { hit: ['a.ts', 'export function f() {\n  console.log(1);\n  debugger;\n}'], miss: ['a.ts', 'export function f() {\n  console.error("failed");\n}'] },
  'colour-literal': { hit: ['a.tsx', '<p style={{ color: "#333" }}>x</p>'], miss: ['a.tsx', '<svg><path fill="#333" /></svg>\n<p style={{ color: "var(--ink)" }}>x</p>\n<a href="#fab">Fab</a>'] },
  'text-justify': { hit: ['a.css', 'p { text-align: justify; }'], miss: ['a.css', 'p { text-align: start; }'] },
};

test('--help lists every rule with severity, waivable flag and description', () => {
  const { status, json } = run(['--help']);
  assert.equal(status, 0);
  assert.match(json.usage, /--baseline FILE/);
  const ids = json.rules.map((r) => r.id);
  for (const id of ['placeholder-link', 'transition-all', 'focus-reset', 'gradient-text', 'generic-claim']) assert.ok(ids.includes(id), id);
  for (const rule of json.rules) {
    assert.ok(['blocking', 'important', 'polish'].includes(rule.severity), rule.id);
    assert.equal(typeof rule.waivable, 'boolean', rule.id);
    assert.ok(rule.what.length > 10, rule.id);
  }
  for (const id of Object.keys(TRAPS)) assert.ok(ids.includes(id), `trap for unknown rule ${id}`);
  for (const id of ids) if (!['off-system-colour', 'off-system-font'].includes(id)) assert.ok(TRAPS[id], `no trap test for ${id}`);
});

test('every rule id appears in tells.md', () => {
  for (const rule of run(['--help']).json.rules) assert.ok(TELLS.includes(`\`${rule.id}\``), `tells.md has no row for ${rule.id}`);
});

for (const [rule, { hit, miss }] of Object.entries(TRAPS)) {
  test(`${rule}: planted trap is found, near miss is not`, () => {
    const found = scan({ [hit[0]]: hit[1] });
    assert.ok(rulesHit(found.json, rule).length > 0, `${rule} missed ${hit[1]}`);
    for (const c of rulesHit(found.json, rule)) assert.ok(c.file && c.line && c.severity && c.message);
    const clean = scan({ [miss[0]]: miss[1] });
    assert.deepEqual(rulesHit(clean.json, rule), [], `${rule} false positive on ${miss[1]}`);
  });
}

test('matches inside comments are skipped in every comment style', () => {
  const { json, status } = scan({
    'a.css': '/* transition: all 1s; outline: none */\n.a { color: red }',
    'b.scss': '// transition: all 1s\n.a { transition: opacity 1s }',
    'c.html': '<!-- <a href="#">x</a> -->\n<p>ok</p>',
    'd.jsx': '// <a href="#">x</a>\n{/* <div onClick={go}>x</div> */}\nconst u = "https://example.com/a//b";',
  });
  assert.deepEqual(json.candidates, []);
  assert.equal(status, 0);
});

test('markdown only gets copy rules, and code fences are skipped', () => {
  const { json } = scan({ 'a.md': '<a href="#">x</a> uses transition-all\n\n```html\n<p>Supercharge your app</p>\n```\n\nSupercharge your team today.' });
  assert.deepEqual(json.candidates.map((c) => `${c.line}/${c.rule}`), ['7/generic-claim']);
});

test('ignore directive silences a waivable hit with a reason', () => {
  const { json, status } = scan({ 'a.css': '/* design-atlas-ignore transition-all: legacy widget animates size and colour together */\n.a { transition: all 1s }\n.b { transition: all 1s } /* design-atlas-ignore transition-all: same legacy widget, second state */' });
  assert.equal(status, 0);
  assert.deepEqual(json.candidates, []);
  assert.deepEqual(json.ignored.map((i) => [i.line, i.rule]), [[2, 'transition-all'], [3, 'transition-all']]);
  assert.match(json.ignored[0].reason, /legacy widget/);
});

test('ignore directive with a short reason is refused and the hit stays', () => {
  const { json, status } = scan({ 'a.jsx': '{/* design-atlas-ignore transition-all: ok */}\n<a className="transition-all">x</a>' });
  assert.equal(status, 1);
  assert.equal(rulesHit(json, 'transition-all').length, 1);
  assert.equal(json.refused_ignores.length, 1);
  assert.match(json.refused_ignores[0].why, /shorter than 10/);
});

test('ignore directive on a non-waivable rule is refused', () => {
  const { json, status } = scan({ 'a.html': '<!-- design-atlas-ignore placeholder-link: the router intercepts this anchor -->\n<a href="#">x</a>' });
  assert.equal(status, 1);
  assert.equal(rulesHit(json, 'placeholder-link').length, 1);
  assert.equal(json.refused_ignores[0].rule, 'placeholder-link');
  assert.match(json.refused_ignores[0].why, /not waivable/);
  assert.deepEqual(json.ignored, []);
});

test('ignore directive two lines above does not apply', () => {
  const { json } = scan({ 'a.css': '/* design-atlas-ignore transition-all: legacy widget animates size */\n\n.a { transition: all 1s }' });
  assert.equal(rulesHit(json, 'transition-all').length, 1);
});

test('exit codes: 0 clean, 1 findings, 2 usage and read errors', () => {
  assert.equal(scan({ 'a.css': '.a { transition: opacity 1s }' }).status, 0);
  assert.equal(scan({ 'a.css': '.a { transition: all 1s }' }).status, 1);
  const none = run([]);
  assert.equal(none.status, 2);
  assert.ok(none.json.error);
  assert.equal(run(['/definitely/not/here.css']).status, 2);
  assert.equal(run(['--bogus', 'a.css']).status, 2);
  assert.equal(run(['--baseline']).status, 2);
});

test('baseline fails only when a count goes up', () => {
  const dir = mkdtempSync(join(tmpdir(), 'check-ui-base-'));
  const file = join(dir, 'a.css');
  const base = join(dir, 'base.json');
  writeFileSync(file, '.a { transition: all 1s }\n.b { transition: all 1s }');
  const written = run(['--write-baseline', base, file]);
  assert.equal(written.status, 0);
  assert.equal(JSON.parse(readFileSync(base, 'utf8')).counts[file.split('\\').join('/')]['transition-all'], 2);

  const same = run(['--baseline', base, file]);
  assert.equal(same.status, 0);
  assert.deepEqual(same.json.baseline, { increased: [], decreased: [] });

  writeFileSync(file, '.a { transition: all 1s }');
  const down = run(['--baseline', base, file]);
  assert.equal(down.status, 0);
  assert.equal(down.json.baseline.decreased[0].after, 1);

  writeFileSync(file, '.a { transition: all 1s }\n.b { transition: all 1s }\n.c { transition: all 1s; outline: none }');
  const up = run(['--baseline', base, file]);
  assert.equal(up.status, 1);
  assert.deepEqual(up.json.baseline.increased.map((i) => [i.rule, i.before, i.after]).sort(), [['focus-reset', 0, 1], ['transition-all', 2, 3]]);
});

test('directory walk scans supported files and skips vendor, build and minified files', () => {
  const { json } = scan({
    'src/a.css': '.a { transition: all 1s }',
    'src/deep/b.tsx': '<a className="transition-all">x</a>',
    'src/notes.txt': 'transition: all',
    'node_modules/x/c.css': '.a { transition: all 1s }',
    'dist/d.css': '.a { transition: all 1s }',
    'site/.vitepress/cache/e.js': 'const a = "transition-all";',
    'src/f.min.css': '.a{transition:all 1s}',
  }, [], ['.']);
  assert.deepEqual([...new Set(json.candidates.map((c) => c.file))].sort(), ['src/a.css', 'src/deep/b.tsx']);
  assert.equal(json.summary.files, 2);
});

test('--design flags colours and fonts the system does not declare', () => {
  const design = '---\ncolors:\n  ink: "#1F2420"\n  accent: "#8A4B14"\ntypography:\n  body:\n    fontFamily: Nacelle, system-ui, sans-serif\n---\n\n| Token | Light |\n|---|---|\n| bg | #FFF |\n';
  const { json, status } = scan({
    _DESIGN: design,
    'a.css': [
      '.a { color: #1f2420; }',
      '.b { background: #fff; border-color: #ffffff; }',
      '.c { color: rgb(138, 75, 20); }',
      '.d { color: #123456; }',
      '.e { font-family: "Nacelle", sans-serif; }',
      '.f { font-family: Inter, sans-serif; }',
      '#fab { color: hsl(0 0% 100%); }',
      '.g { font-family: var(--font-body); }',
    ].join('\n'),
  }, ['--design', '_DESIGN']);
  assert.equal(status, 1);
  assert.deepEqual(json.candidates.map((c) => `${c.line}/${c.rule}`), ['4/off-system-colour', '6/off-system-font']);
  assert.match(json.candidates[0].message, /#123456/);
  assert.equal(rulesHit(json, 'colour-literal').length, 0);
});

test('the sample from the eval smoke check gives the five expected hits', () => {
  const { json, status } = scan({ 'sample.html': ['<a href="#orders">Orders</a>', 'button { transition: opacity 120ms }', '<a href="#">Supercharge your workflow</a>', 'button { transition: all 1s; outline: 0; }', '.title { background-clip: text }'].join('\n') });
  assert.equal(status, 1);
  assert.deepEqual(json.candidates.map((c) => `${c.line}/${c.rule}`).sort(), ['3/generic-claim', '3/placeholder-link', '4/focus-reset', '4/transition-all', '5/gradient-text']);
  assert.deepEqual(json.summary.by_rule, { 'generic-claim': 1, 'placeholder-link': 1, 'focus-reset': 1, 'transition-all': 1, 'gradient-text': 1 });
});

test('a symlink given by name is scanned and an empty scan is an error', () => {
  const dir = mkdtempSync(join(tmpdir(), 'check-ui-link-'));
  mkdirSync(join(dir, 'real'));
  mkdirSync(join(dir, 'empty'));
  writeFileSync(join(dir, 'real', 'a.html'), '<a href="#">Home</a>');
  symlinkSync(join(dir, 'real'), join(dir, 'link'));
  const linked = run(['link'], dir);
  assert.equal(linked.json.summary.files, 1);
  assert.equal(linked.status, 1);
  assert.equal(run(['empty'], dir).status, 2);
});

test('focus-reset needs a real ring and finds it across a multi-line class list', () => {
  const hit = {
    'a.css': 'button:focus-visible { outline: none; }',
    'b.css': '.x:focus-visible { border-radius: 4px }\n.y { outline: 0 }',
    'c.tsx': 'export const B = () => <button className="outline-hidden px-2">Go</button>;',
  };
  const miss = {
    'a.css': 'a { outline: none }\na:focus-visible { outline: 2px solid }',
    'b.css': 'input { outline: 0 }\ninput:focus-visible { border-color: red }',
    'c.tsx': 'const I = (p) => (\n  <input\n    className={cn(\n      "border outline-none md:text-sm",\n      "focus-visible:ring-[3px]",\n      p.className\n    )}\n    {...p}\n  />\n)',
    'd.ts': 'const b = cva(\n  "px-2 outline-none",\n  { base: "focus-visible:ring-2" }\n);',
  };
  for (const [name, body] of Object.entries(hit)) assert.equal(rulesHit(scan({ [name]: body }).json, 'focus-reset').length, 1, body);
  for (const [name, body] of Object.entries(miss)) assert.equal(rulesHit(scan({ [name]: body }).json, 'focus-reset').length, 0, body);
});

test('labels, alt text and handlers are read in React, Vue and Svelte syntax', () => {
  const clean = {
    'a.tsx': '<div><label htmlFor={id}>Email</label><input id={id} placeholder="you@example.com" /></div>',
    'b.tsx': '<div><label htmlFor={`${id}-mail`}>Email</label><input id={`${id}-mail`} placeholder="you@example.com" /></div>',
    'c.vue': '<label :for="id">Email</label><input :id="id" placeholder="you@example.com">\n<input :aria-label="t(1)" placeholder="Search">\n<div @click.stop="">x</div>',
    'd.svelte': '<label for={id}>Email</label><input {id} placeholder="you@example.com">\n<img {src} {alt}>',
  };
  for (const [name, body] of Object.entries(clean)) assert.deepEqual(scan({ [name]: body }).json.candidates.filter((c) => c.severity === 'blocking').map((c) => c.rule), [], body);
  assert.equal(rulesHit(scan({ 'a.tsx': '<div><label htmlFor={other}>Email</label><input id={id} placeholder="x" /></div>' }).json, 'placeholder-only-label').length, 1);
  assert.equal(rulesHit(scan({ 'a.vue': '<div @click.stop="open">a</div>\n<div @click.prevent="open">b</div>' }).json, 'clickable-div').length, 2);
  assert.equal(rulesHit(scan({ 'a.svelte': '<div on:click|stopPropagation={open}>a</div>' }).json, 'clickable-div').length, 1);
  assert.equal(rulesHit(scan({ 'a.tsx': '<a onClick={next}>Continue</a>\n<a href={url} onClick={track}>Docs</a>\n<a {...link} onClick={track}>Docs</a>' }).json, 'clickable-div').length, 1);
  assert.equal(rulesHit(scan({ 'a.vue': '<button @click.prevent="">Save</button>' }).json, 'dead-handler').length, 1);
});

test('a Next.js viewport export that blocks zoom is found', () => {
  assert.equal(rulesHit(scan({ 'layout.tsx': 'export const viewport = { width: "device-width", maximumScale: 1 };' }).json, 'zoom-blocked').length, 1);
  assert.equal(rulesHit(scan({ 'map.tsx': 'const map = { maximumScale: 1 };' }).json, 'zoom-blocked').length, 0);
});

test('--design matches whole font names and leaves font weight and size tokens alone', () => {
  const css = '@theme {\n  --font-sans: "Nacelle", sans-serif;\n  --font-weight-bold: 700;\n  --font-size-lg: 1.125rem;\n  --font-sans--font-feature-settings: "cv11";\n}\n.h { font-family: Inter, sans-serif; }\n.still { animation:none; }\n.still2 { animation: none; }';
  const { json } = scan({ _DESIGN: '---\nname: X\n---\nThe interface uses Nacelle.', 'a.css': css }, ['--design', '_DESIGN']);
  assert.deepEqual(json.candidates.map((c) => `${c.line}/${c.rule}`), ['7/off-system-font']);
});
