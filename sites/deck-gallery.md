---
title: Deck.Gallery
description: "Curated gallery of 240+ real presentation decks and 14,000+ slides, with an MCP connector and llms.txt for agents."
url: https://www.deck.gallery
type: gallery
formats: curated presentation deck gallery · slide search · MCP server · ChatGPT plugin · llms.txt · public catalog JSON
topics: [inspiration, agents-and-prompts]
verdict: useful
agent: [mcp, llms-txt, api]
pricing: freemium
licence: "Free browsing shows 6 slides per archived deck; a verified free account also gets today's new deck in full for 24 hours. Pro is $15 a month or $144 a year at review, and Team $20 per seat a month. Terms from Anymo Ltd (updated 21 November 2026) keep rights with the deck holders, allow no bulk copying, mirroring, resale or AI training, and grant no licence to third-party material."
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [slidshift, slidebean, prezi]
---
[← Atlas](../site/home.md) · Topics: [inspiration](../topics/inspiration.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Deck.Gallery

## What it is

Deck.Gallery is a curated library of real presentation decks, run by Anymo Ltd and curated by product designer Muharrem. At review it listed 240+ deck references and 14,000+ searchable slides across five types: pitch decks, brand guidelines, reports, portfolios and talks. Entries include SpaceX's 2016 pitch deck, Linear's 2023 pitch deck, Nike and Tesla impact reports, OpenAI and SPACE10 brand guidelines, and trend reports such as the VML Future 100. Each page credits the brand or creator and shows the first slides as previews; the full deck is split into numbered slides with structure labels.

The decks are useful to study composition, type and data presentation: how a pitch introduces a product in the first five slides, how an annual report handles a large number beside a chart, how a brand guide lays out logo rules or colour grids. Public previews show six slides per archived deck.

## When to open it

- When you are making a pitch deck, brand guidelines, report or portfolio and want to see how real teams order and design their slides.
- When one slide needs a reference, for example pricing, a timeline, a team page or a single big metric.
- When you want an agent in ChatGPT, Claude or another MCP app to search deck outlines and slide structure.
- When you want to study how dense report pages and brand guideline grids handle type and charts.

## Most useful

- **Deck types**: category pages at `/category/pitch/`, `/category/guideline/`, `/category/portfolio/` and `/category/report/`, plus `/slides/` grouped by slide purpose.
- **Entries**: each deck page has its cover, slide previews, description, brand, slide count and original link. Linear, Superlist, Monzo, Zapier, Spotify-related reports and many agency capability decks sit beside big-brand reports.
- **Slide labels**: structure labels and general design principles per slide, which the site exposes to its connector as a reading aid, not as templates.
- **Public data**: `/llms.txt`, `/llms-full.txt` (every published deck with description, brand, slide count and page link), a public catalog at `/api/catalog/decks.json` and `/openapi.json`.
- **Blog and newsletter**: `/blog/` has presentation design articles, and a newsletter announces new decks weekly.

## Using it with agents

The site runs a read-only remote MCP server at `https://mcp.deck.gallery/mcp`. Sign in with a Deck.Gallery account; no token or API key is needed. ChatGPT has a plugin, and Claude, Manus or Kimi accept the server as a custom MCP. It exposes three tools: search decks, get deck (outline, structure labels and links back to each page) and search slides (Pro and Team only). Results are text and links; no slide images are returned.

A free account includes deck search and labels for the first six slides of each deck, with 25 tool calls a day. Pro and Team get 300 tool calls a day, archive outlines and slide search. Each account can open 40 new deck references in 24 hours (120 in 30 days) and 2,000 new slide references in 24 hours (5,000 in 30 days). The `llms.txt` explains the tools, categories, plans and citation rules. It asks agents to cite the canonical `www.deck.gallery` URL of a deck or slide.

## Watch out for

- Only six slides show in public previews. Within an archived deck, the remaining slides are gated; a locked slide's number and title do not describe its contents.
- The MCP returns structure and links only, with no slide images or editable files. Membership grants no licence to third-party material, and the terms forbid bulk copying, mirroring, reselling access and using content to train models.
- Pro is $15 a month or $144 a year at review; Team is $20 per seat a month. Payments are non-refundable except where the law requires. The Claude plugin was listed as coming soon.
- The plan limits are per person and shared across connected apps. Hitting a limit does not reset by reconnecting.
- Some pages, including pricing and terms, answered 403 to plain curl at review while the browser-style fetch worked. A browser-style user agent helps if you script the site.

## Reusable ideas

- Pair a visual gallery with a read-only MCP that returns structure and links, not images, and keep the slide images on the site.
- Give free users a full new deck for 24 hours, then gate the archive with a subscription.
- Tag slides by purpose so a search could answer "find a pricing slide that leads with one number".
- Publish a text catalogue (`llms-full.txt`) and a JSON catalogue that list every item with slide counts and canonical links.
- State usage limits, rights and citation rules inside `llms.txt`, so agents quote them back.

## Related

[Slidshift](slidshift.md), [Slidebean](slidebean.md), [Prezi](prezi.md)
