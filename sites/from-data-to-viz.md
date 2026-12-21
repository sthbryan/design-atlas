---
title: From Data to Viz
description: Decision tree that turns the shape of your data into suitable chart types, with caveats, stories and agent skills.
url: https://www.data-to-viz.com/
type: documentation
formats: chart decision tree · chart and caveat pages · data stories · printable poster · agent skills
topics: [data-viz, documentation]
verdict: very-useful
agent: [skill]
pricing: free
licence: Free to read at review; site code on GitHub is MIT and a printed poster is sold. The skills repository (holtzy/dataviz-skills) had about 250 stars at review.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [dataviz-project, datawrapper, rawgraphs, chartability]
---
[← Atlas](../site/home.md) · Topics: [data-viz](../topics/data-viz.md), [documentation](../topics/documentation.md)

# From Data to Viz

## What it is

From Data to Viz is a chart-choice reference by Yan Holtz and Conor Healy. It classifies common dataset shapes (numeric, categorical, mixed, maps, time series, networks) and leads you through a decision tree to suitable chart types. Each chart page explains what the chart is for, its variations and its common mistakes. The site also has data stories built on real datasets, a caveats gallery and a printable poster. At review it also published AI skills for agents, including a chart roast against 61 caveats and skills for R, Python, D3 and new dataviz projects.

## When to open it

When you know the shape of your data but not the best chart, or when a dashboard looks wrong and you want a name for the mistake. It is also a good first stop before asking an agent to write chart code.

## Most useful

- **Decision tree**: start from the data type and get a shortlist of charts.
- **Chart pages**: purpose, variations, pros and cons, and links to code examples in R.
- **Caveats gallery**: ordering, cut Y axes, pie charts, spaghetti charts, overplotting and more.
- **Data stories**: real datasets worked through as examples.
- **Poster**: the whole tree on one sheet, sold at review.
- **AI skills**: roast, inspiration, ggplot2, Matplotlib, D3.js with React and a project starter at review.

## Using it with agents

The site publishes installable skills for Claude, ChatGPT and coding agents at review, and the repository is public on GitHub. The roast skill checks a finished chart against caveat flashcards. The code skills target ggplot2, Matplotlib and D3.js with React. Download the zip or clone the repo, and tell the agent which library the project uses.

## Watch out for

- Code examples on the chart pages are in R; other languages come from the skills page at review.
- The poster is paid, and the site funds itself through it and workshops.
- Chart advice is general; brand constraints, accessibility and data honesty still need a human decision.
- The skills are separate resources with their own repository; check their licence before redistribution.

## Reusable ideas

- Start from the data shape, not from a chart wish list.
- Pair every chart recommendation with its common caveats.
- Publish the decision tree as a poster so it can sit next to the screen.
- Ship agent skills next to the reference site, not in a separate project.

## Related

[Data Viz Project](dataviz-project.md), [Datawrapper](datawrapper.md), [RAWGraphs](rawgraphs.md), [Chartability](chartability.md)
