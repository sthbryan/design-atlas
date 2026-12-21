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
  assert.equal(read('--help').usage.length, 3);
  for (const args of [['check', 'fff'], ['check', 'fff', '000', 'bad', 'red'], ['generate', '#0000'], ['generate', '#11223344'], ['generate', 'xyz']]) {
    const result = invoke(...args);
    assert.equal(result.status, 1);
    assert.ok(result.stderr);
    assert.equal(result.stdout, '');
  }
});

test('extract finds the dominant colours of a PNG and suggests seeds', async () => {
  const { deflateSync } = await import('node:zlib');
  const { mkdtempSync, writeFileSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const crcTable = Array.from({ length: 256 }, (_, n) => {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
  });
  const crc = (buf) => {
    let c = 0xffffffff;
    for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const chunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const sum = Buffer.alloc(4);
    sum.writeUInt32BE(crc(body));
    return Buffer.concat([len, body, sum]);
  };
  const w = 50;
  const h = 40;
  const rows = [];
  for (let y = 0; y < h; y += 1) {
    const row = [y % 2 ? 2 : 1];
    const line = [];
    for (let x = 0; x < w; x += 1) line.push(...(x < 30 ? [0x2f, 0x6b, 0x4f] : [0xf4, 0xf4, 0xf4]));
    if (row[0] === 1) for (let i = line.length - 1; i >= 3; i -= 1) line[i] = (line[i] - line[i - 3] + 256) & 255;
    else if (y > 0) {
      const prev = [];
      for (let x = 0; x < w; x += 1) prev.push(...(x < 30 ? [0x2f, 0x6b, 0x4f] : [0xf4, 0xf4, 0xf4]));
      for (let i = 0; i < line.length; i += 1) line[i] = (line[i] - prev[i] + 256) & 255;
    }
    rows.push(Buffer.from([...row, ...line]));
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  const png = Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(Buffer.concat(rows))), chunk('IEND', Buffer.alloc(0))]);
  const dir = mkdtempSync(join(tmpdir(), 'palette-extract-'));
  try {
    const file = join(dir, 'two.png');
    writeFileSync(file, png);
    const out = read('extract', file, '3');
    assert.equal(out.colours[0].hex, '#2f6b4f');
    assert.equal(out.colours[0].share, 60);
    assert.ok(out.colours.some((c) => c.hex === '#f4f4f4'));
    assert.deepEqual(out.seeds, ['#2f6b4f']);
    const indexed = Buffer.from(ihdr);
    indexed[9] = 3;
    const cells = Buffer.concat(Array.from({ length: h }, () => Buffer.from([0, ...Array.from({ length: w }, (_, x) => (x < 45 ? 0 : 1))])));
    writeFileSync(join(dir, 'indexed.png'), Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', indexed), chunk('PLTE', Buffer.from([0xff, 0, 0xff, 0x2f, 0x6b, 0x4f])), chunk('tRNS', Buffer.from([0])), chunk('IDAT', deflateSync(cells)), chunk('IEND', Buffer.alloc(0))]));
    assert.deepEqual(read('extract', join(dir, 'indexed.png'), '3').colours.map((c) => c.hex), ['#2f6b4f']);
    writeFileSync(join(dir, 'not.png'), 'hello');
    assert.equal(invoke('extract', join(dir, 'not.png')).status, 1);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('generate with a second seed adds a secondary role checked on both grounds', () => {
  const out = read('generate', '#2f6b4f', '#b7492e');
  for (const mode of ['light', 'dark']) {
    assert.ok(out[mode].tokens.secondary);
    const checks = out[mode].checks.filter((c) => c.fg === 'secondary');
    assert.equal(checks.length, 2);
    assert.ok(checks.every((c) => c.pass));
  }
});
