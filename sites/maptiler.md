---
title: MapTiler
description: Mapping platform with ready map styles, tiles, SDKs and APIs for web maps, plus an MCP server, llms.txt and CLI tools.
url: https://www.maptiler.com
type: tool
formats: map styles · vector and raster tiles · SDKs · APIs · MCP server · llms.txt · CLI
topics: [data-viz, agents-and-prompts]
verdict: useful
agent: [mcp, llms-txt, api, cli]
pricing: freemium
licence: Free Cloud plan is limited to testing, proof of concept, personal and non-commercial use; Flex costs $30 per month at review. Commercial licence terms are linked from the pricing page.
licence_class: proprietary-paid
reviewed: 2026-12-21
status: active
related: [datawrapper, dataviz-inspiration, flourish, dataviz-project]
---
[← Atlas](../site/home.md) · Topics: [data-viz](../topics/data-viz.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# MapTiler

## What it is

MapTiler is a mapping platform for developers and designers. It provides ready-made vector and raster map styles, global tile data, SDKs for web and mobile, static and geocoding APIs, and data processing and hosting tools. At review it also exposed an MCP server, an `llms.txt` documentation index and a CLI for data uploads.

## When to open it

When a product needs an interactive map that matches its visual system, or when you want to study map typography, label hierarchy and colour themes before building one. It is also useful for prototyping location features, store locators, travel maps or editorial maps without running your own tile server.

## Most useful

- **Map styles**: prebuilt styles such as bright, streets, outdoor, dataviz and 3D terrain, with customisation of colours and fonts.
- **Tiles and data**: vector, raster and WMTS tiles, plus 2D and 3D data support at review.
- **SDKs and APIs**: web and mobile SDKs, static maps, geocoding and other location APIs.
- **Agent tooling**: public MCP server for documentation, API specs, tile schemas and styles; `llms.txt` at docs root; API clients and CLI.
- **Free tier**: prototyping and non-commercial use, with the MapTiler logo on the map at review.

## Using it with agents

Connect the MCP server at `https://docs.maptiler.com/mcp` so an assistant can read current documentation, parameter names and style schemas instead of relying on memory. An API key is still needed for map tiles and APIs. Ask the agent to cite the docs version and test the map with your key before shipping.

## Watch out for

- Free Cloud use is non-commercial; production apps need Flex at $30 per month or a Custom contract at review.
- Map data and styles can carry their own attribution and licence requirements; check the terms for each style and dataset.
- The MCP server exposes docs, not your map project; it needs an API key for the actual maps you build.
- Map labels, fonts and colour themes must still pass accessibility checks for your context and users.

## Reusable ideas

- Offer ready-made map styles plus controls to match a brand palette and typography.
- Publish a public MCP server for documentation so agents read current API details.
- Provide Markdown versions of docs and an `llms.txt` index for agents.
- Split a free prototyping tier from commercial plans with clear usage limits.

## Related

[Datawrapper](datawrapper.md), [DataViz Inspiration](dataviz-inspiration.md), [Flourish](flourish.md), [Data Viz Project](dataviz-project.md)
