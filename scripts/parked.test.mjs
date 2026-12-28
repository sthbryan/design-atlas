import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isParked } from './parked.mjs';

test('a page run by a parking service is parked even when it answers 200', () => {
  assert.ok(isParked('<title></title><script async src="https://lander.parity.domains/js/pa.js"></script>'));
  assert.ok(isParked('<iframe src="//www.sedoparking.com/x"></iframe>'));
  assert.ok(isParked('<h1>example.me</h1><p>This domain is for sale.</p>'));
});

test('a real page is not parked when it links to or writes about domain sales', () => {
  assert.ok(!isParked('<a href="https://hugedomains.com">where I bought it</a><h1>My portfolio</h1>'));
  assert.ok(!isParked(`<p>This domain is for sale.</p>${'<p>A long article about buying names and what they cost. </p>'.repeat(60)}`));
  assert.ok(!isParked('<script src="https://notdan.com/a.js"></script><h1>Studio</h1>'));
});
