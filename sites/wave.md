---
title: WAVE
description: Page accessibility evaluator that overlays errors and alerts on the page, with contrast and structure panels.
url: https://wave.webaim.org/
type: tool
formats: page evaluation · visual overlay · contrast panel · structure outline · browser extensions · REST API
topics: [accessibility, documentation]
verdict: useful
agent: [api]
pricing: freemium
licence: WebAIM keeps copyright in the service. The online tool and extensions are free, and the API is metered with paid plans; the terms forbid reselling reports or using them in legal action.
licence_class: proprietary-free
reviewed: 2026-12-07
status: active
related: [webaim-contrast-checker, axe-core, pa11y]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [documentation](../topics/documentation.md)

# WAVE

## What it is

WAVE evaluates a rendered page and marks it up in place: icons point at missing alt text, empty links, skipped headings and contrast problems, and a sidebar groups errors, alerts, contrast and document structure. Browser extensions run locally, so logged-in and intranet pages can be checked.

## When to open it

- When reviewing a whole page or flow and you want the problems visible on the layout.
- When heading order, landmarks and link text need a check that a screenshot would hide.
- When an intranet or staging page cannot be sent to an external scanner.

## Most useful

- The contrast panel, which lists every text pair the page shipped.
- The structure outline, which makes skipped headings and missing landmarks obvious.
- Alerts framed as "check this" rather than false failures, which keeps the noise down.

## Using it with agents

A REST API returns JSON or XML for a URL, and a stand-alone engine exists for private infrastructure. The API is metered, and no MCP server or CLI was documented at review.

## Watch out for

- It cannot judge whether alternative text is good, only whether it exists.
- Dynamic states and modals need to be opened before they are evaluated.
- Reports cannot be resold or used as evidence in legal action without permission.

## Reusable ideas

- Check the structure outline before styling a page, not only at the end.
- Keep a contrast panel habit: every text pair in the design shows up somewhere.

## Related

[WebAIM Contrast Checker](webaim-contrast-checker.md), [axe-core](axe-core.md), [Pa11y](pa11y.md)
