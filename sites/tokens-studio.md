---
title: Tokens Studio
description: Figma plugin and token platform for authoring, theming, syncing and exporting design tokens in the W3C DTCG format.
url: https://tokens.studio/
type: tool
formats: Figma plugin · DTCG token authoring · theme sets · Git and cloud sync · CLI export · Studio API
topics: [design-tokens, color, components]
verdict: useful
agent: [cli, api]
pricing: freemium
licence: Commercial product. The Figma plugin has a free tier, the Studio plan is free and Team seats are listed at €39 a seat a month billed annually at review. No open-source licence was found for the hosted platform.
licence_class: proprietary-paid
reviewed: 2026-12-07
status: active
related: [design-token-kit, winden-tokens, penpot]
---
[← Atlas](../site/home.md) · Topics: [design-tokens](../topics/design-tokens.md), [color](../topics/color.md), [components](../topics/components.md)

# Tokens Studio

## What it is

Tokens Studio is a Figma plugin with a hosted platform behind it for design tokens. Tokens are authored inside Figma in the W3C DTCG format or the older Tokens Studio format, organised into token sets and themes, then synced to Git or to the Studio platform and exported for code.

## When to open it

- When designers own the token source and engineers need the same values in code without a second spreadsheet.
- When one product needs several themes (brand, light, dark) that share a structure but not values.
- When you are migrating a legacy token JSON file to DTCG and want a tool that understands both.

## Most useful

- DTCG support next to the older format, so a migration can happen set by set.
- Theme sets that point at the same token names, which keeps multi-brand systems from forking.
- Sync through Git or the Studio cloud, so token history lives somewhere reviewable.
- A CLI and a Studio API for pulling tokens into a build, documented separately from the plugin.

## Using it with agents

The CLI and the Studio API are the channels an agent can call to fetch tokens or push changes, and the exported JSON is plain enough for an agent to read directly. No MCP server was documented at review, so an agent integration goes through the CLI or the API rather than a first-party MCP.

## Watch out for

- The plugin is the free part; the collaboration and sync features sit behind the paid Studio and Team plans.
- No open-source licence was found for the hosted platform, so check the terms before depending on it for a client project.
- Figma is a hard requirement for authoring, which rules it out for teams that design elsewhere.

## Reusable ideas

- Keep the token source in the design tool and generate code from it, instead of editing two files by hand.
- Model themes as the same token names with different values, never as separate token sets per brand.
- Publish the token format version next to the export, since DTCG is still moving.

## Related

[Design Token Kit](design-token-kit.md), [Winden Tokens](winden-tokens.md), [Penpot](penpot.md)
