import { readFileSync } from 'node:fs';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '\u2013', mdash: '\u2014', hellip: '\u2026', lsquo: '\u2018', rsquo: '\u2019', ldquo: '\u201C', rdquo: '\u201D', copy: '\u00A9', pound: '\u00A3', euro: '\u20AC' };
const BLOCK = 'address|article|aside|blockquote|br|button|caption|dd|details|div|dl|dt|fieldset|figcaption|figure|footer|form|header|hr|label|legend|main|nav|ol|optgroup|option|p|section|select|summary|table|tbody|td|tfoot|th|thead|title|tr|ul';

const decode = (text) => text.replace(/&(?:#(\d+)|#x([\da-f]+)|([a-z]+));/gi, (all, dec, hex, name) => {
  if (name) return ENTITIES[name.toLowerCase()] ?? all;
  const code = dec ? Number(dec) : parseInt(hex, 16);
  return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : all;
});

export function htmlToText(html) {
  const copy = [];
  const text = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|template|svg|code|pre)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[a-z][^\s/>]*(?:"[^"]*"|'[^']*'|[^'">])*>/gi, (tag) => {
      for (const m of tag.matchAll(/\s(?:alt|placeholder|aria-label)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) copy.push(m[1] ?? m[2]);
      return tag.replace(/\s+/g, ' ');
    })
    .replace(/\s+/g, ' ')
    .replace(/<h([1-6])\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi, (_, level) => `\n${'#'.repeat(Number(level))} `)
    .replace(/<li\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi, '\n- ')
    .replace(/<\/(?:h[1-6]|li)\s*>/gi, '\n')
    .replace(new RegExp(`</?(?:${BLOCK})\\b(?:"[^"]*"|'[^']*'|[^'">])*>`, 'gi'), '\n')
    .replace(/<(?:"[^"]*"|'[^']*'|[^'">])*>/g, '');
  return decode([...text.split('\n'), ...copy].join('\n'))
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line && !/^(?:[-*]|#+)$/.test(line))
    .join('\n');
}

export function readCopy(path) {
  const raw = readFileSync(path === '-' ? 0 : path, 'utf8').replace(/\r\n/g, '\n');
  return /\.html?$/i.test(path) || /^\s*<(?:!doctype html|html)\b/i.test(raw) ? htmlToText(raw) : raw;
}
