---
title: StyleMoth
description: "Library of 660+ website design systems turned into DESIGN.md, tokens, CSS and Tailwind files, with an MCP server for agents."
url: https://stylemoth.com
type: style-library
formats: style library · DESIGN.md · JSON tokens · CSS variables · Tailwind v4 theme · starter prompts · MCP server
topics: [design-md, design-tokens, agents-and-prompts]
verdict: useful
agent: [mcp, prompts]
pricing: freemium
licence: "Terms effective 24 November 2026: you may use and adapt the guidance, tokens, styles and files for personal, business and client projects, and include adapted material in a finished client project. You may not resell, publish or redistribute the library or its downloads as a standalone product, competing collection or public mirror. Referenced logos, screenshots, fonts and trademarks are not granted. StyleMoth calls each system independent and not an official brand library, and says brand owners can ask for corrections or removal."
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [refero-styles, designmd-store, designmd-supply]
---
[← Atlas](../site/home.md) · Topics: [design-md](../topics/design-md.md), [design-tokens](../topics/design-tokens.md), [agents-and-prompts](../topics/agents-and-prompts.md)


# StyleMoth

## What it is

StyleMoth publishes design systems studied from real public websites. At review the home page said 660+ design systems, browsable by site (Cursor, Wise, ElevenLabs, Raycast, Linear, Supabase and others) and by industry such as Productivity, Finance, AI, Infrastructure, Commerce and SaaS. Each reference turns the source site into a package of rules and files: a DESIGN.md guide, JSON tokens, plain CSS variables, a Tailwind v4 theme, starter prompts and a short page breakdown. The site describes the work as studying public CSS and layout and rebuilding the rules, not copying the source code.

## When to open it

- When you want your coding agent to follow a clear set of design rules from a real site instead of inventing a palette and type scale.
- When you need tokens, CSS or a Tailwind theme you can drop into an existing project, not only screenshots.
- When you are restyling a section and want to keep the type and spacing your project already uses.

## Most useful

- **Reference tabs**: Overview, Design tokens, DESIGN.md, CSS, Use with AI and Page Breakdown.
- **Files in each reference**: `DESIGN.md` (direction, composition, component states, accessibility, shipping checklist), `reference.css`, `reference.tailwind.css`, `tokens.json` (colour aliases, dimensions, typography, interaction values, provenance), `CODEX-PROMPT.txt`, `AI-PROMPTS.json` (start from scratch, use supplied content, restyle) and `README.md`. A zip bundle downloads them together.
- **Metadata on each page**: snapshot date, source viewport (desktop 1440 x 900 and mobile 390 px in the sample checked), reference theme, build profile and interaction coverage.
- **Free tier**: 15 selected systems with their tokens, CSS, Tailwind, DESIGN.md and prompts, plus previews of every website in the library.
- **MCP page**: setup commands for Claude Code, Codex and Cursor, a list of optional design skills that pair with it, and ready-made prompts for research, building, restyling and review.

## Using it with agents

MCP is part of Pro. The remote endpoint is `https://stylemoth.com/api/mcp` with bearer authentication; the Claude Code command shown at review is `claude mcp add --transport http stylemoth "https://stylemoth.com/api/mcp" --header "Authorization: Bearer $STYLEMOTH_API_KEY"`. Codex, Cursor and any other client that supports remote MCP with bearer auth are covered. Without Pro, an agent can still read downloaded DESIGN.md, tokens and CSS files or the prompts on the site. No `llms.txt` was found at review (404).

## Watch out for

- Pro costs $9.99 a month or $59 a year at review (the launch offer of $19.99 for the first year ended 1 December 2026). The home page showed a "Pro Lifetime" sale banner at review, while the pricing FAQ and terms say lifetime is no longer offered for new purchases.
- Systems are independent reconstructions from public sites, not official brand systems. Blend them with your own brand and content instead of copying a whole look.
- Redistribution is restricted: do not publish the files as a collection or share your access key. Logos, fonts and images from the source sites stay with their owners.
- Snapshots go stale: each reference records a date and viewport, and the source website can change after it.
- Dashboard kits and Figma files are not part of Pro at review.

## Reusable ideas

- Ship each design reference as a bundle (guide, tokens, CSS, Tailwind theme, prompts, README) instead of one text file.
- Record snapshot date, viewport and provenance on the page so readers know what the rules describe.
- Offer three prompt workflows (from scratch, with supplied content, restyle) beside each system.

## Related

[Refero Styles](refero-styles.md), [Design.md Store](designmd-store.md), [designmd.supply](designmd-supply.md)
