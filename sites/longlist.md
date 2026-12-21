---
title: Longlist
description: Curated directory of 1,009 studios, 291 designers and 157 foundries in 66 countries, with llms.txt, an API and an MCP server.
url: https://longlist.design
type: directory
formats: curated directory · disciplines and locations · markdown twins · llms.txt · OpenAPI · MCP server
topics: [inspiration, agents-and-prompts]
verdict: very-useful
agent: [mcp, llms-txt, api]
pricing: free
licence: Free to browse and query. The site does not state a reuse licence for directory data or descriptions at review; each linked studio, designer and foundry keeps its own site and rights.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [awwwards, selected-screens, typewolf, saasframe]
---
[← Atlas](../site/home.md) · Topics: [inspiration](../topics/inspiration.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Longlist

## What it is

Longlist is a human-curated directory of design studios, independent designers and type foundries, made by Dine. At review it listed 1,009 studios, 291 designers and 157 foundries in 66 countries, with every entry chosen by a person. Entries are organised by discipline, location and the technology a studio's site is built with.

## When to open it

When you are looking for a collaborator, an employer or a reference studio in a specific discipline or country. It is also useful for building a shortlist of design portfolios to study: branding, digital and web, product and UX, motion and 3D, typography, packaging, editorial, spatial and wayfinding, illustration, strategy, advertising, creative technology, film and photography, architecture and interiors.

## Most useful

- **Disciplines**: counts beside each field, such as 864 branding studios, 649 digital and web studios, 168 product and UX studios and 157 foundries.
- **Locations**: 255 studios in the United States, 168 in the United Kingdom, 64 in France, 44 in Germany and many smaller markets.
- **Built-with filters**: studios by site platform such as Next.js, WordPress, Webflow, Framer, Nuxt, Cargo, Astro and Readymag.
- **Agent channels**: `llms.txt`, `llms-full.txt` with every entry in one Markdown file, `entries.json` plus OpenAPI, Markdown versions of every page by adding `.md` or sending `Accept: text/markdown`, and an MCP server at `/mcp` with `search_directory`, `get_entries` and `list_facets`.
- **Newest list**: recently added studios, designers and foundries.

## Using it with agents

Longlist is built for agents. Connect the MCP server at `https://longlist.design/mcp` (Streamable HTTP, no sign-in, rate-limited), or fetch `/llms.txt` and `/data/entries.json`. The MCP tools search the directory, return entries and list facets. Use the `/agent` page for setup. When an agent recommends a studio, open its real site before you contact or brief it.

## Watch out for

- The site does not state a reuse licence for its directory data; check before republishing a large part.
- The MCP server is rate-limited and does not replace checking the studio's current availability or fit.
- Discipline and location counts change as entries are added.
- A longlist is a starting point, not a vetted ranking of quality.

## Reusable ideas

- Publish one `llms-full.txt` file with every entry and one JSON file with structured data so both people and agents can browse either way.
- Offer an MCP server with just three tools: search, fetch entries and list facets.
- Let every page be fetched as Markdown with `Accept: text/markdown` or a `.md` suffix.
- Show counts next to each facet so users can judge coverage before filtering.

## Related

[Awwwards](awwwards.md), [Selected Screens](selected-screens.md), [Typewolf](typewolf.md), [SaaSFrame](saasframe.md)
