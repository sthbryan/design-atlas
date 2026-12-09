---
title: Winden Tokens
description: Free MIT Figma token manager with spreadsheet and graph views, plus palette and scale generation.
url: https://windentokens.com/
type: tool
formats: Figma plugin · spreadsheet editing · dependency graph · palette and scale generation · local MCP server
topics: [design-tokens, color]
verdict: useful
agent: [mcp]
pricing: free
licence: MIT, stated in the GitHub repository.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [tokens-studio, design-token-kit, huetone]
---
[← Atlas](../site/home.md) · Topics: [design-tokens](../topics/design-tokens.md), [color](../topics/color.md)

# Winden Tokens

## What it is

Winden Tokens is a free Figma plugin for editing design tokens, distributed as MIT source. It shows tokens as a spreadsheet and as a dependency graph, generates palettes and type or spacing scales, and can expose the token data to a local MCP server so an agent can read it.

## When to open it

- When a Figma variable set has grown past what the variables panel can edit comfortably.
- When you need to see which tokens reference which before renaming or deleting one.
- When you want to generate a colour scale or a spacing ramp from a single seed value.

## Most useful

- The spreadsheet view for bulk edits, which is faster than a property panel for many rows.
- The graph view for finding orphans and dependency chains before a rename.
- Scale and palette generation that writes back into the same token set.

## Using it with agents

The project documents a local MCP server, so an agent can query tokens and their references instead of reading a screenshot of Figma. That is a local process, so it only works while the plugin is running.

## Watch out for

- It is a plugin, so Figma is required and the token source stays in Figma variables.
- A local MCP bridge is more setup than a hosted server; expect to run it yourself.
- Free and MIT, but the project is young, so check the issue tracker before depending on it for a large system.

## Reusable ideas

- Show tokens as a graph, not only a list, so reference chains are visible before a rename.
- Generate scales from one seed value rather than typing every step.

## Related

[Tokens Studio](tokens-studio.md), [Design Token Kit](design-token-kit.md), [Huetone](huetone.md)
