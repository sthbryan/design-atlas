---
title: Pa11y
description: Open-source CLI and Node library for accessibility scans, with a CI runner and a choice of rule engines.
url: https://pa11y.org/
type: tool
formats: CLI · Node.js API · CI runner · dashboard and webservice · switchable rule runners
topics: [accessibility, documentation]
verdict: useful
agent: [cli]
pricing: free
licence: LGPL-3.0 for the code, stated in the repository; the site documentation is CC BY-NC 4.0.
licence_class: open-source-copyleft
reviewed: 2026-12-07
status: active
related: [axe-core, wave, aria-authoring-practices]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [documentation](../topics/documentation.md)

# Pa11y

## What it is

Pa11y is a small open-source family of accessibility tools: a CLI, a Node library, a CI runner that walks a list of URLs, and optional dashboard and webservice pieces. It loads pages in a headless browser, runs a rule set and prints issues as text, JSON or a report.

## When to open it

- When a site has many URLs and you want a scripted scan rather than opening each page.
- When you need accessibility checks in a pipeline without adopting a commercial platform.
- When you want to swap rule engines and compare what each one reports.

## Most useful

- The CI runner, which turns a URL list into a repeatable check.
- A `--runner axe` switch that brings in the axe engine while keeping the same output.
- A Node API for custom crawls and reports.

## Using it with agents

The CLI prints JSON and can be called from a shell, which is the simplest agent integration. There is no MCP server or documented API beyond the optional webservice.

## Watch out for

- Rule engines disagree, so a clean run is not proof of accessibility.
- Headless scans miss states behind interaction and some client-rendered content.
- The documentation licence is non-commercial even though the code is LGPL.

## Reusable ideas

- Scan a URL list in CI and fail on new issues rather than on the total count.
- Keep the report as JSON so a build can diff it over time.

## Related

[axe-core](axe-core.md), [WAVE](wave.md), [ARIA Authoring Practices Guide](aria-authoring-practices.md)
