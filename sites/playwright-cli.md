---
title: Playwright CLI
description: Reproduce UI problems with keyboard input, page snapshots, screenshots and browser traces across screen sizes.
url: https://www.skills.sh/microsoft/playwright-cli/playwright-cli
type: agent-skill
formats: browser automation · command line · agent skill
topics: [agent-skills, accessibility, ux-patterns]
verdict: very-useful
agent: [skill, cli]
pricing: free
licence: Free at review. Microsoft publishes the CLI and skill under Apache-2.0 in the repository licence.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [chrome-devtools-mcp, axe-core, aria-authoring-practices]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [accessibility](../topics/accessibility.md), [ux-patterns](../topics/ux-patterns.md)

# Playwright CLI

## What it is

Microsoft's browser automation skill gives an agent a way to move through a running interface, inspect available controls and capture evidence during the interaction.

## When to open it

A static mockup looks right, but a menu clips at a narrow width or focus disappears after a dialog closes. Recreate the path with the keys a visitor would use.

## Most useful

Pair a snapshot of the controls with a screenshot at the same step. The snapshot helps locate a button by its role and name. The screenshot shows whether a sticky footer covers it.

## Using it with agents

Use a clean test session and a local preview. The [CLI guide](https://github.com/microsoft/playwright-cli#commands) covers `resize`, `snapshot`, `press` and `screenshot`. Take a fresh snapshot after a view changes. If the failure depends on timing, start tracing before repeating the action and stop immediately afterwards.

## Watch out for

Screenshots and traces can contain form data. Use fixtures and keep recordings outside the repository. Browser automation alone cannot establish how a screen reader announces a change. The [licence](https://github.com/microsoft/playwright-cli/blob/HEAD/LICENSE) covers the tool itself.

## Reusable ideas

Write the expected outcome before opening the browser. For a modal, track the initial focus, the last tab stop, dismissal and the control that receives focus afterwards. Repeat at the narrowest supported width.

## Related

[Chrome DevTools for agents](chrome-devtools-mcp.md), [axe-core](axe-core.md), [ARIA Authoring Practices Guide](aria-authoring-practices.md)
