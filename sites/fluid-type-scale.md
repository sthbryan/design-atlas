---
title: Fluid Type Scale Calculator
description: Calculator that generates fluid font size variables with CSS clamp, with preview, container units and rem output.
url: https://www.fluid-type-scale.com
type: tool
formats: browser calculator · CSS custom property output · live preview
topics: [typography-and-styles, design-tokens]
verdict: useful
agent: []
pricing: free
licence: Free and open source. MIT (repo `AleksandrHovhannisyan/fluid-type-scale-calculator`, about 320 stars at review, version 2.1.0).
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [utopia, typewolf, fontshare, design-token-kit]
---
[← Atlas](../site/home.md) · Topics: [typography-and-styles](../topics/typography-and-styles.md), [design-tokens](../topics/design-tokens.md)

# Fluid Type Scale Calculator

## What it is

Fluid Type Scale Calculator is a browser tool by Aleksandr Hovhannisyan that generates CSS custom properties for a fluid type scale. You set a minimum and maximum viewport width, base font size and scale ratio, name the steps, and it outputs `clamp()` values for each size. A preview table shows each step at the chosen width, and the result can use viewport units, container units or rems.

## When to open it

When you want typography that scales smoothly between phone and desktop without a stack of media queries. It fits teams defining type tokens for a design system, or a developer who needs a clean set of `--fs-*` variables from a known scale such as the perfect fourth or golden ratio.

## Most useful

- **Two endpoint scales**: choose base size, viewport width and ratio for mobile and desktop separately.
- **Named steps**: define steps such as sm, base, md, lg, xl and use your own variable prefix.
- **Output options**: rem instead of px, container inline size (`cqi`) instead of viewport width, fallback CSS for browsers without `clamp()`, and rounding control.
- **Live preview**: adjust font family, preview text and screen width to see each step rendered.
- **Copyable CSS**: one block of custom properties ready to paste into a stylesheet or design-token file.

## Using it with agents

There is no MCP or `llms.txt` at review. The tool is simple enough to reproduce from its inputs: give an agent the min and max sizes, viewport range and formula, or paste the generated CSS variables and ask it to apply them to a heading and body scale. Check that the agent uses rem bounds and tests zoom.

## Watch out for

- Fluid `clamp()` values can shrink text when users zoom if you use pure viewport units; keep rem in the bounds and test at 200% zoom.
- Container query units (`cqi`) are not supported everywhere; use viewport units or fallbacks when needed.
- The output sets font sizes only; line heights, spacing and measure still need their own scale.
- The site is a single-purpose tool, with no saved presets or team sharing.

## Reusable ideas

- Define a fluid type scale from two endpoint scales instead of hand-tuning every breakpoint.
- Emit type steps as named CSS custom properties so components share one scale.
- Preview the scale at real viewport widths before committing values.
- Offer fallback CSS when a newer CSS unit or function may not be supported.

## Related

[Utopia](utopia.md), [Typewolf](typewolf.md), [Fontshare](fontshare.md), [Design Token Kit](design-token-kit.md)
