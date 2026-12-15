---
title: 21st.dev
description: Community registry of 12,000+ React and Tailwind components, templates and themes, with many variants per pattern, CLI, MCP and llms.txt.
url: https://21st.dev
type: component-registry
formats: community marketplace / registry · React components · templates · shadcn themes · shaders · gradients · MCP server
topics: [components, agents-and-prompts, inspiration]
verdict: very-useful
agent: [mcp, cli, api, llms-txt, skill]
pricing: freemium
licence: Free browsing at review with 2 free component copies a day; membership unlocks unlimited copies and premium templates from their authors; 21st AI is a separate monthly add-on. Installed code stays in your repo as your code, with no runtime package. Authors keep ownership of their work and template authors can sell directly.
licence_class: not-stated
reviewed: 2026-12-15
status: active
related: [shadcn-ui, magic-ui, aceternity-ui, vibeprompts, component-gallery]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [agents-and-prompts](../topics/agents-and-prompts.md), [inspiration](../topics/inspiration.md)

# 21st.dev

## What it is

A community gallery and registry of React and Tailwind UI by design engineers. At review it lists 12,000+ components, templates and shadcn themes, plus shaders and gradients, with live previews and visible source code before installing. Many patterns have several distinct solutions side by side (for example ten different heroes) to compare styles before choosing. Components are copy-in source, installed through the shadcn CLI or copied as an AI-ready prompt, and built to compose with shadcn/ui primitives and your design tokens.

## When to open it

To find inspiration for a specific pattern (hero, pricing, dialog...) by seeing several real variants before deciding on a design, or to install an already-built block via CLI or MCP without leaving the editor.

## Most useful

Categories by component type (heroes, pricing, testimonials, buttons, inputs, dialogs), full templates for complete pages and apps, component libraries, shadcn themes, shaders and gradients. Direct integration with shadcn/ui primitives and with the design tokens of the project it's installed into. 21st AI generates and refines UI with a monthly credit allowance.

## Using it with agents

Built to be installed without leaving the editor:

- CLI: `npx @21st-dev/cli@latest init --client <cursor|claude|codex|vscode|devin>` (`windsurf` remains an alias for `devin`)
- MCP server (`https://21st.dev/api/mcp`) with tools: `search` (catalog, free), `get_component` (source code, paid), `get_inspiration` (suggestions matched to the project's stack), `search_logo` (SVG logos) and `generate` (create new components from a prompt)
- Markdown twins of supported pages by appending `.md` or sending `Accept: text/markdown`, plus `llms.txt`, an OpenAPI 3.0 REST spec, an API catalog, `auth.md` for agents and an agent skills index at `/.well-known/skills/index.json`

## Watch out for

Search is free and the free plan allows 2 component copies a day; unlimited copies, premium templates and 21st AI credits need membership or paid plans, so check current pricing. Since it's a community-open registry, accessibility quality and maintenance vary by author; check the licence of each individual component or template, since authors retain ownership and can sell templates on their own.

## Reusable ideas

- Compare several solutions to the same pattern before settling on a final design, instead of going with the first option
- Give an agent an "inspiration matched to your stack" tool instead of a generic catalog
- Publish your own blocks as an internal registry reusable across projects, shadcn-style

## Related

[shadcn/ui](shadcn-ui.md), [Magic UI](magic-ui.md), [Aceternity UI](aceternity-ui.md), [VibePrompts](vibeprompts.md), [The Component Gallery](component-gallery.md)
