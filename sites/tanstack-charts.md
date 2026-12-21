---
title: TanStack Charts
description: Typed, tree-shakable chart grammar for SVG and Canvas, with 189 examples, accessible defaults and a stable 1.0 API.
url: https://tanstack.com/charts/latest
type: js-library
formats: TypeScript chart library · SVG and Canvas · examples catalogue · copyable prompt
topics: [data-viz, components, documentation]
verdict: very-useful
agent: [prompts]
pricing: free
licence: Free and open source. MIT (repo `tanstack/charts`, about 890 stars at review; npm `@tanstack/charts` 1.5.1, MIT).
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [evil-charts, microcharts, d3, ant-design-charts]
---
[← Atlas](../site/home.md) · Topics: [data-viz](../topics/data-viz.md), [components](../topics/components.md), [documentation](../topics/documentation.md)

# TanStack Charts

## What it is

TanStack Charts is a TypeScript chart grammar for building charts from marks, scales, transforms, interactions and motion instead of configuring one preset chart component. It renders to SVG by default, can move dense marks to Canvas through the same definition, and accepts D3-compatible scales and curves. The site listed a stable 1.0 API, 189 examples and a basic React line chart at 32.1 kB gzip in an August 2026 snapshot.

## When to open it

When a dashboard or data product needs charts that are both accessible and fully styled to the product, and a strict TypeScript API that catches invalid chart definitions early. It is also useful when you want to mix chart marks, goals, ranges and annotations on one coordinate system without switching libraries.

## Most useful

- **Chart definitions**: `defineChart` composes marks (`dot`, `lineY`, `areaY`, `ruleY`, `text` and more), scales, axes, grid, tooltips and themes in one object.
- **SVG first, Canvas where needed**: axes, labels, focus and tooltips render as accessible SVG with a live region; one mark can opt into Canvas while the rest stays SVG.
- **D3 interop**: use `d3-scale` and `d3-shape` curves beside built-in scales.
- **Theming**: CSS variables, mark props and custom tooltip content; the site shows Editorial, Product, Terminal and Monokai themes.
- **Examples catalogue**: 189 charts and patterns at review, including shadcn comparisons, boxplots, Sankey, Marimekko, ridgeline, calendars and scrollable timelines.
- **Types tied to data**: field names, domains, focus callbacks and tooltips trace back to the rows passed in.

## Using it with agents

The site offers a "Copy Charts prompt" button and strict TypeScript examples that compile. There is no MCP server or `llms.txt` at review. Give an agent the chart definition pattern, the marks and scales it should use, and ask it to check the result against the examples catalogue and the accessibility label.

## Watch out for

- It is a grammar, not a drop-in chart kit: expect to define marks, scales, axes and tooltips yourself, even for simple charts.
- Version 1 made real API changes; use the migration guide if you tried earlier releases.
- React Native support is marked experimental.
- The 32.1 kB gzip figure is a snapshot for one basic chart, not a promise for every chart.
- Bundle and browser support still depend on how many marks, adapters and interactions you import.

## Reusable ideas

- Describe a chart as data, marks, scales and interaction once, then render it to SVG, Canvas or static output.
- Render accessible SVG and a live region by default, and use Canvas only for marks that need the performance.
- Keep a catalogue of small, working examples for each chart pattern instead of long prose docs.
- Type chart fields from the source rows so tooltips, domains and callbacks share one source of truth.

## Related

[Evil Charts](evil-charts.md), [microcharts](microcharts.md), [D3](d3.md), [Ant Design Charts](ant-design-charts.md)
