---
title: HyperUI
description: Free MIT copy-paste Tailwind v4 snippets checked for keyboard, RTL and dark mode, with llms.txt, MCP and six templates.
url: https://www.hyperui.dev
type: component-library
formats: copy-paste Tailwind CSS snippet collection with MCP server and small browser tools
topics: [components, landing-pages, footers, cta]
verdict: useful
agent: [llms-txt, mcp]
pricing: free
licence: free; MIT (repo `markmead/hyperui`, about 12.3k GitHub stars at review); no paid tier
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [meraki-ui, uiverse, flowbite, preline]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [landing-pages](../topics/landing-pages.md), [footers](../topics/footers.md), [cta](../topics/cta.md)

# HyperUI

## What it is

HyperUI is Mark Mead's collection of free Tailwind CSS v4 snippets, and there is nothing to install: you copy the HTML. The site (built with Astro) groups them into application and marketing components plus a neobrutalism set, with light and dark versions of most snippets, and says the components are checked for keyboard use, right-to-left layouts and dark mode. At review it listed 36 application components, 21 marketing categories and six full-page templates, including an analytics dashboard, portfolio, SaaS landing page, storefront and support inbox; the site is clear the templates are not production-ready.

## When to open it

Open it when you want clean, framework-free Tailwind markup for a marketing page or admin screen and will add behaviour yourself. The neobrutalism set is handy when a project wants that thick-border, hard-shadow style without designing it from scratch.

## Most useful

- **Marketing sections**: headers, footers, pricing, CTAs and product cards that paste straight into a landing page
- **Application pieces**: tables, pagination, steps, stats and chart layouts for dashboards
- **Neobrutalism set**: buttons, cards, inputs, alerts and progress bars in one consistent style
- **Tools**: a beta dark-mode generator that adds `dark:` variants to pasted Tailwind HTML, and a typography mapper from design-handoff pixel values to Tailwind classes

## Using it with agents

The site publishes `llms.txt` and `llms-full.txt`, and component pages have Markdown twins with the full HTML for every variant. Agents can also use the MCP server at `https://hyperui.dev/mcp`, which offers `search_components` and `get_component`. With no build step or JavaScript, the plain HTML is easy for a model to adapt. A sister site, HyperUX (`js.hyperui.dev`), is an experimental set of Alpine.js interaction patterns (dialog, combobox, command palette, dropdown).

## Watch out for

- Snippets are static markup; menus, modals and accordions often rely on `<details>` or need your own JavaScript
- The tools are small side projects; check they still work before relying on them in a build
- Everything depends on one maintainer

## Reusable ideas

- Ship a dark version next to each light snippet instead of relying on users to write `dark:` classes
- Present full-page templates honestly as starting points that still need content, logic and accessibility work
- Add a style-specific set (like neobrutalism) to a general library to give it a clear visual direction

## Related

[Meraki UI](meraki-ui.md), [Uiverse](uiverse.md), [Flowbite](flowbite.md), [Preline UI](preline.md)
