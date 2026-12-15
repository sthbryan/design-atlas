---
title: AppShot Gallery
description: 828 real App Store listing screenshot sets and icons, filterable by genre, style and tone, plus an MCP for search and screenshot generation.
url: https://appshot.gallery
type: gallery
formats: inspiration gallery · assets · MCP server
topics: [inspiration, assets]
verdict: niche
agent: [mcp]
pricing: freemium
licence: Not stated (free to browse; includes sponsored listings and a "buy me a coffee"-style donation link)
licence_class: not-stated
reviewed: 2026-12-15
status: active
related: [minimal-gallery, designeer, 3dicons]
---
[← Atlas](../site/home.md) · Topics: [inspiration](../topics/inspiration.md), [assets](../topics/assets.md)

# AppShot Gallery

## What it is

AppShot Gallery is a gallery of App Store listing screenshots: it shows how real apps present their store screenshots, icons and copy, built for anyone designing their own app's store page. At review it listed 828 handpicked apps.

## When to open it

- When you have to design your app's store screenshots and want real examples filtered by genre (fintech, health, productivity, social, etc.).
- When you're looking for a specific visual style for your screenshots (2D, 3D, flat, minimalist, brutalist, cartoon, pixel art, hand-drawn, watercolor, dark mode).
- When you need to calibrate store-copy tone (professional, friendly, creative, casual, serious) against real references.

## Most useful

- Cross filters at review for genre, tone of voice, style, colour and font style.
- Each card shows real screenshots, rating, genre and a direct App Store link; some listings show free-or-paid status.
- A dedicated App Icons section, kept separate from full listing screenshots.
- A separate "Preview" tool at preview.appshot.gallery for reviewing an app's full listing, and a Resources section.
- Lets you submit your own app to the gallery.

## Using it with agents

There is now an MCP server at `https://www.appshot.gallery/mcp` that uses Streamable HTTP. Search of the inspiration catalogue is open without a key; generating screenshot packs needs an Appshot API key in an `Authorization: Bearer` header. With it, an agent can find references, write the copy and generate PNGs and a ZIP pack from your app screens or an App Store URL. You can also use the gallery visually: describe the style, tone and layout of a reference listing to the agent.

## Watch out for

- Mixes organic listings with sponsored placements; worth distinguishing which are genuinely highlighted for quality vs. paid placement.
- Screenshots belong to real apps with their own branding: use them for composition/style reference, not to copy assets or copy verbatim.
- No licence is stated for how the displayed screenshots may be used.
- Screenshot production through the MCP needs an account and API key, and prices are not shown on the MCP page; check before relying on it.

## Reusable ideas

- Splitting the icon gallery from the full-listing screenshot gallery lets you search each asset type separately depending on the stage of work.
- Filtering by "tone of voice" in addition to visual style is unusual and useful for aligning copy and design on a store listing.
- Showing rating and price alongside each screenshot gives business context, not just aesthetic context, to the reference.
- Let the same catalogue feed both a human gallery and an agent endpoint, so the agent picks real references instead of inventing a style.

## Related

[Minimal Gallery](minimal-gallery.md), [Designeer](designeer.md), [3dicons](3dicons.md)
