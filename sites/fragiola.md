---
title: Fragiola
description: "Headless components and libraries for React, Vue, Angular and Svelte: primitives, dockable, data grid, dnd, calendar, gantt, charts, MCP and skills."
url: https://fragiola.com
type: component-library
formats: headless component libraries · shadcn registry · live examples · MCP server · agent skills · llms.txt
topics: [components, agents-and-prompts, accessibility]
verdict: useful
agent: [llms-txt, mcp, skill, registry]
pricing: free
licence: "Free to use at review: docs, live examples and source on GitHub under the fragiola organisation, with Fragiola UI copied through the shadcn registry. The site did not state a reuse licence for the packages or docs, so check the GitHub repos before shipping."
licence_class: not-stated
reviewed: 2026-12-15
status: active
related: [ark-ui, base-ui, shadcn-ui, nuxt-ui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [agents-and-prompts](../topics/agents-and-prompts.md), [accessibility](../topics/accessibility.md)

# Fragiola

## What it is

A family of headless component libraries and an optional design system for the web. The libraries ship behaviour, state, keyboard support and ARIA, never styles: every primitive exposes state as data attributes and ARIA so any CSS or design system can paint it. A framework-free core has adapters for React, Vue and Angular (Svelte on some projects). At review the projects include Primitives, Dockable (dockable panels, tabs, splitters, popouts), Data Grid (virtualised millions of cells), Grid Layout (draggable, resizable dashboards), DnD, Tree, Splitter, Flow (node editors), Calendar (month, week, day, list, recurring events, time zones), Gantt, Query Builder (SQL, MongoDB, JsonLogic, CEL), Pivot Table, Command Bus and Charts (SVG, canvas or WebGL with keyboard navigation and a data table). Fragiola UI is a copy-paste design system on top, with six colour roles and class-scoped palettes, installed with the shadcn CLI for React, Vue or Angular.

## When to open it

- When you need a complex headless widget (data grid, gantt, calendar, query builder, pivot table, flow editor) with accessibility and no imposed styles.
- When you want one component API across React, Vue and Angular, or a shadcn-style design system with scoped colour palettes.
- When you want an agent to discover and install Fragiola components through MCP and skills.

## Most useful

- **Headless libraries**: Primitives, Dockable, Data Grid, Grid Layout, DnD, Tree, Splitter, Flow, Calendar, Gantt, Query Builder, Pivot Table, Command Bus and Charts, each with docs and live examples.
- **Fragiola UI**: components on Fragiola Primitives (or Base UI in React) and Tailwind v4; palettes applied by class repaint a page, card or button, with no colour variants.
- **Install**: Fragiola UI via `npx shadcn@latest add @fragiola/<name>` for React, shadcn-vue for Vue, or `npx fragiola@latest add <name>` for Angular; libraries as npm packages per framework adapter.
- **Agent channels**: MCP server via `npx fragiola@latest mcp`, agent skills via `npx skills add fragiola/skills`, `llms.txt`, a Markdown overview for agents and a JSON index of every project, page and component.
- **Live examples**: every project runs on the site, one at a time.

## Using it with agents

Fragiola has a strong agent setup. An MCP server started with `npx fragiola@latest mcp` gives agents every component, page and API; agent skills teach Fragiola's rules (palettes, composition, libraries); and `/agents/index.json` lists every project, page, example and component. The `llms.txt` explains the two consumption models (copy source for Fragiola UI, npm adapters for libraries) so an agent installs the right way.

## Watch out for

- The ecosystem is broad and young; some projects support Svelte or only React, Vue and Angular, so check per project.
- The site states no reuse licence at review; the source is on GitHub under the fragiola organisation, but verify the repo licence before shipping.
- Headless libraries give you no visual design; Fragiola UI is optional and Tailwind-based.
- Complex widgets (gantt, data grid, query builder) take time to integrate even when headless.

## Reusable ideas

- Exposing state as data attributes and ARIA lets any styling system paint a headless component.
- Class-scoped palettes with six colour roles avoid colour variants and make re-theming one class.
- Publishing a JSON index, MCP server and skills alongside docs makes a multi-project ecosystem navigable for agents.

## Related

[Ark UI](ark-ui.md), [Base UI](base-ui.md), [shadcn/ui](shadcn-ui.md), [Nuxt UI](nuxt-ui.md)
