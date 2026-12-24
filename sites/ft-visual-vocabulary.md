---
title: FT Visual Vocabulary
description: "Financial Times chart chooser that maps nine data relationships to 72 chart and graph examples, with a one-line description for each."
url: https://ig.ft.com/visual-vocabulary
type: documentation
formats: chart chooser · category pages · example images · CSV dataset
topics: [data-viz, documentation]
verdict: useful
agent: []
pricing: free
licence: "The repository README says the software is MIT and the content is copyright Financial Times with all rights reserved; GitHub reports no licence file. Treat the charts and text as reference to view and cite, not assets to republish, and check the README before reusing code."
licence_class: mixed
reviewed: 2026-12-24
status: active
related: [from-data-to-viz, dataviz-project, datawrapper, flourish]
---
[← Atlas](../site/home.md) · Topics: [data-viz](../topics/data-viz.md), [documentation](../topics/documentation.md)

# FT Visual Vocabulary

## What it is

Visual Vocabulary is a chart-selection guide from the Financial Times visual journalism team (FT Interactive), subtitled "Designing with data". It starts from the data relationship that matters in a story rather than from a chart name, then shows chart forms that suit it. The page says it is not exhaustive and not a wizard, but a starting point, and credits the Graphic Continuum by Jon Schwabish and Severino Ribecca as inspiration. The CSV behind it lists 72 chart entries across nine categories: Deviation, Correlation, Change v Time, Ranking, Distribution, Part to whole, Magnitude, Spatial and Flow. The repository ft-interactive/visual-vocabulary holds the CSV and example image folders; its last push was in August 2021 at review.

## When to open it

Open it at the start of a data-story or dashboard task, when you know the relationship you want to show but not the chart. It is also a compact teaching aid for data literacy workshops, and a good companion to From Data to Viz when you want a second, category-based view.

## Most useful

- **The nine categories**: click a relationship such as Deviation, Correlation, Change v Time, Ranking, Distribution, Part to whole, Magnitude, Spatial or Flow to see the chart forms in it.
- **One-line descriptions**: each entry in chartTypes.csv carries a name, category, image file and a short explanation of what the chart is good for.
- **Example images**: the repository has an SVG or image folder per chart form, useful for scanning many options side by side.
- **The framing**: the intro is explicit about being a starting point, not an exhaustive list or a wizard.
- **The credit**: it names the Graphic Continuum as its source, which is a good model for citing a framework you adapt.

## Using it with agents

No llms.txt, API or MCP server was documented at review. The live page is a small D3 page driven by a CSV, so an agent can fetch chartTypes.csv from the repository and parse the names, categories and descriptions. There is no runnable chart code here; for code, use a chart library page such as Apache ECharts, Observable Plot or D3.

## Watch out for

- The repository was last pushed in August 2021, so newer chart forms and guidance are not covered.
- The licence is split and GitHub detects no licence file: the README says software is MIT while the content is Financial Times copyright with all rights reserved. Do not republish the charts or images without permission.
- At review, a headless capture of the live page showed the title, intro and attribution, but the category grid had not drawn and a dash in the intro appeared as garbled characters. Use the repository CSV and images as a fallback.
- It is deliberately not a wizard; it does not account for your data size, audience or production constraints.

## Reusable ideas

- Organize chart guidance by the data relationship the reader cares about, not alphabetically by chart name.
- Give every chart form a one-line description and a small thumbnail so a grid stays scannable.
- State the limits ("not exhaustive, not a wizard") so readers know when to look further.
- Credit the framework you adapted, as FT credits the Graphic Continuum.

## Related

[From Data to Viz](from-data-to-viz.md), [Data Viz Project](dataviz-project.md), [Datawrapper](datawrapper.md), [Flourish](flourish.md)
