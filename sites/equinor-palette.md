---
title: Equinor Palette Generator
description: OKLCH theme builder from Equinor's design system with editable palettes, a semantic token matrix and APCA and WCAG contrast tables.
url: https://color-palette-generator-eds-prod.radix.equinor.com
type: tool
formats: OKLCH palette generator · token matrix · APCA and WCAG contrast tables · share links
topics: [color, design-tokens, accessibility]
verdict: useful
agent: []
pricing: free
licence: The tool page does not state a licence at review. Equinor's design system documentation and code are published in its public design-system repository.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [tokens-studio, oklch, apca-contrast-calculator, design-token-kit]
---
[← Atlas](../site/home.md) · Topics: [color](../topics/color.md), [design-tokens](../topics/design-tokens.md), [accessibility](../topics/accessibility.md)

# Equinor Palette Generator

## What it is

This is Equinor's colour palette generator and theme builder for its design system (EDS). It works in OKLCH and HEX, starts from seven hue anchors (Moss Green, Gray, North Sea, Blue, Green, Orange, Red) and shows a token matrix of background, border and text roles with numeric tokens 1 to 15. A contrast table reports APCA Lc values and WCAG ratios for text and background pairs.

## When to open it

When you are building a multi-hue design token palette and want to check semantic role pairings, not just isolated swatches. It is a good model for seeing how lightness ramps (0.98 down to 0.32) map into background, border and text roles, and which combinations pass contrast targets in one view.

## Most useful

- **Editable OKLCH ramps**: each hue shows 15 steps with L, C and H values; switch between OKLCH and HEX.
- **Token matrix**: roles for background, border and text (muted, selected, emphasis, primary, hover, pressed) map onto numbered steps.
- **Contrast table**: APCA Lc values and WCAG ratios for each text/background pair, with target labels such as 90+, 75+, 60+ and FAIL.
- **Share links**: the Config control lets you share a palette state.
- **Reference defaults**: the tool says its defaults come from Tokens Studio and the design system's seven hue anchors.

## Using it with agents

There is no MCP or `llms.txt` at review. Copy the OKLCH steps or token values into a brief and ask an agent to produce CSS variables and a contrast report. Always ask the agent to recompute contrast from the final hex or OKLCH values, not from the generator's labels.

## Watch out for

- The page calls its palettes proposals for checking ideas; Equinor's Tokens Studio source is the design system's source of truth.
- The tool page does not state a licence; check the Equinor design-system repository before reusing its tokens in another product.
- APCA thresholds and target labels are guidelines, not a replacement for WCAG compliance requirements.
- The interface assumes familiarity with semantic token roles; read the design system's colour docs first.
- It is a production deployment URL hosted on a radix subdomain, not a polished public product.

## Reusable ideas

- Generate colour ramps in OKLCH so lightness steps stay perceptually even across hues.
- Name tokens by role (background, border, text, hover, pressed) and map them to numbered steps.
- Put an APCA and WCAG contrast table beside the palette so failures are visible while editing.
- Share theme states with a config link so design and code review the same values.

## Related

[Tokens Studio](tokens-studio.md), [OKLCH](oklch.md), [APCA Contrast Calculator](apca-contrast-calculator.md), [Design Token Kit](design-token-kit.md)
