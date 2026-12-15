---
title: Chrome DevTools for agents
description: Inspect a running page, capture a Lighthouse snapshot of an open dialog and trace slow Largest Contentful Paint in Chrome.
url: https://developer.chrome.com/docs/devtools/agents
type: agent-skill-collection
formats: Chrome DevTools MCP server · CLI · browser debugging skills
topics: [agent-skills, accessibility, documentation]
verdict: very-useful
agent: [skill, mcp, cli]
pricing: free
licence: Free at review. BSD-3-Clause for the Chrome DevTools MCP repository. Chrome and Google services have their own terms.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [playwright-cli, axe-core, inclusive-components]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [accessibility](../topics/accessibility.md), [documentation](../topics/documentation.md)

# Chrome DevTools for agents

## What it is

Chrome's guide to giving an agent access to a browser through DevTools. The [skills](https://github.com/ChromeDevTools/chrome-devtools-mcp/tree/HEAD/skills) cover accessibility debugging and diagnosing slow Largest Contentful Paint (LCP), among other tasks.

## When to open it

A contrast warning only appears after a form submission, or a hero image arrives late on mobile. Reproduce the state and identify the element involved before editing the design.

## Most useful

The [tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/HEAD/docs/tool-reference.md#lighthouse_audit) distinguishes a navigation audit, which reloads the page, from a snapshot audit, which keeps the current state. Use a snapshot to inspect an expanded menu or inline error.

## Using it with agents

With the integration available, ask for the affected node, the visible symptom and the audit result. At review, the MCP tool `lighthouse_audit` excludes performance. Use `performance_start_trace` to investigate loading and inspect which element contributes to LCP. Repeat the same journey after the fix.

## Watch out for

Use an isolated browser with test data. The [project documentation](https://github.com/ChromeDevTools/chrome-devtools-mcp#disclaimers) covers browser access, usage statistics and trace URL sharing with the Chrome UX Report service. Review those settings before using private previews. Check the [repository licence](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/HEAD/LICENSE) for reuse.

## Reusable ideas

Keep the device, page state and audit mode beside each result. Compare the same state before and after a change. Check keyboard navigation and focus visibility separately.

## Related

[Playwright CLI](playwright-cli.md), [axe-core](axe-core.md), [Inclusive Components](inclusive-components.md)
