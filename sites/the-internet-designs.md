---
title: The Internet Designs
description: "Free UI inspiration gallery of designs from X and Pinterest, with masonry browsing, category tabs and colour search."
url: https://theinternetdesigns.com
type: gallery
formats: curated UI design gallery · masonry feed from X and Pinterest · categories, search and colour filter · public Next.js source
topics: [inspiration, landing-pages, ux-patterns]
verdict: useful
agent: []
pricing: free
licence: "Free to browse; no pricing page or site terms were found at review. The public GitHub repository (36 stars at review) carries a proprietary all-rights-reserved licence, and package.json marks it UNLICENSED, so the source is visible but not open source. Posts and media come from X, Pinterest and their creators; check the original creator's rights before reusing any design."
licence_class: proprietary-free
reviewed: 2026-12-15
status: active
related: [refero, appinspo, profiles-gallery]
---
[← Atlas](../site/home.md) · Topics: [inspiration](../topics/inspiration.md), [landing-pages](../topics/landing-pages.md), [ux-patterns](../topics/ux-patterns.md)

# The Internet Designs

## What it is

The Internet Designs is a curated UI and design inspiration gallery that collects posts from X, Pinterest and across the web. Its categories cover Interfaces, Landing page, Mobile apps, Dashboards, Interactions, Product, Typography, 3D, Brand, Logo design and Illustration. The site uses an off-white canvas, a narrow left rail with the logo, search (Cmd K) and a colour wheel button, links for Designs and Websites, items marked "App Screenshots Soon" and "Creators Soon", and a GitHub star link. A horizontal pill bar of categories sits above a four-column masonry grid of rounded cards. The cards show design posts, screenshots, icon sets and motion posters, with creator avatars in the corner and numbered stack badges on multi-image posts. The public repository (Next.js App Router, React 19, Tailwind, Base UI and shadcn, Postgres via Drizzle, Cloudflare R2, Motion) had 36 stars at review.

## When to open it

- When you want fresh UI, graphic and interaction inspiration from X and Pinterest without the noise of the social feeds.
- When studying a clean masonry gallery layout with category pills, minimal chrome and a narrow left rail.
- When searching by keyword or colour palette rather than browsing one platform at a time.
- When building an inspiration site and you want a reference stack.
- When you need examples across interfaces, landing pages, dashboards, icon sets, typography and 3D in one feed.

## Most useful

- The shell stays quiet: an off-white page, a slim left navigation, rounded category pills across the top and a masonry grid that lets the posts carry the colour.
- Categories run across web and mobile plus brand, logo and illustration, so the feed is broader than app-screen libraries.
- Search supports keywords and colour palettes, and the README lists infinite scroll, a creator view, categories, and media served from Cloudflare R2.
- Cards include the creator's avatar and a numbered badge when a post has several images, which hints at depth before opening.
- The public source documents a practical stack for a gallery: Next.js App Router, React 19, Tailwind, Base UI and shadcn, Postgres with Drizzle and Motion.

## Using it with agents

No agent channel was declared at review: there is no `llms.txt`, MCP server, public API or CLI. The repository includes `AGENTS.md`, `CLAUDE.md` and `.agents` files for coding assistants working on the codebase, but the live site exposes no agent interface. An agent can read the HTML or inspect the repository for structure, subject to the repository's proprietary licence.

## Watch out for

- No pricing, about, privacy or terms pages were found at review. Browsing is free, but posts belong to their creators and the site does not grant reuse rights, so check the original creator before using a design.
- The repository is public but the licence is proprietary and all rights reserved, with `package.json` marked UNLICENSED. It is not open source; do not copy the code.
- The App Screenshots and Creators sections were marked "Soon" at review. Use the Designs and Websites areas that are live.
- The feed is hand-curated from other platforms, so posts can disappear if the original is removed and coverage is not systematic.
- Media loads from a separate CDN domain, so feeds can be heavy and may fail behind restrictive networks.

## Reusable ideas

- Use a narrow left rail plus a horizontal row of category pills and a masonry feed for visual browsing.
- Show creator avatars on cards and numbered badges for multi-asset posts.
- Put keyword and colour palette search in the same field.
- Keep the interface neutral (off-white, thin borders, pill filters) so the curated work supplies the colour.
- Keep a stack README and agent instruction files for contributors, and state the licence clearly.

## Related

[Refero](refero.md), [Appinspo](appinspo.md), [Profiles Gallery](profiles-gallery.md)
