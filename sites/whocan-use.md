---
title: WhoCanUse
description: "Contrast checker showing how a colour pair reads to people with different visual conditions, with WCAG grades and per-condition previews."
url: https://www.whocanuse.com/
type: tool
formats: contrast checks · vision-condition previews · WCAG grades · FAQ
topics: [accessibility, color, ux-patterns]
verdict: useful
agent: []
pricing: free
licence: "Free to use without an account. The site's source repository (CoreyGinnivan/whocanuse) is MIT at review; the site states no separate licence for its explanatory text or population figures, so treat those as look-only."
licence_class: mixed
reviewed: 2026-12-24
status: active
related: [webaim-contrast-checker, color-review, leonardo, edge-color-blindness]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [color](../topics/color.md), [ux-patterns](../topics/ux-patterns.md)

# WhoCanUse

## What it is

WhoCanUse is a free browser tool created by Corey Ginnivan. You enter a background colour and a text colour, and it shows the contrast ratio and WCAG grade for regular vision, then previews the same sample sentence for a range of visual conditions. The page carries a single sample line, "The quick brown fox jumps over the lazy dog", with H/S/L sliders and font-size and bold controls. Results are stacked as cards with a grade, a short description, a "What I see" preview and an approximate share of people affected. The FAQ cites sources including colour-blindness.com and Vision Australia and explains the maths and the meaning of a failing grade.

## When to open it

Open it when a contrast pair passes a ratio check but you need to show what it means for someone with protanopia, low vision or cataracts. It works well in a design review or a workshop, and as a companion to the WebAIM Contrast Checker when explaining a decision to people who do not read WCAG.

## Most useful

- **Condition previews**: results cover regular vision plus conditions such as protanomaly, protanopia, deuteranomaly, cataracts, glaucoma, low vision, direct sunlight and night shift, each with a sample rendering.
- **The top line**: contrast ratio and WCAG grading are shown before the condition cards, so the summary is visible at a glance.
- **Controls**: H/S/L sliders for both colours, plus pixel size and bold for the sample text, help test a specific style rather than only a hex pair.
- **The FAQ**: explains where the figures come from, why percentages do not add up to 100% and what a failing grade means.
- **No account**: the tool runs in the browser for free.

## Using it with agents

No llms.txt, API or MCP server was documented at review. It is a client-side single-page tool, so an agent cannot query the condition previews through an endpoint. An agent can compute contrast ratios with a library, while a person uses the visual previews. The source repository is MIT if you need to inspect the implementation or self-host it.

## Watch out for

- The percentages are population estimates and do not sum to 100%; the FAQ explains why, and they are not medical prevalence figures.
- It tests one text and background pair, not a whole interface: focus rings, icons, gradients and images need separate checks.
- Simulations approximate how a condition can look; they do not replace testing with assistive technology or real users.
- The site code is MIT, but the explanatory text and population figures have no stated reuse licence.

## Reusable ideas

- Show the preview next to the ratio so a failing pair becomes a human consequence.
- Support font size and bold, because WCAG thresholds depend on text size and weight.
- Link every estimate to its source and answer the "why does this not add up to 100%" question on the same page.
- Keep a useful accessibility tool usable without an account.

## Related

[WebAIM Contrast Checker](webaim-contrast-checker.md), [Color.review](color-review.md), [Adobe Leonardo](leonardo.md), [Edge DevTools Color Blindness Test](edge-color-blindness.md)
