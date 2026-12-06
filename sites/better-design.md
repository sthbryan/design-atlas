---
title: Better Design
description: MCP that gives coding agents complete design systems, UI and UX guides and review rules, with a free tier of 300 tool calls a month.
url: https://better-design.com
type: tool
formats: MCP server · design systems · design guides · review rules
topics: [design-md, agents-and-prompts, ux-patterns]
verdict: useful
agent: [mcp, cli, llms-txt]
pricing: freemium
licence: Free tier with usage limits (300 tool calls a month and 10 generation credits every 30 days at review); Pro is a paid subscription. The MCP package is described as MIT on the about page, while the design systems and guides are a paid service.
licence_class: mixed
reviewed: 2026-12-06
status: active
related: [impeccable, hallmark, mobbin, ui-skills]
---
[← Atlas](../site/home.md) · Topics: [design-md](../topics/design-md.md), [agents-and-prompts](../topics/agents-and-prompts.md), [ux-patterns](../topics/ux-patterns.md)

# Better Design

## What it is

Better Design is an MCP server that hands a coding agent a design team's library: complete design systems (each with its own colours and type), design guides on layout, type, colour, flows, motion and platforms, and review rules the agent checks its own UI against. Setup is one command (`npx -y better-design`) that connects the server to the coding tools on the machine, with no account needed for a first 25 calls.

## When to open it

- When nobody hands your agent a design, and it needs both a system to follow and rules to check itself.
- When you want the agent to review the screens it builds, not just generate them.
- When you prefer a hosted, always-current library over vendoring design files into the repo.

## Most useful

- Ready-made design systems served as complete component sets, each with its own colours and type.
- Named guide tools (get-ui-principle, get-ux-principle) plus platform guides, so advice is fetched on demand.
- Review rules (get-review-rules) that turn taste into checks the agent runs on its own work.
- A comparison page that reads the alternatives on the same criteria, with sources and dates.

## Using it with agents

The MCP server connects to Claude Code, Cursor, VS Code, Codex, Devin, Antigravity, Zed, Cline, OpenCode, Amp and Continue at review, and the docs point at llms.txt for the full index. A free account gets 300 tool calls a month, which is enough to evaluate before paying.

## Watch out for

- It does not replace human design judgment, and the site says so: product, brand and interaction decisions stay with people.
- Usage limits apply even on the free tier, so budget tool calls for larger builds.
- Pair it with your own Figma MCP if designs already live in Figma, since the two serve different inputs.

## Reusable ideas

- Serve guides and review rules as separate tools, so the agent fetches only what the current task needs.
- Compare alternatives on one table with sources and read dates, instead of marketing claims.
- Let the agent check its own output against published rules before showing it to a person.

## Related

[Impeccable](impeccable.md), [Hallmark](hallmark.md), [Mobbin](mobbin.md), [UI Skills](ui-skills.md)
