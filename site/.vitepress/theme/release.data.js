import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GITHUB, REPO } from '../atlas.js';

// The five skills and the plugin share one version (scripts/skills.test.mjs checks it).
export default {
  watch: ['../../../.claude-plugin/plugin.json'],
  load() {
    const { version } = JSON.parse(readFileSync(join(REPO, '.claude-plugin/plugin.json'), 'utf8'));
    return { version, href: `${GITHUB}/releases/tag/v${version}` };
  },
};
