---
title: ui taste (uitaste.dev)
description: Library of 1,350 measured web pages, captured on desktop and mobile with fonts, colours, spacing and an agent skill for Claude Code.
url: https://uitaste.dev
type: gallery
formats: measured page references · desktop and mobile captures · design tokens · agent skill
topics: [inspiration, design-tokens, agents-and-prompts]
verdict: useful
agent: [skill]
pricing: not-stated
licence: Pricing was not verified at review. The site does not state a reuse licence for captures or measured data; treat references as look-only.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [css-creme, pano, refero-styles, gradientdeck]
---
[← Atlas](../site/home.md) · Topics: [inspiration](../topics/inspiration.md), [design-tokens](../topics/design-tokens.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# ui taste (uitaste.dev)

## What it is

ui taste is a library of real web pages captured on desktop and mobile, with values read from the browser's computed styles. At review it listed 1,350 pages across page types such as pricing, landing pages and empty states, recording fonts, type scales, colours, radii, widths and buttons. It ships a Claude Code skill and helper scripts so an agent can find references, inspect screenshots and measure a page.

## When to open it

When you need a concrete reference for a page type and want the measured details, not just a screenshot. It is useful before an agent builds a pricing table, hero or empty state: the agent can compare a few measured pages and check its output against them. It also helps a designer explain why a reference feels right.

## Most useful

- **Page library**: 1,350 pages at review, browsable by page type and pattern.
- **Measured data**: headline and body fonts, sizes, line heights, colours, button dimensions and radii.
- **Desktop and mobile captures**: compare responsive treatment for the same page.
- **Agent skill**: search helper and screenshot inspection for Claude Code at review.
- **Capture tool**: point it at a site to add a page and measure it the same way.
- **Generated-interface checks**: the skill compares what the agent built against signals of generic output.

## Using it with agents

Install the skill and ask the agent to open one strong reference for the specific component you need, then check its render against the measured values. The site recommends one reference, with three as a limit, so the agent does not copy a collage. Keep a person in the loop to decide which reference fits the brand.

## Watch out for

- Pricing and reuse licence were not stated on the pages checked at review.
- The skill is tied to Claude Code workflows; other agents may not support it directly.
- Captured values are a snapshot and may not include hover, focus or error states.
- Measuring a site does not grant rights to its design or assets.

## Reusable ideas

- Capture both desktop and mobile and read the computed values, not guessed ones.
- Keep a small reference limit so an agent commits to a direction.
- Pair screenshots with numbers for humans and agents.
- Organize references by page type so a brief maps to a concrete example.

## Related

[CSS Crème](css-creme.md), [PANO](pano.md), [Refero Styles](refero-styles.md), [GradientDeck UI](gradientdeck.md)
