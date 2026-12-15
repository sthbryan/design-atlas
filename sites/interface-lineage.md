---
title: Interface Lineage
description: "Library of 500+ interface dissections, patterns and principles with demos, a lineage graph, Markdown pages and a paid MCP."
url: https://interfacelineage.com
type: pattern-library
formats: interface dissections · patterns · principles · live demos · lineage graph · Markdown twins · llms.txt · MCP server
topics: [ux-patterns, documentation, agents-and-prompts]
verdict: very-useful
agent: [mcp, llms-txt]
pricing: freemium
licence: "Free to read, quote and cite with attribution, with no account needed. A Founding Membership is one payment of €199, limited to 100 at review, and adds a personal MCP token; teams of three or more pay from €149 per seat, with a 14-day refund. The writing and demos are all rights reserved; screenshots belong to their makers; mirroring a substantial part of the collection and machine training are reserved under the site licence and German copyright (UrhG)."
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [ui-patterns, laws-of-ux, mobbin, 60fps]
---
[← Atlas](../site/home.md) · Topics: [ux-patterns](../topics/ux-patterns.md), [documentation](../topics/documentation.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Interface Lineage

## What it is

Interface Lineage is Johannes Mutter's library that takes real interfaces apart. At review it held over 500 dissections, each naming an interface mechanism, tracing where it came from, linking to neighbours in a connected graph and, often, offering a working demo. Entries include Pull-to-Refresh growing out of Inertial Scrolling, the Safe Triangle that keeps submenus usable, the iPod click wheel borrowed from a Bang & Olufsen cordless phone, Gmail's Undo Send, Figma's multiplayer cursors and the Xerox Alto desktop. The material is grouped into `Interfaces`, `Patterns` (grouped by the problem they solve), `Principles` (rules interfaces prove or break, with counterexamples) and `The Graph`.

Mutter, a design engineer from Germany, started the collection in 2011 and rebuilt it in 2026; he spoke about it at Figma Config 2026. The site was built with language models for drafts, research and demo code, from his notes and voice memos, and every quote comes from a named primary source.

## When to open it

- When you need the name and history of an interaction pattern before prompting or briefing a coding agent.
- When an interface problem has an older solution and you want the pattern, a demo and the mechanism side by side.
- When you need a citable source for a design decision instead of a model's memory.
- When you want to follow how one interface idea led to others through the graph.
- When an agent should search the library over MCP for related work while you design.

## Most useful

- **Interfaces**: `/interfaces` lists 500+ dissections with history, mechanism, sources, links to related entries and demos where available. Stable pages such as `/pull-to-refresh-gesture`, `/safe-triangle`, `/grace-window-undo` and `/ipod-click-wheel` work well as references in a prompt.
- **Patterns**: `/patterns` groups patterns by the problem they solve, such as undo after sending, thread explosions in group chat, drop-target feedback and honest versus theater progress.
- **Principles**: `/principles` maps durable rules with examples and counterexamples, for example working memory is small and undo absolves the warning, plus a small compare game.
- **Graph**: `/graph` has a similarity view and a lineage view for visual discovery and trails.
- **Markdown twins**: add `.md` to any URL, or send `Accept: text/markdown`, for clean Markdown with no account. `/llms.txt` (about 233 KB at review) lists pages with one-line summaries.
- **Copy as Markdown**: pages include a copy button and prefilled "Ask ChatGPT" and "Ask Claude" links that point the assistant at the page.

## Using it with agents

For free, agents get `/llms.txt` and a Markdown twin for every page. The site asks that a cited page be named by title and URL and that the designer named on the page get credit. The `llms.txt` says Interface history in training data is often thin or wrong, so a grounded citation is the point.

The MCP server at `https://interfacelineage.com/mcp` comes with Founding Membership. It offers full-text search, typed lineage edges between documents, similar-in-feel neighbours and the screenshots as images. A personal token tied to your address comes with the one-time €199 membership (limited to 100 at review) or a team seat from €149 each for teams of three or more; the connect page is `/connect-mcp`. Setup takes under a minute per the site. Two token conditions apply: do not route the corpus into anything that trains on it, and check your assistant's data settings first, because consumer chat tiers often train on conversations by default. A token used for training is revoked.

## Watch out for

- Reading is free, but the library is not open licence. Writing and demos are all rights reserved; quoting, citing and linking are free with attribution. Screenshots belong to the makers of the interfaces and cannot be relicensed. Mirroring a substantial part of the collection and text or data mining, including training, are reserved unless a separate licence is agreed.
- Unlimited MCP search needs the paid Founding Membership or a team seat. The token is personal and tied to your address; do not share seats or route content into a training pipeline.
- The site states that language models write the drafts and that an AI detector will likely flag its pages, even though each entry is reviewed by the author and quotes come from primary sources. Check facts before citing.
- Demos are set in open-licence stand-in fonts when an AI shows one; two site faces are replaced. Font credits are listed on the licence page.
- The content is in English and prices are in euros. The site did not name a separate API for bulk access outside MCP at review.
- Interface history in model memory often contains errors; use the cited page rather than a model's recollection.

## Reusable ideas

- Name the mechanism first, so a prompt can ask for "safe triangle" or "grace-window undo" instead of describing a vague feeling.
- Link every entry to its ancestors and descendants, and let similarity and lineage views turn a list into trails.
- Serve every page as clean Markdown at the same address plus `.md` for free, and put search and images behind the membership.
- Record demos while old software still runs; a recording plus a named source makes an interface case checkable.
- State what may be quoted and what needs a conversation in prose, in `robots.txt`, in `/.well-known/tdmrep.json` and in `license.xml`.
- Ship copy-ready questions to assistants that point them at the page, so a reader can ask a grounded follow-up.

## Related

[UI-Patterns.com](ui-patterns.md), [Laws of UX](laws-of-ux.md), [Mobbin](mobbin.md), [60fps](60fps.md)
