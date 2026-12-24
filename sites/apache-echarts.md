---
title: Apache ECharts
description: "Apache charting library for the browser with 20+ chart types, Canvas or SVG rendering, dataset transforms and automatic accessibility descriptions."
url: https://echarts.apache.org/
type: js-library
formats: JavaScript library · Canvas and SVG renderers · option configuration · theme builder · examples gallery
topics: [data-viz, components, documentation]
verdict: very-useful
agent: []
pricing: free
licence: "Apache-2.0. The library is free for commercial use, the npm package echarts is at 6.1.0 at review and the repository is active; keep the licence and notice files when redistributing."
licence_class: open-source-permissive
reviewed: 2026-12-24
status: active
related: [evil-charts, tanstack-charts, observable-plot, d3]
---
[← Atlas](../site/home.md) · Topics: [data-viz](../topics/data-viz.md), [components](../topics/components.md), [documentation](../topics/documentation.md)

# Apache ECharts

## What it is

Apache ECharts is an open-source JavaScript visualization library for the browser, hosted by the Apache Software Foundation. The site announces version 6.1 at review. Its feature list includes more than 20 chart types and a dozen components that can be combined, Canvas or SVG rendering, progressive rendering and stream loading for large datasets (the site claims 10 million data points in real time), and datasets with transforms such as filtering, clustering and regression. It also offers automatic chart descriptions, decal patterns, a theme builder, custom series, extensions, downloadable themes, a cheat sheet and an examples gallery. Documentation covers a handbook, API, chart configuration, changelog, FAQ and a V6 upgrade guide.

## When to open it

Open it when a dashboard or product needs many chart types from one library, when data volume calls for Canvas and incremental rendering, or when you want a permissive licence with built-in description and pattern options for accessibility. The examples and option reference also make it a strong teaching library for declarative chart specs.

## Most useful

- **Chart coverage and renderers**: 20+ chart types and a dozen components, switchable between Canvas and SVG rendering without rewriting the chart logic.
- **Data handling**: datasets with transforms for filtering, clustering and regression, plus progressive rendering and stream loading for large data.
- **Accessibility features**: automatically generated chart descriptions and decal patterns help people with disabilities understand the content, according to the feature list.
- **Design tools**: a theme builder, downloadable themes, custom series and extensions, plus responsive defaults.
- **Docs and examples**: handbook, API, chart configuration, cheat sheet, V6 upgrade guide, changelog and an examples gallery.

## Using it with agents

No llms.txt, MCP server or CLI binary was documented at review; the npm package echarts is at 6.1.0 and has no binary. An agent can install the package, write chart option objects and borrow patterns from the examples gallery, but rendering and visual checks still need a browser or a headless renderer. There is no dedicated agent channel.

## Watch out for

- The full build is large; check the docs for importing only the charts and components you use.
- The 10-million-point figure is the project's claim; measure performance with your own data and rendering mode.
- Automatic descriptions and decals help, but they do not make a chart fully accessible. Add a text summary or data table and test with assistive technology.
- Version 6 has its own upgrade guide; read it before migrating options from v5.
- Canvas content is not exposed as DOM elements; use the SVG renderer when you need inspectable markup.

## Reusable ideas

- Keep a quick start, API reference, configuration guide and cheat sheet in one docs navigation.
- Let people switch Canvas and SVG without changing the chart definition.
- Treat accessible descriptions and decal patterns as first-class configuration options.
- Offer a theme builder alongside default themes so teams can match a product without hand-editing every option.

## Related

[Evil Charts](evil-charts.md), [TanStack Charts](tanstack-charts.md), [Observable Plot](observable-plot.md), [D3](d3.md)
