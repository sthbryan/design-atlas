---
title: Adobe Leonardo
description: Adobe open source colour tool for contrast-based themes and scales, with WCAG and APCA checks, MCP, llms.txt and an agent skill.
url: https://leonardocolor.io
type: tool
formats: adaptive colour themes · colour scales · contrast tools · JavaScript API · MCP server · llms.txt · agent skill
topics: [color, accessibility, design-tokens]
verdict: very-useful
agent: [mcp, llms-txt, skill]
pricing: free
licence: Adobe open source project; the JavaScript package is Apache 2.0 at review. The colour tools are free to use.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [equinor-palette, apca-contrast-calculator, huetone, tokens-studio]
---
[← Atlas](../site/home.md) · Topics: [color](../topics/color.md), [accessibility](../topics/accessibility.md), [design-tokens](../topics/design-tokens.md)

# Adobe Leonardo

## What it is

Leonardo is an Adobe open source colour tool for design systems. It generates colour swatches by target contrast ratio, builds adaptive light and dark themes, and produces sequential and diverging scales for data visualisation. It checks contrast with alpha transparency, evaluates colour difference for colour vision deficiencies and exports CSS custom properties and design tokens.

## When to open it

When you need an accessible colour system rather than a nice palette. It fits token work where colours must hit WCAG or APCA targets in light and dark modes, and data visualisation where scales must stay perceptually even. It is also a good reference for how to expose colour tooling to agents through an MCP server and skill.

## Most useful

- **Adaptive colour themes**: change brightness, contrast and saturation and see the theme adapt in light and dark modes.
- **Contrast-ratio generation**: generate swatches from target contrast ratios or target lightness values.
- **Colour scales**: sequential and diverging scales for data visualisation, with control over colour spaces.
- **Colour toolbox**: contrast checks with alpha support, colour conversion and colour-blind safety checks.
- **Exports**: SVG swatches, theme parameters for `@adobe/leonardo-contrast-colors`, CSS custom properties and design tokens following the W3C community group format.
- **Agent tooling**: an MCP server (`@adobe/leonardo-mcp`), a root `llms.txt` and an agent skill in the repository at review.

## Using it with agents

Install the agent skill or connect the MCP server so an assistant can call tools such as `generate-theme`, `check-contrast` and `convert-color` instead of guessing values. Ask for the final theme JSON, CSS variables or tokens, then recompute the contrast on the final values. The repository `llms.txt` explains the package structure and supported colour spaces.

## Watch out for

- Generated swatches can pass contrast but fail colour-blind separation; run the colour difference checks too.
- The contrast-based generator optimises for text contrast, not brand expression; review the palette by eye.
- The site's tools are demonstrations of the library; confirm package versions and APIs on GitHub before depending on them.
- APCA thresholds and target labels are guidance, not a replacement for the WCAG level your project must meet.

## Reusable ideas

- Generate palette steps from target contrast ratios instead of picking lightness by hand.
- Define one theme with controls for brightness, contrast and saturation, then derive light and dark modes.
- Export both design tool files and token formats from one source of truth.
- Ship an MCP server, skill and `llms.txt` with a design tool so agents call real functions.

## Related

[Equinor Palette Generator](equinor-palette.md), [APCA Contrast Calculator](apca-contrast-calculator.md), [Huetone](huetone.md), [Tokens Studio](tokens-studio.md)
