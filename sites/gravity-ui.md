---
title: Gravity UI
description: Yandex open-source design system with a UIKit, charts, graph renderer and AI chat components, plus an agent skill.
url: https://gravity-ui.com
type: design-system
formats: React design system · data viz · graph renderer · AI chat components · agent skill
topics: [components, data-viz, documentation]
verdict: very-useful
agent: [skill, llms-txt]
pricing: free
licence: Open source; the UIKit repo root LICENSE is MIT (Yandex LLC) and Charts states MIT at review. Check each package's repo before shipping, since no single licence was verified for every package.
licence_class: open-source-permissive
reviewed: 2026-12-06
status: active
related: [carbon-design-system, base-ui, radix, tremor]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [data-viz](../topics/data-viz.md), [documentation](../topics/documentation.md)

# Gravity UI

## What it is

Gravity UI is an open-source design system and library ecosystem from Yandex. The homepage lists nine libraries at review: UIKit (1081 base components and tokens), AIKit (React components for AI chats), Charts, a Markdown editor, a Graph renderer, Navigation, Page constructor blocks, DashKit dashboard grids and Date Components. UIKit 8 shipped about a month before this review, with a new List and Menu, responsive layouts and updated themes.

## When to open it

- When you need a complete component system with charts, graphs and dashboards in one ecosystem instead of three separate libraries.
- When you are building admin panels, booking flows or data-heavy services, which is the shape of its examples.
- When an agent will write the UI, since it ships a skill and an llms.txt aimed at that use.

## Most useful

- One token and component contract across UIKit, Charts and AIKit, so a dashboard and its charts theme together.
- A Theme Gallery of ready-made designer themes you can apply in one click, tweak and export.
- The AIKit chat components for streaming, tool calls and message states, which most design systems do not cover.
- Page constructor blocks for landing pages inside the same system.

## Using it with agents

Install the skill with `npx skills add gravity-ui/skills`, which covers package selection, current APIs, icons and token guidance. The site also publishes an llms.txt, and its agent-ready post explains the setup. Your agent can ask for versioned documentation per package instead of guessing API shapes.

## Watch out for

- It is a large ecosystem, so pin the package versions you use and read the UIKit 8 migration notes before upgrading.
- Not every package shares one verified licence, so check the repo of the specific package you install.
- The examples skew towards dense service UI, so landing pages need the Page constructor blocks or your own layout judgment.

## Reusable ideas

- Ship a skill that points the agent at versioned docs per package, so package selection stays current.
- Keep charts and components under one token contract so data screens theme as a unit.
- Offer one-click designer themes as a starting point, then let the user export and own them.

## Related

[Carbon Design System](carbon-design-system.md), [Base UI](base-ui.md), [Radix](radix.md), [Tremor](tremor.md)
