---
title: Vercel Agent Skills
description: Vercel Labs skill collection, including a web design review that checks implemented UI against a broad interface guideline set.
url: https://github.com/vercel-labs/agent-skills
type: agent-skill-collection
formats: agent skills · skills CLI install · interface review checklist
topics: [agent-skills, documentation, accessibility]
verdict: useful
agent: [skill, cli]
pricing: free
licence: No licence file was found in the repository at review, so reuse of the skill text is not stated even though the collection is public.
licence_class: not-stated
reviewed: 2026-12-07
status: active
note: The repository carried no licence file at review; treat the skill text as read-only until Vercel states one.
related: [jakubkrehel-skills, anthropic-frontend-design, axe-core]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [documentation](../topics/documentation.md), [accessibility](../topics/accessibility.md)

# Vercel Agent Skills

## What it is

Vercel Labs publishes a small collection of agent skills, one of which is a web design review. That skill reviews implemented UI against a long list of interface guidelines covering focus states, reduced motion, touch behaviour, image performance and URL and state handling. The collection also holds React and deployment-focused skills.

## When to open it

- When an agent has written UI and you want a review pass against concrete checks rather than taste.
- When a code review keeps missing the same class of interface problem.
- When you are assembling your own review skill and want a broad checklist to start from.

## Most useful

- A checklist that names specifics, so findings are actionable.
- Its focus on implemented code, which complements skills that critique screenshots.
- Install through the skills CLI, which a handful of agents share.

## Using it with agents

The skill is the channel: install it and the agent can run the review. The collection is consumed through the skills CLI and by copying files.

## Watch out for

- No licence file was found at review, so treat the text as read-only.
- A checklist review does not replace keyboard or screen reader testing.
- The guidelines are broad; a small component may get more findings than it deserves.

## Reusable ideas

- Turn design review into a checklist an agent can run and cite.
- Keep the checks specific enough that a finding names the element and the fix.

## Related

[Jakub Krehel Skills](jakubkrehel-skills.md), [Frontend Design](anthropic-frontend-design.md), [axe-core](axe-core.md)
