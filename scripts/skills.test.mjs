import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS = readdirSync(join(ROOT, 'skills')).filter((n) => existsSync(join(ROOT, 'skills', n, 'SKILL.md')));
const PLUGIN = JSON.parse(readFileSync(join(ROOT, '.claude-plugin/plugin.json'), 'utf8'));

function load(name) {
  const text = readFileSync(join(ROOT, 'skills', name, 'SKILL.md'), 'utf8');
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
  assert.ok(m, `${name}: SKILL.md needs YAML front matter`);
  return { meta: parse(m[1]), body: m[2] };
}

for (const name of SKILLS) {
  test(`${name} follows the Agent Skills format`, () => {
    const { meta, body } = load(name);
    assert.equal(meta.name, name, 'name must match the folder');
    assert.match(meta.name, /^[a-z0-9]+(-[a-z0-9]+)*$/, 'name: lowercase letters, digits and single hyphens');
    assert.ok(meta.name.length <= 64);
    assert.ok(typeof meta.description === 'string' && meta.description.length > 0 && meta.description.length <= 1024, 'description: 1 to 1024 characters');
    assert.doesNotMatch(meta.description, /<[a-z]/i, 'description: no XML tags');
    assert.doesNotMatch(meta.description, /^(I |You |We |Use this)/, 'description: third person, starting with what the skill does');
    assert.match(meta.description, /\bUse (when|for)\b/, 'description: says when to use it');
    if (meta.compatibility !== undefined) assert.ok(meta.compatibility.length <= 500, 'compatibility: at most 500 characters');
    assert.equal(meta.metadata?.version, PLUGIN.version, 'metadata.version matches the plugin version');
    assert.ok(body.split('\n').length < 500, 'SKILL.md body under 500 lines');
    assert.doesNotMatch(body, /\]\([^)]*\\/, 'links use forward slashes');
  });

  test(`${name} links every reference from SKILL.md and indexes long ones`, () => {
    const { body } = load(name);
    const dir = join(ROOT, 'skills', name, 'references');
    if (!existsSync(dir)) return;
    const unlinked = [];
    const noContents = [];
    for (const file of readdirSync(dir)) {
      if (!file.endsWith('.md')) continue;
      if (!body.includes(`references/${file}`)) unlinked.push(file);
      const text = readFileSync(join(dir, file), 'utf8');
      if (text.trimEnd().split('\n').length > 100 && !/^## Contents$/m.test(text.split('\n').slice(0, 25).join('\n'))) noContents.push(file);
    }
    assert.deepEqual(unlinked, [], 'every Markdown reference is linked straight from SKILL.md (one level deep)');
    assert.deepEqual(noContents, [], 'reference files over 100 lines open with a ## Contents list');
  });

  test(`${name} has evals and trigger cases`, () => {
    const evals = JSON.parse(readFileSync(join(ROOT, 'skills', name, 'evals/evals.json'), 'utf8'));
    const triggers = JSON.parse(readFileSync(join(ROOT, 'skills', name, 'evals/triggers.json'), 'utf8'));
    assert.ok(evals.evals.length >= 3, 'at least three eval scenarios');
    assert.ok(triggers.some((t) => t.should_trigger) && triggers.some((t) => !t.should_trigger), 'trigger cases cover both outcomes');
  });
}
