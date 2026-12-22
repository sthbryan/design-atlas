---
title: axe-core
description: Open-source accessibility rule engine from Deque that runs in tests, CI or a CLI and names the element and rule behind each violation.
url: https://github.com/dequelabs/axe-core
type: js-library
formats: accessibility rule engine · JavaScript API · CLI · test runner integrations · MCP through a separate Deque product
topics: [accessibility, documentation]
verdict: very-useful
agent: [cli]
pricing: free
licence: MPL-2.0, stated in the repository.
licence_class: open-source-copyleft
reviewed: 2026-12-07
status: active
related: [pa11y, wave, aria-authoring-practices]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [documentation](../topics/documentation.md)

# axe-core

## What it is

axe-core is Deque's open-source accessibility engine. It runs a rule set against rendered markup and reports violations with the element, the rule and a suggested fix. It is the same engine behind Deque's commercial axe tooling, usable on its own inside a test runner.

## When to open it

- When accessibility checks should fail a build instead of living in a spreadsheet.
- When a component library needs a regression test per component.
- When you want a headless check in CI without buying a platform.

## Most useful

- A documented JavaScript API that drops into Jest, Playwright or Cypress.
- A CLI for one-off scans of a URL or a static page.
- A repository that ships agent guidance files, which helps an agent wire tests correctly.

## Using it with agents

The npm package and the CLI are the channels an agent can call directly. Deque documents a separate Axe MCP server, so an MCP integration goes through that product rather than axe-core itself.

## Watch out for

- Automated rules catch a minority of accessibility problems; keyboard and screen reader testing still matter.
- It needs rendered HTML, so tests must run against a real page or component, not a string.
- MPL-2.0 is copyleft at file level; check obligations if you modify the engine.

## Reusable ideas

- Run the engine in component tests so a regression fails the pull request.
- Keep one rule configuration shared by local runs and CI.

## Related

[Pa11y](pa11y.md), [WAVE](wave.md), [ARIA Authoring Practices Guide](aria-authoring-practices.md)
