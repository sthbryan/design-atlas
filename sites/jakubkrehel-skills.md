---
title: Jakub Krehel Skills
description: MIT skill collection for reviewing and building product UI across accessibility, layout, motion, type, colour and copy.
url: https://github.com/jakubkrehel/skills
type: agent-skill-collection
formats: agent skills · interface review · state machine inspection · layout, motion, typography and copy skills
topics: [agent-skills, motion, components]
verdict: useful
agent: [skill, cli]
pricing: free
licence: MIT, stated in the repository.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [vercel-agent-skills, impeccable, hallmark]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [motion](../topics/motion.md), [components](../topics/components.md)

# Jakub Krehel Skills

## What it is

Jakub Krehel's skills repository collects focused design-engineering skills rather than one large prompt. They cover interface review, building from a design file, motion, typography, colour, copy and component state inspection. The review skill is aimed at a branch, a pull request or uncommitted changes.

## When to open it

- When you want a review of what changed, not a review of the whole app.
- When a component needs its states inspected, not just its default rendering.
- When you want separate skills for motion and type instead of a single general design skill.

## Most useful

- An interface review scoped to a diff, which fits how teams actually work.
- A state-machine skill that renders component states for inspection.
- Small skills that can be installed individually.

## Using it with agents

The collection installs through the skills CLI, and a Claude Code plugin route is documented. Each skill is a small instruction file, so an agent loads only what the task needs.

## Watch out for

- Several overlapping skills can pull in different directions; pick the ones a project needs.
- A diff-scoped review will not catch problems that predate the branch.
- The repository is one person's practice, so treat its rules as opinion with a reason, not as a standard.

## Reusable ideas

- Scope a review to the change, so findings stay relevant.
- Inspect component states explicitly instead of trusting the default screen.

## Related

[Vercel Agent Skills](vercel-agent-skills.md), [Impeccable](impeccable.md), [Hallmark](hallmark.md)
