---
title: Modular Scale
description: Calculator for modular scales in typography, with ratios, target sizes, plugins and reference results.
url: https://www.modularscale.com/
type: tool
formats: scale calculator · ratios · target values · Sass, JS and web output · plugin
topics: [typography-and-styles, design-tokens]
verdict: useful
agent: []
pricing: free
licence: Free to use at review; plugin and code output have their own terms, not stated on the page.
licence_class: not-stated
reviewed: 2026-12-21
status: broken
note: The site answers HTTP 503 with a usage_exceeded error from its host (checked 2026-12-21).
related: [typescale, fluid-type-scale, web-typography, type-anatomy]
---
[← Atlas](../site/home.md) · Topics: [typography-and-styles](../topics/typography-and-styles.md), [design-tokens](../topics/design-tokens.md)

# Modular Scale

## What it is

Modular Scale is a calculator that produces a set of numbers called a modular scale, from bases and ratios, to use like a ruler for typography and spacing. At review you could set multiple bases and a ratio, target a specific size at a position, and get results for web, Sass and JS, or use a plugin. It was introduced by Tim Brown at Build 2010.

## When to open it

When you need a principled set of type and spacing sizes rather than arbitrary numbers. It is useful for editorial typography, classic book-like scales and systems where headings and spacing share one harmonic ratio.

## Most useful

- **Bases and ratios**: combine multiple bases with a chosen ratio.
- **Target values**: request a size at a scale position.
- **Web, Sass and JS**: copy results in several formats.
- **Plugin**: available at review.
- **Explanatory tips**: learn how scales work.
- **Works for spacing too**: measure grids and whitespace.

## Using it with agents

No API or MCP was verified at review. Copy results or explain the base and ratio to an agent and ask it to generate tokens consistently. Remember that classic scales can grow very large or small; cap values for UI.

## Watch out for

- Output needs rounding and clamping for digital interfaces.
- The calculator is old-school; some plugin details may be dated.
- Ratios are a starting point, not a substitute for optical adjustments.
- Fluid and responsive type may need different tools.

## Reusable ideas

- Use one ratio for type and spacing to create harmony.
- Start from a body base and derive heading sizes.
- Cap scale extremes for small screens.
- Document the base and ratio in the design system.

## Related

[Typescale](typescale.md), [Fluid Type Scale Calculator](fluid-type-scale.md), [Web Typography](web-typography.md), [The Anatomy of Type](type-anatomy.md)
