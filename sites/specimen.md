---
title: Specimen
description: Archive of 1,290 design systems measured from live product sites, with DESIGN.md, CSS variables, Tailwind themes and JSON exports.
url: https://specimen.nexonauts.com
type: style-library
formats: design system archive · DESIGN.md · CSS variables · Tailwind v4 theme · W3C design tokens · JSON
topics: [design-md, design-tokens, typography-and-styles]
verdict: useful
agent: []
pricing: free
licence: Free to browse at review, with no pricing page seen. Extractions come from public product sites and remain with their owners; the project's source is on GitHub (kanakkholwal/specimen), but no licence for the extracted data was stated.
licence_class: not-stated
reviewed: 2026-12-15
status: active
related: [design-system-gallery, component-gallery, design-systems-repo]
---
[← Atlas](../site/home.md) · Topics: [design-md](../topics/design-md.md), [design-tokens](../topics/design-tokens.md), [typography-and-styles](../topics/typography-and-styles.md)

# Specimen

## What it is

An archive by Nexonauts of design systems read from real product websites. At review it lists 1,290 systems from 1,267 product sites, with 12,568 distinct colours and 14,597 described components. Each entry records measured values (colour frequency, prominence, OKLCH and context; type scales, spacing, components) and the date it was measured. Exports are generated from that data in six formats: DESIGN.md, CSS custom properties, a Tailwind v4 theme, W3C design tokens, structured JSON and a prompt snapshot, each in compact and extended versions.

## When to open it

- When you want measured colour, type and spacing data from a real product site instead of guessing from a screenshot.
- When you need a DESIGN.md or token file as a starting point and want to see how an existing site does it.
- When you want to compare colours or type choices across many design systems.

## Most useful

- **Systems**: 1,290 at review, with entries such as GitHub, OpenAI, Ramp, ElevenLabs, Linear and Stripe, each showing a short written description, colour swatches and hex values.
- **Colour data**: 12,568 deduplicated colours at review, each with frequency, prominence and OKLCH values.
- **Typography**: 1,989 font families at review with weights, size ramps, line heights, letter spacing, OpenType features and the fallback each names.
- **Exports**: DESIGN.md, CSS variables, Tailwind v4 theme, W3C tokens, JSON and prompt snapshot, compact and extended.

## Using it with agents

No `llms.txt` or MCP server was found. The export formats are the agent channel: DESIGN.md and W3C tokens can be handed to a coding agent as project input. The site says every export is generated from the measured extraction, not written by hand, and each record stores the measurement date and elements inspected.

## Watch out for

- Data is extracted automatically from public sites, so components and spacing may be incomplete or miss states that are not visible on the page.
- No reuse licence is stated for the extracted systems; the source is on GitHub, but that does not license the third-party design data.
- A specimen may render in a different typeface when the original font is not licensed to you; the archive notes fallback names.
- The FAQ page asked for a sign-in at review, so check the project's GitHub or site footer for answers.

## Reusable ideas

- Storing a design system as measured, structured data makes many export formats possible from one source.
- Noting the substitute font when the original is not licensed is a small detail that prevents broken previews.
- Recording the measurement date and number of elements inspected makes extracted data easy to judge.

## Related

[Design System Gallery](design-system-gallery.md), [The Component Gallery](component-gallery.md), [Design Systems Repo](design-systems-repo.md)
