---
title: WebAIM Contrast Checker
description: Free contrast calculator for a foreground and background pair, with WCAG AA and AAA results and a JSON endpoint.
url: https://webaim.org/resources/contrastchecker/
type: tool
formats: hex pair checker · lightness sliders · WCAG AA and AAA results · JSON endpoint · bookmarklet
topics: [accessibility, color]
verdict: very-useful
agent: [api]
pricing: free
licence: Free to use. WebAIM keeps copyright in the tool and no open licence was stated at review.
licence_class: proprietary-free
reviewed: 2026-12-07
status: active
related: [wave, axe-core, react-aria]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [color](../topics/color.md)

# WebAIM Contrast Checker

## What it is

The WebAIM Contrast Checker takes two colours and returns the contrast ratio with pass or fail against WCAG AA and AAA for normal text, large text and UI components. Sliders nudge the lightness of either colour until the pair passes, and appending `&api` to a permalink returns the result as JSON.

## When to open it

- When a token pair is borderline and you need an answer in seconds.
- When text sits on a colour that changes per theme and you want each combination checked.
- When a review flags contrast and you need to find the smallest change that fixes it.

## Most useful

- The three thresholds shown together, so you see whether a pair passes only for large text.
- Lightness sliders, which turn a failure into a fixable pair without guessing hex values.
- A JSON endpoint that can be called from a script or an agent.

## Using it with agents

The `&api` flag returns JSON, so an agent can check token pairs without rendering a page. It is a single-pair tool: checking a whole palette means many calls, and the endpoint is not a documented public API with a stated quota.

## Watch out for

- It checks a pair, not a component: focus rings, icons and gradients need their own checks.
- Ratios are the floor for compliance, not a design target; passing contrast can still look flat.
- The tool carries no reuse licence, so keep it as a service rather than embedding it.

## Reusable ideas

- Check token pairs, not screenshots, so every theme is covered.
- Put contrast checks in the token review so failures never reach components.

## Related

[WAVE](wave.md), [axe-core](axe-core.md), [React Aria](react-aria.md)
