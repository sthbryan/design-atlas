---
title: Flowstep
description: Agent-ready design canvas that imports live components from code, lets agents propose real screens and ships kept changes as a PR.
url: https://flowstep.ai
type: ai-builder
formats: design canvas · MCP server · Claude and ChatGPT connectors · PR output
topics: [ai-interfaces, agents-and-prompts, design-tokens]
verdict: useful
agent: [mcp]
pricing: freemium
licence: Free to start; paid plans are listed at /pricing (prices not checked at review). The site does not state a licence for exported code or files.
licence_class: proprietary-paid
reviewed: 2026-12-21
status: active
related: [figma, designagent, open-design, v0]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [agents-and-prompts](../topics/agents-and-prompts.md), [design-tokens](../topics/design-tokens.md)

# Flowstep

## What it is

Flowstep is a browser design canvas built around existing code, from a small team in Europe. It imports real components and token files from a repository rather than screenshots, lets you and your agents edit screens on desktop and phone together, and sends the option you keep back as a pull request with checks. Its MCP endpoint and Claude and ChatGPT connectors let coding agents work on the same canvas.

## When to open it

When a product is built by agents and the design needs to land in the actual codebase. It fits teams that want to try several AI-made screen variants, keep one, and review a normal pull request instead of passing a mockup to a developer. It is less suited when the project has no code to import.

## Most useful

- **Import from code**: brings in components, colours, fonts and token files from a repo, not a flattened image.
- **Hand edits**: select a layer and change it yourself; shared values update desktop and phone at once.
- **Agent variations**: agents place real screen options beside yours, held to the design system, and you keep one.
- **Ship as code**: the kept option goes back to the repository as a pull request with checks.
- **DESIGN.md inside Flowstep**: a design guide file helps keep generated screens cohesive, according to testimonials on the site.

## Using it with agents

Add the connector in Claude or ChatGPT, or connect a coding agent over MCP. For Claude Code the site gives `claude mcp add --transport http flowstep https://api.flowstep.ai/mcp`, with an optional `--scope user` flag. Setup guides cover Claude Code, Codex, Windsurf, Grok Build and the terminal. The site says it does not use personal data to train models and does not let its model providers do so.

## Watch out for

- Free to start, but the prices and limits on the paid plans were not checked at review.
- It expects a live codebase and token setup to import; a brand-new project needs that structure first.
- The site does not state a licence for the canvas or exported files.
- Client testimonials praise speed and flow; they do not prove shipped production outcomes.

## Reusable ideas

- Treat each agent variation as a shippable screen rather than a discussion mockup, then pick one and ship it as a PR.
- Keep one value per token across desktop and phone, so a change updates every screen.
- Import the real component tree instead of a screenshot so the canvas reflects what the app can render.
- Route agent design changes through a pull request so normal code review and checks still apply.

## Related

[Figma](figma.md), [DesignAgent](designagent.md), [OpenDesign](open-design.md), [v0](v0.md)
