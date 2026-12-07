---
title: shadcn Design DS Manager
description: 'Visual editor for shadcn/ui design systems: tune tokens on a live component canvas and install changes by CLI or MCP.'
url: https://www.shadcndesign.com/ds-manager
type: design-workspace
formats: live component canvas · token editing · shadcn CLI install · MCP server
topics: [design-tokens, components, color]
verdict: niche
agent: [mcp, cli]
pricing: freemium
licence: Commercial product with a free plan, Pro listed at $15 a month billed yearly or $19 monthly at review. No open-source licence was found for the service.
licence_class: proprietary-paid
reviewed: 2026-12-07
status: active
related: [particles-ui, tokens-studio, shadcn-ui]
---
[← Atlas](../site/home.md) · Topics: [design-tokens](../topics/design-tokens.md), [components](../topics/components.md), [color](../topics/color.md)

# shadcn Design DS Manager

## What it is

shadcn Design DS Manager is a visual editor for a shadcn/ui design system. You change tokens and see the effect on real components in a live canvas, then install the result into a project with the shadcn CLI. An agent can connect over MCP and make the same adjustments programmatically.

## When to open it

- When a shadcn/ui project has tokens scattered across CSS variables and you want to see the whole system at once.
- When you need to try a palette or radius change against tables, dialogs and charts before committing.
- When an agent edits theme tokens and a person wants to review the visual result without rebuilding.

## Most useful

- The live canvas: token edits are judged on components, not swatches.
- One-command installation into the project, so the editor is a scratchpad rather than a new source of truth.
- MCP access on top of the same canvas, which lets an agent propose a theme and a person approve it.

## Using it with agents

The MCP server is the agent channel, and the shadcn CLI is how changes land in the repository. The agent can change tokens but still leaves the code in your repo, which keeps the diff reviewable.

## Watch out for

- It only makes sense for shadcn/ui; other component systems are out of scope.
- The service is commercial and the free plan is limited.
- No open-source licence was found, so the editor itself is not something you can self-host.

## Reusable ideas

- Edit tokens against a real component canvas instead of abstract swatches.
- Keep the editor out of the build: export into the repo and review the diff.

## Related

[Particles UI](particles-ui.md), [Tokens Studio](tokens-studio.md), [shadcn/ui](shadcn-ui.md)
