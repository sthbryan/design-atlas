---
title: Nuxt UI
description: Free Vue UI library of 125+ accessible components on Reka UI and Tailwind CSS, with MCP, agent skill and an llms.txt family.
url: https://ui.nuxt.com
type: component-library
formats: Vue component library · Tailwind components · Figma kit · MCP server · agent skill · OpenAPI · llms.txt
topics: [components, accessibility, agents-and-prompts]
verdict: useful
agent: [llms-txt, mcp, skill, api]
pricing: free
licence: Free and open source under MIT at review, with source at nuxt/ui.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [reka-ui, ark-ui, base-ui, daisyui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [accessibility](../topics/accessibility.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Nuxt UI

## What it is

A Vue component library built on Reka UI, Tailwind CSS and Tailwind Variants. At review it has 125+ accessible, TypeScript components and works in Nuxt apps and in plain Vue apps through a Vite plugin. It covers forms with validation through Zod, Valibot, Yup and others, data tables on TanStack Table, overlays, toasts, keyboard shortcuts, colour mode, i18n across 50+ languages, and layout components for dashboards, docs sites and landing pages. Theming uses CSS variables, `app.config.ts` and Tailwind Variants slots. A Figma kit is included.

## When to open it

- When you are building a Nuxt or Vue app with Tailwind and want ready accessible components instead of headless primitives.
- When you need forms, tables, overlays or a chat interface wired up with TypeScript.
- When you want an agent to read component props, examples and icons over MCP or from Markdown.

## Most useful

- **Components**: 125+ at review, including Button, Form, Form Field, Table, Overlays, Toast and layout components.
- **Theming**: change brand tokens through CSS variables and config without forking component code.
- **Agent channels**: `llms.txt` and `llms-full.txt`, an MCP server at `https://ui.nuxt.com/mcp`, an installable agent skill, an OpenAPI spec, a Markdown sitemap and a `.md` twin of every page.
- **Figma kit** and dark mode with 50+ language locales built in.

## Using it with agents

This is one of the best-documented sites for agents at review. Any docs page can be read as Markdown by appending `.md` or sending an `Accept: text/markdown` header. The MCP server (streamable HTTP) exposes tools such as `search-components`, `get-component`, `get-component-metadata`, `get-example` and `search-icons`. A `SKILL.md` agent skill covers conventions and component selection, and `/openapi.json` lists the machine-readable endpoints. The site's home page itself is written as agent guidance with recommendations on when to choose another library.

## Watch out for

- It is Vue and Nuxt only, and assumes Tailwind CSS; React, Svelte and Angular projects need another library.
- It is a full styled library, not headless primitives or copy-in source you own inside your repo.
- The site's own agent notes point to alternatives for Material Design, Ant Design, no-Tailwind setups or headless-only needs.
- Components are opinionated around the Nuxt UI theming model, so mixing them with another design system takes care.

## Reusable ideas

- Serving every docs page as Markdown and a sitemap as Markdown lets agents read docs without special tools.
- Publishing an agent skill beside an MCP server gives agents both component lookup and conventions.
- A home page written as explicit "when to use this, when to recommend something else" guidance is directly useful to agents.

## Related

[Reka UI](reka-ui.md), [Ark UI](ark-ui.md), [Base UI](base-ui.md), [daisyUI](daisyui.md)
