---
title: zeroheight
description: "Design system management platform: connect Figma, Storybook and code, publish docs, manage tokens and give agents context over MCP."
url: https://zeroheight.com
type: design-workspace
formats: design system platform · documentation sites · design tokens · AI assistant · MCP server · API
topics: [documentation, design-tokens, agents-and-prompts]
verdict: useful
agent: [mcp, api]
pricing: freemium
licence: "Commercial platform with a free plan at review ($0, 1 editor, 1 styleguide, 1 token set, MCP with 500 calls a month). Starter is $49 per editor a month billed yearly at review (about $59 monthly), Enterprise has custom pricing. Content and tools belong to zeroheight."
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [design-system-gallery, component-gallery, specimen]
---
[← Atlas](../site/home.md) · Topics: [documentation](../topics/documentation.md), [design-tokens](../topics/design-tokens.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# zeroheight

## What it is

A design system management platform for teams. It connects sources such as Figma designs and variables, Storybook components and code repositories, then publishes documentation sites with no-code editing and templates. It also documents design tokens for every brand and mode, and can ship token changes as an automatic pull request. Around the docs it adds governance (approval before publishing, flagging out-of-date pages, view and edit roles), AI features (generate and maintain docs, bulk edits, an assistant for editors and viewers) and adoption measurement. The platform connects to AI tools through MCP and an API, so agents get components, tokens and guidance instead of guessing.

## When to open it

- When your team needs one source of truth for a design system spread across Figma, Storybook, code and docs.
- When you want a public design system site like the ones zeroheight hosts for Uber, Dutch Railways or CCV.
- When you want agents such as Claude, Figma Make or coding tools to read your real components and tokens through MCP.

## Most useful

- **Source of truth**: syncs Figma designs and variables, Storybook components and code from Git repositories.
- **Documentation**: no-code content blocks, templates, live React components, code snippets and Markdown import and export.
- **Design tokens**: document tokens per brand and mode, with automation that opens a pull request.
- **Context for agents**: MCP server, API (Enterprise), integrations with Figma, Claude, Slack, Teams and VS Code.
- **Governance and measurement**: approval flows, outdated-page flags, page history, adoption and analytics dashboards, SSO.

## Using it with agents

zeroheight has a free MCP server with standard search and 500 calls a month at review. Enterprise adds fast search, an API and AI integrations. The pitch is that agents get your complete system up front, so they use real components and tokens instead of inventing values. Setup requires a zeroheight account and published styleguides.

## Watch out for

- It is a commercial platform with a free tier: 1 editor, 1 styleguide and 1 token set on Free; Starter limits you to 5 editors, 2 styleguides and 3 token sets.
- Starter billing starts after a 14-day trial; at review the first charge is a minimum of 1 editor and yearly billing saves about 15%.
- API access, SSO, multi-theme support and fast MCP search are Enterprise features.
- It hosts the docs but does not ship your components; your Figma, Storybook and repos stay the code sources.

## Reusable ideas

- Treating docs, tokens and agents as one pipeline keeps AI tools aligned with the approved system.
- Pull-request automation for token changes bridges design and code without manual handoff.
- Adoption dashboards give design system teams evidence when asking for budget.

## Related

[Design System Gallery](design-system-gallery.md), [The Component Gallery](component-gallery.md), [Specimen](specimen.md)
