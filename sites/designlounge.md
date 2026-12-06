---
title: Design Lounge
description: "Free UI design skill and MCP for agents: 600 live design references, a full direction brief and a review of the page the agent built."
url: https://www.designlounge.live
type: agent-skill-collection
formats: agent skill · MCP server · design references · page review
topics: [agent-skills, agents-and-prompts, ux-patterns]
verdict: useful
agent: [mcp, skill, prompts]
pricing: free
licence: Free with no account; the site says the material is free to use in products and client work but not to republish as a library. No standard open licence was stated at review.
licence_class: not-stated
reviewed: 2026-12-06
status: active
related: [impeccable, hallmark, taste-skill, mobbin]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [agents-and-prompts](../topics/agents-and-prompts.md), [ux-patterns](../topics/ux-patterns.md)

# Design Lounge

## What it is

Design Lounge is a free design-taste skill for coding agents, delivered as an MCP server that also installs the skill. Its core is a library of 600 live, working design references: the agent looks up real pieces, gets a whole direction (palette, type pairing, page recipe), builds from it, and then runs a review of the page it built. The review also covers SEO, AEO and GEO checks.

## When to open it

- When agent output looks generic and you want a concrete direction instead of adjectives.
- When you want the agent to check the page it just built before showing it to you.
- When a free, no-account setup matters more than a large paid catalogue.

## Most useful

- Live references over screenshots, so the agent can inspect working designs, not just images.
- A complete direction brief per task: palette, type pairing and page recipe in one answer.
- A built-in review step, which closes the loop that most prompt libraries leave open.
- One install (npm MCP package) that adds both the skill and the tools.

## Using it with agents

Add the MCP server with `claude mcp add -s user design-lounge -- npx -y design-lounge-mcp@latest`, or use the remote connector at designlounge.live/api/mcp, or install the skill alone with `npx skills add`. Agents without MCP can still use the skill and prompts.

## Watch out for

- Treat the material as look-only unless the site states otherwise, since no standard licence was found at review.
- A direction is a starting point, not a brand system, so record the choices in your own project files.
- Free means no support contract, so pin the version you tested.

## Reusable ideas

- Pair every reference with a build brief, so the agent gets decisions, not just inspiration.
- Review the built page with the same tool that suggested the direction, so feedback is consistent.
- Keep the skill and the MCP install as one command to lower setup friction.

## Related

[Impeccable](impeccable.md), [Hallmark](hallmark.md), [Taste Skill](taste-skill.md), [Mobbin](mobbin.md)
