---
title: shadcn.io
description: 100 CTA blocks for React, Vue, Svelte and Solid with semantic tokens and CSS motion, plus an MCP server on Pro.
url: https://www.shadcn.io/cta-block
type: component-library
formats: CTA blocks · shadcn registry · MCP server
topics: [page-sections, components, landing-pages]
verdict: useful
agent: [mcp]
pricing: freemium
licence: Previews are free; block code is Pro (Individual 389 dollars a year, lifetime 899 at review) with a paid licence that allows use in end products but forbids redistribution on its own or in a UI kit or template.
licence_class: proprietary-paid
reviewed: 2026-12-06
status: active
related: [shadcn-ui, cta-gallery, hyperui, aceternity-ui]
---
[← Atlas](../site/home.md) · Topics: [page-sections](../topics/page-sections.md), [components](../topics/components.md), [landing-pages](../topics/landing-pages.md)

# shadcn.io

## What it is

shadcn.io is a block library for shadcn-style stacks, and its CTA collection holds 100 blocks covering sign-up prompts, email capture, urgency, social proof and pricing offers, for React (Base UI, React Aria, Ark UI, Radix UI, UI SDK), Vue, Svelte and Solid. Every block is Pro: previews are free, while code, install commands and the MCP server unlock with a plan. Blocks use semantic tokens only, never palette colours, so they follow your preset, radius and dark mode, and their motion is CSS that stands still under reduced motion.

## When to open it

- When a CTA section needs to be installable code across several frameworks, not a screenshot.
- When theming must survive: semantic tokens mean the block follows your preset.
- When your agent should install the block, since the Pro MCP server searches and installs blocks.

## Most useful

- 100 CTA blocks is deep enough to cover the common conversion patterns in one place.
- Multi-framework support from the same catalogue, so a design can be shared across stacks.
- Semantic tokens only, which keeps blocks on-brand without edits.
- An MCP server (22 tools) that lets an agent search, read and install blocks.

## Using it with agents

With Pro, the MCP server runs from a personal URL and lets your agent search_blocks for a CTA block, read it with get_block and install it on your stack. The site also offers a prompt-based install flow for agents without MCP.

## Watch out for

- All block code is Pro, and the Individual licence covers personal and non-commercial projects only; client work and SaaS need Team or Organization.
- No redistribution: installed blocks cannot be resold on their own or inside a kit or template.
- Check the licence page before letting an agent install blocks into a commercial product.

## Reusable ideas

- Build blocks with semantic tokens only, so they inherit theme and dark mode for free.
- Keep motion in CSS and honour reduced motion, so blocks need no animation library.
- Offer previews for everything and code behind a licence, so quality can be judged first.

## Related

[shadcn/ui](shadcn-ui.md), [CTA Gallery](cta-gallery.md), [HyperUI](hyperui.md), [Aceternity UI](aceternity-ui.md)
