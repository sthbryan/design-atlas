---
title: Bits UI
description: Headless, unstyled, accessible components for Svelte 5, with per-component llms.txt docs and complete Markdown documentation.
url: https://bits-ui.com
type: component-library
formats: Svelte component library · headless primitives · llms.txt docs
topics: [components, accessibility, agents-and-prompts]
verdict: useful
agent: [llms-txt]
pricing: free
licence: Free and open source under MIT at review, with source at huntabyte/bits-ui.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [ark-ui, reka-ui, base-ui, shadcn-ui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [accessibility](../topics/accessibility.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Bits UI

## What it is

A headless component library for Svelte by Huntabyte. Components are flexible, unstyled and accessible primitives meant as the foundation for a custom component library. Bits UI v2 is available at review. The library includes date and time fields, calendars, selects, dialogs, popovers, navigation menus, tabs, toolbars and utilities such as merge props and keyboard detection. Each docs page has a clean Markdown version and its own `llms.txt`.

## When to open it

- When you are building a Svelte 5 app or design system and want accessible behaviour without a lock to a visual style.
- When you need complex widgets such as date ranges, time fields, command menus or rating groups in Svelte.
- When you want an agent to read accurate component docs from Markdown rather than scrape the site.

## Most useful

- **Components**: a broad set at review, including Calendar and Range Calendar, Date Picker, Time Field and Time Range Field, Dialog, Alert Dialog, Combobox, Context Menu, Menubar, Navigation Menu, Pin Input, Rating Group, Select, Tabs, Toggle Group, Toolbar and Tooltip.
- **Utilities and type helpers**: Bits Config, Is Using Keyboard, Merge Props, and helpers such as Without Children.
- **Complete documentation**: a single Markdown file with all general content, components, type helpers and utilities.
- **Per-component `llms.txt`**: a dedicated file for each component and utility, for example `/docs/components/dialog/llms.txt`.

## Using it with agents

The root `llms.txt` links a complete documentation file and per-component `llms.txt` files, all in clean Markdown. No MCP server was found. An agent that targets Svelte can fetch the complete file once, or a single component file when it needs one API, and get setup and props without HTML noise.

## Watch out for

- It is Svelte only, focused on Svelte 5; Svelte 4 projects need an older version or another library.
- It ships no styles: you design and build the visual layer yourself.
- The docs use typed props and snippets that assume some Svelte fluency, so new Svelte users may need the Svelte docs beside it.
- No styled examples or theme are included, unlike libraries that pair primitives with a theme.

## Reusable ideas

- A per-component `llms.txt` file makes documentation easy for an agent to load only what it needs.
- Splitting general docs, component docs, utilities and type helpers keeps a large API readable.
- The v2 badge and linked release notes tell visitors where to find upgrade notes.

## Related

[Ark UI](ark-ui.md), [Reka UI](reka-ui.md), [Base UI](base-ui.md), [shadcn/ui](shadcn-ui.md)
