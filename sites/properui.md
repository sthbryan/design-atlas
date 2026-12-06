---
title: Proper UI
description: "MIT web-app design references an agent can search and install: 233 full pages, 13 flows, 446 sections, MCP, CLI, skill and llms.txt."
url: https://properui.dev
type: design-system
formats: component registry · full pages · flows · MCP server · CLI · skill
topics: [components, agents-and-prompts, ux-patterns]
verdict: very-useful
agent: [mcp, cli, registry, llms-txt, skill]
pricing: free
licence: MIT, including every base component, application screen and marketing section, with no account and no paid tier at review.
licence_class: open-source-permissive
reviewed: 2026-12-06
status: active
related: [shadcn-ui, base-ui, radix, mobbin]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [agents-and-prompts](../topics/agents-and-prompts.md), [ux-patterns](../topics/ux-patterns.md)

# Proper UI

## What it is

Proper UI is a free MIT library of web-app design references that an agent can search and install: 233 full pages, 13 flows, 446 website sections and 89 component groups, all from one design system. Components are built on React Aria Components with Tailwind CSS v4 semantic tokens, axe tested (143 suites, 0 violations at review), and install shadcn-style by copying real source into your project.

## When to open it

- When an agent needs a real, installable screen or flow instead of an approximation.
- When you want flows (multi-step journeys), not just single components.
- When the whole thing must be MIT with no paid tier, including the screens and sections.

## Most useful

- Full pages and flows alongside components, so the agent installs a journey, not a button.
- Search from the agent side: MCP tools (search_components, get_component, add_component) plus a CLI (info, search, add).
- One-command agent setup per client (Claude Code, Codex, Cursor) that writes the skill or rule file and registers the MCP server.
- Accessibility testing as a stated property of the library, not an afterthought.

## Using it with agents

Connect the remote MCP at properui.dev/api/mcp or run `npx -y @properui/mcp` locally, or run `npx @properui/cli@latest agent init --client <claude|codex|cursor>` to write the skill and MCP config into the project. A shadcn registry namespace (`npx shadcn add @properui/<name>`) covers component installs, and /llms.txt covers the whole library.

## Watch out for

- Components are React Aria based, so a Radix-based codebase needs a deliberate switch.
- The CLI copies source into your repo, which means you own updates from then on.
- Lovable runs in the browser, so it uses pasted instructions instead of local setup.

## Reusable ideas

- Publish flows as first-class items, not only components, so agents can install journeys.
- Make agent setup one command per client, writing the rule file and MCP config in place.
- State accessibility results as numbers (suites run, violations) so they can be checked.

## Related

[shadcn/ui](shadcn-ui.md), [Base UI](base-ui.md), [Radix](radix.md), [Mobbin](mobbin.md)
