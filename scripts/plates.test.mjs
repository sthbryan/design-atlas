import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { REPO, loadTopics } from '../site/.vitepress/atlas.js';
import { PAPERS, PLATES } from '../site/.vitepress/theme/plates.js';
import { SKILLS } from '../site/.vitepress/theme/skills.js';
import { addedDates, latestSites } from '../site/.vitepress/theme/latest.data.js';

test('every topic and skill has a plate, a known paper and both crops', () => {
  const skills = readdirSync(join(REPO, 'skills')).filter((name) => existsSync(join(REPO, 'skills', name, 'SKILL.md')));
  assert.deepEqual(SKILLS.map((skill) => skill.slug).sort(), skills.sort(), 'theme/skills.js lists every skill');
  for (const name of [...loadTopics().map((topic) => topic.slug), ...SKILLS.map((skill) => skill.plate)]) {
    const plate = PLATES[name];
    assert.ok(plate, `${name}: add an entry to theme/plates.js`);
    assert.ok(PAPERS[plate.paper], `${name}: unknown paper "${plate.paper}"`);
    for (const key of ['why', 'title', 'artist', 'date', 'href']) assert.ok(plate[key], `${name}: missing ${key}`);
    for (const file of [`${name}.webp`, `${name}-wide.webp`]) assert.ok(existsSync(join(REPO, 'public/plates', file)), `${file} is missing`);
  }
});

test('the home lists the newest pages by the day they were added', () => {
  const sites = [
    { slug: 'a', title: 'A', reviewed: '2026-12-21' },
    { slug: 'b', title: 'B', reviewed: '2026-01-01' },
    { slug: 'c', title: 'C', reviewed: '2026-12-21' },
  ];
  const added = latestSites(sites, new Map([['a', '2026-05-01'], ['b', '2026-06-01']]));
  assert.deepEqual([added.verb, added.date, added.sites.map((site) => site.slug)], ['Added', '2026-06-01', ['b']]);
  // Without dates from git it must say what it knows: the review date.
  const reviewed = latestSites(sites, new Map());
  assert.deepEqual([reviewed.verb, reviewed.date, reviewed.sites.length], ['Reviewed', '2026-12-21', 2]);
});

test('dates from a shallow clone never come from its oldest commit', () => {
  const git = (...args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8' }).trim();
  if (git('rev-parse', '--is-shallow-repository') !== 'true' || git('rev-list', '--count', 'HEAD') !== '1') return;
  assert.equal(addedDates().size, 0);
});
