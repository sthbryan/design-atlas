import { normalise, theme, audit } from './colour.mjs';
import { extractColours } from './image-colours.mjs';

const usage = ['palette.mjs generate HEX [SECOND_HEX]', 'palette.mjs extract IMAGE.png [COUNT]', 'palette.mjs check FOREGROUND BACKGROUND [FOREGROUND BACKGROUND ...]'];

function run(command, ...args) {
  if (command === '--help') return { usage };
  if (command === 'generate' && (args.length === 1 || args.length === 2)) {
    const seed = normalise(args[0]);
    const second = args[1] ? normalise(args[1]) : undefined;
    return { seed, ...(second ? { second } : {}), light: theme(seed, false, second), dark: theme(seed, true, second) };
  }
  if (command === 'extract' && (args.length === 1 || args.length === 2)) {
    const count = args[1] === undefined ? 6 : Number(args[1]);
    if (!Number.isInteger(count) || count < 2 || count > 12) throw new Error('COUNT must be a whole number from 2 to 12.');
    return extractColours(args[0], count);
  }
  if (command === 'check' && args.length && args.length % 2 === 0) {
    const checks = [];
    for (let i = 0; i < args.length; i += 2) {
      checks.push(audit(normalise(args[i]), normalise(args[i + 1])));
    }
    return { checks };
  }
  throw new Error(usage.join('\n'));
}

try {
  console.log(JSON.stringify(run(...process.argv.slice(2))));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
