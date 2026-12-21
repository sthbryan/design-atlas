---
title: Edge DevTools Color Blindness Test
description: Microsoft Edge guide to simulating colour vision deficiencies in DevTools Rendering to check pages that rely on colour alone.
url: https://learn.microsoft.com/en-us/microsoft-edge/devtools/accessibility/test-color-blindness
type: documentation
formats: accessibility testing guide · DevTools workflow · demo page
topics: [accessibility, documentation]
verdict: niche
agent: []
pricing: free
licence: Free to read on Microsoft Learn. The page does not state a reuse licence for the guide text at review.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [webaim, apca-contrast-calculator, accessibility-insights, w3c-wai]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [documentation](../topics/documentation.md)

# Edge DevTools Color Blindness Test

## What it is

This Microsoft Edge documentation page explains how to check whether a page works for people with colour blindness by using the Emulate vision deficiencies menu in DevTools. It walks through a demo page where donation levels use only green, yellow and red, then shows how the simulation reveals that colour is the only signal.

## When to open it

When a UI uses colour alone to communicate state, such as red for errors, green for success, chart series or status labels. It is a quick manual check for designers and developers who already use Edge, and a clear example to share with a team that treats contrast checks as enough.

## Most useful

- **Emulate vision deficiencies**: in DevTools, open the Rendering tool and choose a simulation such as Protanopia (no red).
- **Step-by-step workflow**: open the page, inspect, open Quick View if needed, add Rendering, choose a deficiency, then return to No emulation.
- **Built-in demo page**: a Microsoft accessibility-testing demo with colour-only donation states, useful for practice.
- **Concrete failure example**: shows why red, yellow and green alone fail when red sensitivity is reduced.

## Using it with agents

The page is documentation, not a tool with an API. An agent can read the workflow and add an icon, label or pattern beside colour-coded states in code, but it cannot see the simulation unless you take a screenshot or run a browser. Ask the agent to add a non-colour cue to every colour-coded state and note it for manual verification.

## Watch out for

- The simulation covers a few vision deficiencies, not every form of colour blindness or low vision.
- It checks what the page looks like, not whether screen readers announce states correctly.
- The guide is Edge DevTools only; Chrome DevTools has a similar Rendering menu but the steps differ.
- Page updated in November 2025 at review; menu names can change between Edge versions.

## Reusable ideas

- Never use colour alone for status; pair it with text, an icon or a pattern.
- Add a vision-deficiency simulation step to manual QA beside contrast checks.
- Keep a demo page with deliberate failures so teams can see what the test catches.
- Test charts and status labels in dark mode too, where colour contrast shifts.

## Related

[WebAIM](webaim.md), [APCA Contrast Calculator](apca-contrast-calculator.md), [Accessibility Insights](accessibility-insights.md), [W3C WAI: Evaluating Web Accessibility](w3c-wai.md)
