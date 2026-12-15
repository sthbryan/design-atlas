import { normalise, theme, audit } from './colour.mjs';

const usage = ['palette.mjs generate HEX', 'palette.mjs check FOREGROUND BACKGROUND [FOREGROUND BACKGROUND ...]'];

function run(command, ...args) {
  if (command === '--help') return { usage };
  if (command === 'generate' && args.length === 1) {
    const seed = normalise(args[0]);
    return { seed, light: theme(seed, false), dark: theme(seed, true) };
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
