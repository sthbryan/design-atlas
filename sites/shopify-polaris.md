---
title: Shopify Polaris
description: "Shopify's Polaris design system and web components for UI inside the Shopify admin, checkout, POS and customer accounts."
url: https://shopify.dev/docs/api/polaris
type: design-system
formats: component library · web components · React package · app extension surfaces · analytics web components
topics: [components, documentation]
verdict: useful
agent: []
pricing: free
licence: "MIT for the Polaris code: the LICENSE.md in Shopify's Polaris repository has the MIT text and the npm package @shopify/polaris (13.9.5 at review) points to that file. The docs are free to read. Shopify brand marks and the platform API and partner terms apply to apps built on Shopify."
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [shopify-docs, atlassian-design, carbon-design-system, primer]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [documentation](../topics/documentation.md)


# Shopify Polaris

## What it is

Polaris is Shopify's design system and UI framework for apps that run inside Shopify. At review, the docs describe it as Shopify's unified UI framework built on web components and say that every app surface uses it: App Home, admin UI extensions, checkout UI extensions, customer account UI extensions, Point of Sale UI extensions and analytics web components. Each surface has its own extension API and its own subset of Polaris components.

## When to open it

- When your app's screens must look and behave like the Shopify admin.
- When you build a UI extension and need the components available on that surface, not on every surface.
- When you design a large admin product and want a worked example of one system spread across embedded surfaces.

## Most useful

- **Surface-by-surface docs**: admin, checkout, customer accounts and POS each have their own docs and their own list of available Polaris web components.
- **Two ways to build App Home**: an iframe page with App Bridge and Polaris, or a Preact-based UI extension.
- **Web components reference**: layouts, icons and event handling on the page surface.
- **Analytics web components**: metric cards and metric bars that render store data through ShopifyQL.
- **React package**: `@shopify/polaris`, described on npm at review (13.9.5) as Shopify's admin product component library.

## Using it with agents

No public MCP server, CLI or `llms.txt` for the Polaris docs was found at review; the `/llms.txt` path returned an empty response. The docs pages offer a "Copy MD" action that gives a markdown version of the reference, and the sidebar links pages for Shopify AI Toolkit and Shopify MCP. Check whether those cover the surface you use before you rely on them. An agent with browser access can read the pages and copy the markdown.

## Watch out for

- Polaris is made for Shopify's admin surfaces. Its patterns fit an embedded app; on a public marketing site most of them do not apply.
- Extension surfaces differ: a component available in admin may not exist in checkout, customer accounts or POS.
- The system moved to web components. Older tutorials and model answers often describe the React-only setup and may not match the current docs.
- The MIT licence covers the code. Shopify brand marks, screenshots and the API terms and partner agreement are separate.

## Reusable ideas

- Document each component set per surface and say plainly which components exist on each one.
- Publish a markdown copy of each docs page so people and agents can reuse the same text.
- Ship analytics components that take data in the platform's own query language instead of hand-built chart code.

## Related

[Shopify Developer Docs](shopify-docs.md), [Atlassian Design](atlassian-design.md), [Carbon Design System](carbon-design-system.md), [Primer](primer.md)
