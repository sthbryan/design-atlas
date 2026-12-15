---
title: Reka UI
description: "Unstyled, accessible Vue primitives: 40+ components, WAI-ARIA behaviour, keyboard and RTL support; free, open source, MIT."
url: https://reka-ui.com
type: component-library
formats: Vue component library · headless primitives · styled examples · llms.txt
topics: [components, accessibility]
verdict: useful
agent: [llms-txt]
pricing: free
licence: Free and open source under MIT at review, with source at unovue/reka-ui and funding through GitHub sponsors and Open Collective.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [ark-ui, bits-ui, nuxt-ui, base-ui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [accessibility](../topics/accessibility.md)

# Reka UI

## What it is

An open-source library of unstyled, accessible Vue components, formerly known as Radix Vue, maintained by Unovue. At review it ships 40+ primitive components, version v2.12.0, with WAI-ARIA compliance, keyboard navigation, focus management, screen reader support and RTL, locale and numbering-system support. Components are built as composable primitives, so the same root and item pattern is used across the library. The site also carries styled examples and a showcase of projects built with it.

## When to open it

- When you build a Vue app or design system and need accessible behaviour without a fixed visual style.
- When you want a component that handles focus, keyboard and ARIA details, such as dialog, combobox, calendar or navigation menu.
- When you need the docs as Markdown for an agent building Vue components.

## Most useful

- **Primitives**: 40+ components at review, including Accordion, Alert Dialog, Combobox, Context Menu, Dialog, Hover Card, Navigation Menu, Pagination, Popover, Scroll Area, Tabs, Toast, Toolbar and Tree.
- **Utilities**: Config Provider, Focus Scope, Presence, Primitive, Roving Focus, Slot and Visually Hidden, plus composables.
- **Examples**: fully styled examples for each component, from checkbox groups to date pickers.
- **Releases**: v2.12 at review added Carousel, Slider Area and Vapor.

## Using it with agents

The site publishes `llms.txt` with a table of contents and links to Markdown versions of every docs page (append `.md`). There is no MCP server listed. An agent can fetch the Markdown page for a component and get its API, examples and accessibility notes without parsing HTML.

## Watch out for

- It is Vue only; React, Svelte and Solid projects need another library.
- It is unstyled: accessibility is included, visual design and tokens are yours to build.
- The project is sponsor funded, so releases follow maintainer availability; check the changelog before upgrading.
- v2.12 is recent at review, so confirm the components you need are stable in your version.

## Reusable ideas

- Naming components after their role (Dialog, Navigation Menu, Tree) and keeping behaviour separate from style lets one primitive serve many brands.
- Publishing Markdown twins of every docs page makes a component library easy for agents to read.
- Keeping a showcase and styled examples beside the headless docs shows what the primitives can become.

## Related

[Ark UI](ark-ui.md), [Bits UI](bits-ui.md), [Nuxt UI](nuxt-ui.md), [Base UI](base-ui.md)
