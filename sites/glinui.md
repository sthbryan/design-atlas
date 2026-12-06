---
title: Glin UI
description: MIT React library of 142 accessible components with 8 surface variants, OKLCH tokens, a CLI and a Copy for AI prompt on every page.
url: https://glinui.com
type: component-library
formats: React components · CLI · OKLCH design tokens · llms.txt
topics: [components, color]
verdict: useful
agent: [cli, llms-txt]
pricing: free
licence: MIT for the whole library at review, with no paid tiers; third-party adapted code keeps its own attribution in the repo notices.
licence_class: open-source-permissive
reviewed: 2026-12-06
status: active
related: [shadcn-ui, radix, magic-ui, base-ui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [color](../topics/color.md)

# Glin UI

## What it is

Glin UI is a free MIT React component library of 142 accessible components built on Radix primitives, with Tailwind 3 and Tailwind 4 entries. Its distinguishing idea is surface variants: every component renders in 8 variants (glinr, solid, plain, soft, outline, ghost, gradient, glass) on top of 6 base colours in OKLCH tokens, for both light and dark themes.

## When to open it

- When you want shadcn-style ownership (copy the source) with a token system and surface variants included.
- When several visual treatments of the same component need to coexist without forking it.
- When an agent will do the installing, since every page carries a Copy for AI prompt, Markdown pages, an llms.txt and an llms-full.txt.

## Most useful

- 8 surface variants per component, which covers most restyling without custom CSS.
- OKLCH tokens with live CSS variables, so the palette can be read and flipped in the browser.
- A CLI (`npx glinui init`, then `add <component>`) that copies source into your repo.
- Free motion components (border beam, marquee, shimmer) with reduced motion handling.

## Using it with agents

Each component page offers Copy for AI (install path, import and token rules on the clipboard) and a plain Markdown page, and the library ships llms.txt plus llms-full.txt. An agent can therefore install a component by reading one Markdown file instead of the whole site.

## Watch out for

- It is smaller than shadcn/ui, so check that the specific component you need exists before committing.
- Some adapted code in the library keeps third-party attribution, so read the repo notices before shipping.
- The variant system is opinionated, so a product with an existing visual language may only use a subset.

## Reusable ideas

- One component, several surfaces: encode the treatment as a variant prop instead of separate components.
- Put the install prompt on every component page, so agent use needs no hunting.
- Ship a Markdown twin per component so agents read one file, not a rendered page.

## Related

[shadcn/ui](shadcn-ui.md), [Radix](radix.md), [Magic UI](magic-ui.md), [Base UI](base-ui.md)
