import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { REPO, loadTopics } from '../site/.vitepress/atlas.js';
import { PAPERS, PLATES } from '../site/.vitepress/theme/plates.js';
import { SKILLS } from '../site/.vitepress/theme/skills.js';
import { GROUPS } from '../site/.vitepress/theme/groups.js';

test('every topic and skill has a plate, a known paper and both crops in two sizes', () => {
  const skills = readdirSync(join(REPO, 'skills')).filter((name) => existsSync(join(REPO, 'skills', name, 'SKILL.md')));
  assert.deepEqual(SKILLS.map((skill) => skill.slug).sort(), skills.sort(), 'theme/skills.js lists every skill');
  for (const name of [...loadTopics().map((topic) => topic.slug), ...SKILLS.map((skill) => skill.plate)]) {
    const plate = PLATES[name];
    assert.ok(plate, `${name}: add an entry to theme/plates.js`);
    assert.ok(PAPERS[plate.paper], `${name}: unknown paper "${plate.paper}"`);
    for (const key of ['why', 'title', 'artist', 'date', 'href']) assert.ok(plate[key], `${name}: missing ${key}`);
    for (const file of [`${name}.webp`, `${name}-s.webp`, `${name}-wide.webp`, `${name}-wide-s.webp`]) assert.ok(existsSync(join(REPO, 'public/plates', file)), `${file} is missing`);
  }
});

test('the topics page and the home list every topic once', () => {
  assert.deepEqual(GROUPS.flatMap(([, slugs]) => slugs).sort(), loadTopics().map((topic) => topic.slug).sort(), 'theme/groups.js lists every topic');
});
