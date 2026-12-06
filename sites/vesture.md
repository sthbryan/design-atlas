---
title: Vesture
description: Free MIT React library of 85 themeable components with an unusual depth in data components, charts, Gantt and schedulers.
url: https://www.vesture.dev
type: component-library
formats: React components · charts · data grid · Gantt · scheduler
topics: [components, data-viz]
verdict: useful
agent: []
pricing: free
licence: Free forever; the site states a permissive MIT licence for the whole library, with no paywalled tier at review.
licence_class: open-source-permissive
reviewed: 2026-12-06
status: active
related: [shadcn-ui, tremor, base-ui, radix]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [data-viz](../topics/data-viz.md)

# Vesture

## What it is

Vesture is a free React component library of 85 components built on one design-token contract, with zero runtime CSS and strict TypeScript. Its centre of gravity is data UI: data grids, filter bars, org charts, schedulers, Gantt-style timelines, query builders and a full chart set. Version 0.8.0, the latest at review, added seven charts (scatter, radar, waterfall, candlestick, Sankey, calendar heatmap, geo map) plus a draggable dashboard grid and virtual lists.

## When to open it

- When your product needs data-dense components (grids, schedulers, filter bars) that most component libraries leave out.
- When you want charts and components to share one theming contract instead of two.
- When the budget for a component library is zero but the accessibility bar is not, since it claims WCAG AA by default.

## Most useful

- The chart catalogue in one install, including candlestick, Sankey and geo map, which are rarely free in one package.
- Data components such as the scheduler, query builder, filter bar and virtual list for huge datasets.
- One token contract across all 85 components, so theming is a single change.

## Using it with agents

No MCP server, llms.txt, CLI or skill was verified at review. The docs include a component assistant on the site, and every component has a live demo with its props, so an agent can work from the docs once you point it there.

## Watch out for

- It is a younger library (v0.8.0 at review), so expect API movement and read the changelog before upgrading.
- Zero runtime CSS means theming lives in tokens, which is a different workflow if you are used to utility classes per component.
- With no agent channels verified, check the docs yourself rather than letting an agent guess prop names.

## Reusable ideas

- Group a library around data components first, since that is the gap most libraries leave.
- One token contract for charts and components keeps data screens visually coherent.
- Ship every component with a live demo beside its props, so it can be judged without installing it.

## Related

[shadcn/ui](shadcn-ui.md), [Tremor](tremor.md), [Base UI](base-ui.md), [Radix](radix.md)
