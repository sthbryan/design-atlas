---
title: RAWGraphs
description: Free open-source web tool that turns tabular data into vector charts such as Sankey, treemap and beeswarm.
url: https://rawgraphs.io/
type: tool
formats: browser app · visual chart models · SVG, PNG and JPG export · project files · open-source core libraries
topics: [data-viz]
verdict: useful
agent: []
pricing: free
licence: Free and open source at review. The app and core repositories are on GitHub, and the app footer names the Apache License 2.0.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [datawrapper, flourish, observable-plot, from-data-to-viz]
---
[← Atlas](../site/home.md) · Topics: [data-viz](../topics/data-viz.md)

# RAWGraphs

## What it is

RAWGraphs is an open-source web app for making custom vector charts from tabular data, led by the DensityDesign Research Lab at Politecnico di Milano with partners. It is designed as a link between spreadsheets and vector editors. At review the site listed almost 30 visual models for quantities, hierarchies and time series, and the news page showed version 2.1.1 in October 2026. Data is processed only in the browser, and results export as SVG, PNG or JPG, or as a project file to resume later.

## When to open it

When you need a chart that is hard to make in a spreadsheet, such as a Sankey, treemap, sunburst, alluvial diagram, beeswarm or violin plot, and you want a vector file to refine in Figma, Illustrator or Inkscape. It also fits work with sensitive data because nothing is uploaded.

## Most useful

- **Chart models**: almost 30 at review, from common bars and lines to less common hierarchy and flow charts.
- **Inputs**: paste or upload CSV, TSV, DSV or JSON, from a URL, SPARQL, samples or a saved project.
- **Outputs**: SVG, PNG and JPG, plus `.rawgraphs` project files.
- **Browser-only processing**: data stays on the device at review.
- **Learning pages and gallery**: tutorials and examples made with the tool.
- **Open-source core**: `rawgraphs-core` and chart packages on GitHub for developers.

## Using it with agents

No MCP server, `llms.txt` or HTTP API was verified at review. The app is interactive, so an agent can recommend a chart model and prepare the data, but a person must use the editor and export. Developers can use the open-source core and chart packages from code.

## Watch out for

- Outputs are static vector or raster images, not live dashboards or interactive charts.
- Styling options inside the app are limited; the intended workflow is to finish the SVG in a vector editor.
- The app and core repositories carry the open licence, but check any third-party chart package separately.
- The 2.1 release is recent; older tutorials may show the previous interface.

## Reusable ideas

- Link spreadsheets to vector editors instead of rebuilding a chart tool.
- Process data in the browser and say so where users may worry about privacy.
- Save a project file next to the export so the chart can be edited later.
- Keep chart models modular so users take only the ones they need.

## Related

[Datawrapper](datawrapper.md), [Flourish](flourish.md), [Observable Plot](observable-plot.md), [From Data to Viz](from-data-to-viz.md)
