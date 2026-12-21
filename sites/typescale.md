---
title: Typescale
description: Typography tool for building responsive type scales with classic ratios, live preview and CSS export.
url: https://typescale.com/
type: tool
formats: type scale calculator · responsive settings · body and heading preview · CSS export
topics: [typography-and-styles, design-tokens]
verdict: useful
agent: []
pricing: freemium
licence: Free to use at review with some pro ratios; licence terms for exported CSS not stated.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [modularscale, fluid-type-scale, web-typography, type-anatomy]
---
[← Atlas](../site/home.md) · Topics: [typography-and-styles](../topics/typography-and-styles.md), [design-tokens](../topics/design-tokens.md)

# Typescale

## What it is

Typescale is a browser tool for creating typography scales. At review you could set a base font size, choose a scale ratio from Minor Second to Golden Ratio, configure responsive values, and adjust body and heading font, weight, line-height and letter-spacing with a live preview. It exports CSS and offers a sampling board.

## When to open it

When you need a consistent type scale for a site or design system, especially a responsive one. It is useful for turning a ratio into actual heading and body sizes, checking how a font pair behaves at each level, and exporting CSS custom properties.

## Most useful

- **Scale ratios**: from 1.067 to 1.618 and custom values.
- **Responsive settings**: min-width based scale at review.
- **Live preview**: body and headings with real text.
- **Font controls**: family, weight, line-height, letter-spacing.
- **CSS export**: copy generated styles.
- **Sampling boards**: preview typography combinations at review.

## Using it with agents

No API or MCP was verified at review. Export the scale and CSS, then give the tokens to an agent with instructions to use them for all headings and body text. Check that clamp or media queries behave well at small sizes and with zoom.

## Watch out for

- Some ratios and features are Pro at review.
- A mathematical scale still needs design judgement at each breakpoint.
- Fonts must be loaded and licensed separately.
- Check readability, line length and zoom, not only the ratio.

## Reusable ideas

- Tie heading sizes to a named type scale.
- Use responsive scales with min and max sizes.
- Set line-height and letter-spacing per role.
- Export scales as CSS variables for agents and developers.

## Related

[Modular Scale](modularscale.md), [Fluid Type Scale Calculator](fluid-type-scale.md), [Web Typography](web-typography.md), [The Anatomy of Type](type-anatomy.md)
