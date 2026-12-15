import { readFileSync } from 'node:fs';

const files = process.argv.slice(2);
const usage = 'node check-ui.mjs <file> [...files]';
const rules = [
  ['placeholder-link', /\bhref\s*=\s*\{?\s*(['"])#\1/i],
  ['transition-all', /\btransition(?:\s*:\s*all\b|-all\b)/i],
  ['focus-reset', /\boutline\s*:\s*(?:none|0(?:px)?)\s*(?=[;!}]|$)/i],
  ['gradient-text', /\b(?:background-clip\s*:\s*text|bg-clip-text)\b/i],
  ['generic-claim', /\b(?:unlock seamless|revolutioni[sz]e your|supercharge your|trusted by [\d,.]+\+)/i],
];

if (files.includes('--help')) {
  console.log(JSON.stringify({ usage, rules: rules.map(([id]) => id) }));
} else if (!files.length) {
  console.error(usage);
  process.exitCode = 1;
} else {
  const candidates = [];
  for (const file of files) {
    try {
      const lines = readFileSync(file, 'utf8').split(/\r?\n/);
      lines.forEach((line, index) => {
        for (const [rule, pattern] of rules) {
          if (pattern.test(line)) candidates.push({ file, line: index + 1, rule });
        }
      });
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  }
  console.log(JSON.stringify({ candidates }));
}
