---
title: Boxicons
description: Rounded UI icons with a free core, paid Pro packs and weights, framework packages, an MCP server and a SKILL.md for agents.
url: https://boxicons.com
type: icon-library
formats: icon library · CLI · MCP server · agent skill file
topics: [icons, assets, agents-and-prompts]
verdict: useful
agent: [cli, skill, mcp]
pricing: freemium
licence: "Freemium. The Free Licence (updated 30 November 2026) covers version 4+ Basic and Filled in Regular style at Normal weight plus Brands, for personal and commercial use, and forbids use to train or feed AI models. Pro is $49 a year or $99 lifetime for one seat; Team is $99 a year or $199 lifetime with 3 seats included (up to 100, extra seats $15 a year or $59 one-time), under a proprietary licence"
licence_class: mixed
reviewed: 2026-12-21
status: active
related: [bootstrap-icons, iconsax, hugeicons, iconify, simple-icons]
---
[← Atlas](../site/home.md) · Topics: [icons](../topics/icons.md), [assets](../topics/assets.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Boxicons

## What it is

Boxicons is a long-running icon set that relaunched as a paid Pro tier in February 2026. The repository is `box-icons/boxicons` (about 3,200 stars at review). Version 4 at review lists 2,141 icons, with 1,789 in each of seven packs (Basic, Filled, Stroke, Duotone, Duotone Solid, Duotone Mix, Stroke Duotone), plus 352 brand logos, seven corner styles and five weights. The free tier includes 3,800+ icons (Basic, Filled and Brands in the Regular style), while Pro unlocks every pack, style and weight.

## When to open it

Open it when you want a friendly, rounded UI set with a matching filled twin and brand logos in one family, or when a project already uses the older v2 `bx` classes. Pro makes sense only if you need the stroke or duotone packs, other corner styles or several weights.

## Most useful

- **Framework packages**: `@boxicons/react`, `@boxicons/vue`, `@boxicons/svelte` and `@boxicons/js`, tree-shakeable, with `pack`, `size`, `flip`, `rotate` and `removePadding` props
- **Icon fonts on a CDN**: versioned stylesheets at `cdn.boxicons.com`, with `bx`, `bxf` and `bxl` class prefixes for outline, filled and brands
- **Font helpers**: CSS classes for rotation, flipping, borders, pulled icons and simple animations
- **Figma and Framer plugins**: colour, padding, flip and rotation controls inside the design tool
- **Legacy site**: `v2.boxicons.com` keeps the old catalogue for projects that have not migrated

## Using it with agents

The `@boxicons/core` package includes a `SKILL.md` written for coding assistants. It lists the version, every free icon name, the install commands and naming rules (kebab-case files become PascalCase components, and names that start with a digit get an `Icon` prefix). The interactive `npx @boxicons/cli` offers to copy it into `.cursor/skills/boxicons/`. Other agents can read it from `node_modules/@boxicons/core/SKILL.md`. There is also an MCP server at `https://mcp.boxicons.com/mcp` and agent docs at `docs.boxicons.com`.

## Watch out for

- Two generations live side by side. The npm package `boxicons` (about 240,000 downloads a month) is still v2.1.4 from 2022, with different class names, while the new `@boxicons/*` packages are far less used so far
- Licences changed with version 4: the Free Licence covers Basic, Filled and Brands in the Regular style, while version 3 and earlier stay under the licences they shipped with. The Free Licence forbids using the icons to train or feed AI models and forbids text and data mining
- Pro assets have their own proprietary licence, which limits redistribution and text and data mining. Seats are capped per plan
- The CLI writes your Pro API key into `.npmrc`, so keep that file out of public repositories
- Much of the site pushes sign-up and Pro, so check the free filter when browsing

## Reusable ideas

- Ship a `SKILL.md` with a full name catalogue inside the core package so agents stop guessing icon names
- Encode pack, style and weight in package names so installs stay small and predictable
- Keep the previous major version online at its own subdomain while users migrate
- Give icon-font users helper classes for rotation, flipping and animation, not only glyphs

## Related

[Bootstrap Icons](bootstrap-icons.md), [Iconsax](iconsax.md), [Hugeicons](hugeicons.md), [Iconify](iconify.md), [Simple Icons](simple-icons.md)
