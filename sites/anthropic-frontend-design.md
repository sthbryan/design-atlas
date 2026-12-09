---
title: Frontend Design
description: Anthropic's Apache-2.0 agent skill that pushes generated UI toward a deliberate visual identity instead of defaults.
url: https://github.com/anthropics/skills
type: agent-skill
formats: agent skill · Claude Code plugin collection · installable through the skills CLI
topics: [agent-skills, typography-and-styles]
verdict: useful
agent: [skill]
pricing: free
licence: Apache-2.0 for the frontend-design skill, stated in its own LICENSE.txt. The repository root carried no licence file at review, so check per skill.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [vercel-agent-skills, impeccable, superdesign]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [typography-and-styles](../topics/typography-and-styles.md)

# Frontend Design

## What it is

Frontend Design is one skill in Anthropic's public skills repository. It gives an agent a process for choosing a visual direction before it writes UI: ground the look in the product's subject and audience, then make deliberate choices about layout, palette and typography rather than reaching for a default dashboard or a centred hero.

## When to open it

- When generated UI keeps arriving with the same generic look.
- When you want an agent to establish a direction before it writes components.
- When you are comparing design skills and want the smallest one that changes output.

## Most useful

- It starts from the brief rather than from components, which changes what gets built.
- Short enough to read in one sitting, unlike a large rule collection.
- Apache-2.0 for the skill file, so it can be adapted inside a team repo.

## Using it with agents

The skill installs through the skills CLI or as part of the Claude Code plugin collection. There is no MCP server, API or hosted service behind it; it is instruction text.

## Watch out for

- It sets direction, not correctness: accessibility, spacing systems and states still need other skills or review.
- Apache-2.0 applies per skill file; do not assume the whole repository shares it.
- Direction chosen without references can still be arbitrary, so pair it with a gallery or a brief.

## Reusable ideas

- Ask for a direction before code, and name the audience it serves.
- Keep the skill short enough that a person can audit what it tells the agent.

## Related

[Vercel Agent Skills](vercel-agent-skills.md), [Impeccable](impeccable.md), [Superdesign Skill](superdesign.md)
