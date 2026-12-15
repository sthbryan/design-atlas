---
title: Accessibility Insights
description: "Microsoft's free accessibility testing tools: browser extension for web and desktop app for Windows, with FastPass, Live Inspect and contrast checks."
url: https://accessibilityinsights.io
type: tool
formats: browser extension · Windows desktop app · FastPass · Live Inspect · Color Contrast Analyzer · open source
topics: [accessibility, ux-patterns]
verdict: very-useful
agent: []
pricing: free
licence: "Free at review, by Microsoft. The tools are open source on GitHub; the accessibility-insights-web repository was MIT at review. Site content follows Microsoft's terms of use."
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [axe-core, wave, a11y-project, webaim-contrast-checker]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [ux-patterns](../topics/ux-patterns.md)

# Accessibility Insights

## What it is

A pair of free accessibility testing tools from Microsoft. Accessibility Insights for Web is a browser extension for Chrome and the new Microsoft Edge; Accessibility Insights for Windows is a desktop app. Both guide you through accessibility tests with visual overlays and fix guidance. FastPass runs automated checks for common high-impact issues in under 5 minutes, the site says. For deeper checks the tools include Live Inspect for UI Automation properties and the Color Contrast Analyzer, plus guided manual tests such as keyboard and screen reader checks. The site states WCAG 2.1 AA coverage at review. The tools are open source on GitHub.

## When to open it

- When you want a quick accessibility scan of a page or web app, with the failing element highlighted and explained.
- When you need to test keyboard order, tab stops, labels or contrast by hand, with guided steps.
- When you are on Windows and want Inspect and the Color Contrast Analyzer in one tool.

## Most useful

- **FastPass**: an automated pass that catches common issues quickly, for both web and Windows.
- **Live Inspect**: shows UI Automation properties and relationships for elements.
- **Color Contrast Analyzer**: checks contrast ratios for text and UI controls.
- **Visual helper**: overlays that point to failing elements and link to guidance on how to fix them.
- **Dedicated tests**: guided manual checks that automated scans cannot cover.
- **Downloads and docs**: one download page for both platforms, with docs for web and Windows.

## Using it with agents

No `llms.txt`, MCP server or API was found. The tools run in the browser or on the desktop for people to use. Their source code is on GitHub, so an agent could inspect the rule set, but there is no agent channel on the site.

## Watch out for

- Automated checks (FastPass) find common issues but cannot confirm full conformance; manual tests and assistive technology testing are still needed.
- The desktop app covers Windows apps, not web pages; use the browser extension for the web.
- Coverage is stated as WCAG 2.1 AA at review, so check newer WCAG versions separately.
- Telemetry is opt-in; read the page about telemetry if that matters for your organisation.

## Reusable ideas

- Pairing automated FastPass checks with guided manual tests teaches the tester while it checks.
- Visual overlays on the page and on the element make results understandable to designers and developers.
- Open-sourcing the tools lets teams audit exactly which rules they run.

## Related

[axe-core](axe-core.md), [WAVE](wave.md), [The A11Y Project](a11y-project.md), [WebAIM Contrast Checker](webaim-contrast-checker.md)
