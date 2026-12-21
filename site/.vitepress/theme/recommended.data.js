import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { REPO } from '../atlas.js';

// The groups and names of site/recommended-skills.md, so the skills page never keeps its own list.
export default {
  watch: ['../../recommended-skills.md'],
  load() {
    return readFileSync(join(REPO, 'site/recommended-skills.md'), 'utf8')
      .split(/^## /m)
      .slice(1)
      .map((section) => ({
        title: section.split('\n', 1)[0].trim(),
        skills: [...section.matchAll(/^\| \[([^\]]+)\]\(\.\.\/sites\/([\w-]+)\.md\)/gm)].map(([, name, slug]) => ({ name, slug })),
      }))
      .filter((group) => group.skills.length);
  },
};
