---
title: DevDojo
description: Inspiration library of 3,960 real website sections with a public JSON API, plus fonts and design styles.
url: https://devdojo.com/inspiration
type: gallery
formats: section gallery · JSON API · font and style inspiration
topics: [page-sections, navigation, galleries]
verdict: very-useful
agent: [api]
pricing: free
licence: Not stated for the section crops. The gallery is free to browse, its JSON endpoints answer without a key, and every section belongs to the product site it was cut from at review.
licence_class: not-stated
reviewed: 2026-11-30
status: active
related: [uisections, sectionmaster, best-saas-web-designs, footer-design]
---
[← Atlas](../site/home.md) · Topics: [page-sections](../topics/page-sections.md), [navigation](../topics/navigation.md), [galleries](../topics/galleries.md)

# DevDojo

## What it is

The DevDojo inspiration library takes real product websites, cuts each one into its individual sections, and labels what it kept. The home counts Hero 371, Navigation 286, Features 247, How It Works 87, Showcase 127 and more at review. The Footer view reads "288 sections" at review, while the sidebar badge next to it says "Footer 281".

## When to open it

- When you want a footer or a navbar from a product that actually shipped, cropped cleanly, instead of another Tailwind demo block.
- When you are picking a footer density for a specific site type: the section views carry category counts such as SaaS 73, Portfolio 25 and Blog 6 at review.
- When you would rather query the catalogue from a script or an agent than click through a gallery.

## Most useful

- Section types with live counts on the landing view, so you can see how much material exists for the type you need before opening it.
- Category and theme filters on the section views (All, SaaS, Blog, Portfolio and similar, plus Light and Dark), which is how a footer for a blog gets separated from one for a SaaS homepage.
- A JSON API: `/inspiration/api/sections` returned `count` 3,960 with facets and `limit`/`offset` filters at review, and `/inspiration/api/styles` returned 378 styles with mood, font, tech and free-text filters.
- A "Surprise me" button and saved bookmarks for the browsing case, so the gallery is usable without the API.

## Using it with agents

The API is the channel that matters here. `/inspiration/api/sections` accepts `type`, `category`, `theme`, `limit` and `offset`, and the response repeats the applied filters alongside the facets, so an agent can ask for `type=footer` and page through the result deterministically. `/inspiration/api/styles` adds `mood`, `font`, `tech`, `section`, `q` and `sort`. There is no `llms.txt` (it answered 404 at review) and no MCP server, so the endpoints are the whole integration.

## Watch out for

- The counts disagree across the same page: the footer view says 288 sections while its own nav badge says 281 at review. Quote one and say which.
- You get screenshots and categories, not markup. Nothing here is a component you can copy, and no licence is stated for reusing the crops.
- The API is undocumented as a contract. Endpoints answered without a key at review, but nothing on the site promises that will stay true, so wrap calls defensively.

## Reusable ideas

- Cutting a site into labelled sections, instead of storing another full-page screenshot, is what makes a footer comparable to other footers.
- Publishing the same catalogue as a faceted JSON API turns a gallery into a lookup table for agents, at the cost of owning that contract.
- Labelling the crop with the source product ("David AI — Footer") keeps every entry traceable to the live site.

## Related

[UI Sections](uisections.md), [sectionmaster](sectionmaster.md), [Best SaaS Web Designs](best-saas-web-designs.md), [Footer Design](footer-design.md)
