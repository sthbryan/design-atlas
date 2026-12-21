---
title: Best SaaS Web Designs
description: Free, no-login catalogue of 553 SaaS sites with per-section crops, detected stack and palette, plus a free read-only MCP server.
url: https://bestsaaswebdesigns.com
type: gallery
formats: inspiration gallery (screenshots, section crops) · footer gallery · MCP server · llms.txt · Markdown twin
topics: [landing-pages, galleries, page-sections]
verdict: useful
agent: [llms-txt, mcp]
pricing: free
licence: Free with no login, with a sponsor slot in the grid. The terms say screenshots and brands belong to their owners, the site owns its own layout, code and text, and scraping it or redistributing its content as your own product is not allowed
licence_class: proprietary-free
reviewed: 2026-11-28
status: active
related: [saaspo, saas-landing-page, supahero, saasframe, footer-design]
---
[← Atlas](../site/home.md) · Topics: [landing-pages](../topics/landing-pages.md), [galleries](../topics/galleries.md), [page-sections](../topics/page-sections.md)

# Best SaaS Web Designs

## What it is

Best SaaS Web Designs is a catalogue of SaaS company websites where each entry is split into parts. You get full-page desktop and mobile captures, the social preview image, and separate crops of the hero, features, pricing, testimonials, FAQ, logo cloud, footer and other sections. Each entry also lists the detected tech stack, fonts and a five-colour palette. The homepage showed 553 sites in 11 categories at review, up from 393 in September 2026. The site says entries are picked from Product Hunt, the YC directory and similar sources. The operator is not named beyond the brand.

## When to open it

When you are working on one section and want many real versions side by side, or when you need to check how a SaaS page reflows on mobile. The [footer gallery](https://bestsaaswebdesigns.com/sections/footers) is the strongest of the section hubs: 553 footers at review, each with the palette, fonts and stack it shipped with.

## Most useful

- **17 section hubs** at `/sections/[slug]`, each with a short editorial intro, notes on what to look for and a FAQ; footers, heroes, pricing, FAQs, logo clouds and OG images among them
- **Mobile and OG views** for every entry, next to the desktop capture
- **13 stack hubs** (Next.js, React, Tailwind CSS, Framer, Webflow, Vue, Nuxt, Astro, Svelte, Gatsby, Remix, WordPress, CSS-in-JS) and four style hubs (dark, light, colourful, minimal)
- **Palette extraction** on each site page, handy for picking up a colour direction quickly
- **Glossary** of 109 design terms at review, each with definition, anatomy, variants and crops from the catalogue
- **Saved sites** stored in your browser, so no account is needed

## Using it with agents

Two routes. The free [MCP server](https://bestsaaswebdesigns.com/mcp) at `mcp.bestsaaswebdesigns.com/mcp` is Streamable HTTP, needs no sign-in or key, is read-only and allows 30 requests a minute per IP at review. Its four tools are `list_filters`, `search_sites` (by query, category, section, style, stack, font or hex colour), `list_site_links` and `get_site`; results carry URLs, categories, style, stack, palette, fonts and captured sections, but no screenshots. The catalogues also publish `llms.txt`, `llms-full.txt`, `index.md` and `sitemap.xml`, which explain the URL scheme and give per-hub counts. Either way the pictures still need a person or a vision model to review.

## Watch out for

- Counts disagree across its own pages: 553 on the homepage and MCP page, 540 in the `llms.txt` dated 2026-11-15, 398+ in the terms footer at review
- Stack, palette and category data is detected automatically and the terms do not guarantee it is accurate
- The comparison pages against Saaspo, Supahero and others are written by this site
- The calculators (LTV, ROI) and blog are traffic content with little to do with design
- Sponsored cards sit in the same grid as editorial entries, marked with a tag and `rel="sponsored"`

## Reusable ideas

- Store each reference as a kit: full page, mobile, OG image and section crops together
- Give every section hub a short "what to look for" note so it teaches, not just lists
- Publish a dated Markdown snapshot of your catalogue counts for agents and crawlers
- Expose a read-only MCP tool over the same catalogue instead of a second export

## Related

[Saaspo](saaspo.md), [SaaS Landing Page](saas-landing-page.md), [Supahero](supahero.md), [SaaSFrame](saasframe.md), [Footer Design](footer-design.md)
