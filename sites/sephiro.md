---
title: Sephiro
description: React and Preact component library whose site is the demo, with 12 themes that recolour every page and one Markdown file per component for agents.
url: https://sephiro.justcallmebryan.com
type: component-library
formats: React and Preact component library · live playgrounds · 12 themes · llms.txt
topics: [components, ai-interfaces, color, inspiration]
verdict: useful
agent: [llms-txt]
pricing: free
licence: The code is source-available under PolyForm Perimeter 1.0.0, which allows use except in a product that competes with it. The catalogue is free to browse.
licence_class: source-available
reviewed: 2026-12-28
status: active
related: [base-ui, shadcn-ui, design-system-checklist]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [ai-interfaces](../topics/ai-interfaces.md), [color](../topics/color.md), [inspiration](../topics/inspiration.md)

# Sephiro

## What it is

Sephiro is a component library for React and Preact built on one set of tokens. Its website shows 263 components and 15 example screens in 13 sections at review, and everything on it is live. The home page opens with a sentence that holds a working light switch and a fan of theme swatches, then a dashboard cut into vertical strips, each in another theme.

## When to open it

Open it when you need to show a large library without a wall of screenshots, or when you want to compare how the same chart, form or agent panel looks under several themes. It is also a good place to look for parts that few libraries carry: approval cards, tool calls, rollout gates, log viewers and readers for JSON, YAML, CSV or patches.

## Most useful

- **The headline is the control.** The switch and the swatches in the first sentence change the whole site, so the promise and the proof are the same object.
- **[Themes](https://sephiro.justcallmebryan.com/themes)**: each of the 12 themes has a light and a dark side, and some change corner radius as well as colour.
- **[Components](https://sephiro.justcallmebryan.com/components)**: one searchable page with every component running, grouped by the job it does and with a count per group.
- **Component pages**: a playground with controls, examples with their code, the API, keyboard and screen reader notes, and usage advice, always in that order.
- **Example screens**: an agent console, a store's finances and class bookings, where pointing at a part shows which component it is.

## Using it with agents

`/llms.txt` names every component by section in under 5 KB and links one file per section, where each component has a one-line purpose and its own Markdown page, such as `/llms/button.md`. `/llms-full.txt` holds everything in one file, close to 1 MB at review, so fetch the single pages instead. Component pages also have a button that copies the page as Markdown. No MCP server or registry was found.

## Watch out for

- PolyForm Perimeter is not an open-source licence. Read its terms before you ship the code in a product.
- The website is published more often than the npm package, so a component marked as new may not be in the version you install. The version number is at the top of the home page.
- The atlas maintainer makes this library, so weigh the verdict with that in mind.

## Reusable ideas

- Put a real control inside the headline and let it change the page the reader is on.
- Cut one screen into strips, one per theme, so a reader compares themes on the same content.
- Show a few large examples per section and list the rest as plain links, instead of giving everything an equal tile.
- Name the parts of an example screen when someone points at them.
- Publish one Markdown page per component, so an agent reads only what it needs.

## Related

[Base UI](base-ui.md), [shadcn/ui](shadcn-ui.md), [Design System Checklist](design-system-checklist.md)
