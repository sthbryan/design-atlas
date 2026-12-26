---
title: ARIA Authoring Practices Guide
description: "W3C reference for accessible widgets: the roles, states and keyboard behaviour each pattern needs, with a working example to compare against."
url: https://www.w3.org/WAI/ARIA/apg/
type: guidelines
formats: widget patterns · ARIA roles and states · keyboard interaction · working examples
topics: [accessibility, components, ux-patterns, documentation]
verdict: very-useful
agent: []
pricing: free
licence: Published by W3C under its document licence, which permits reuse with attribution. The example code is covered by W3C's software licence.
licence_class: cc-attribution
reviewed: 2026-12-07
status: active
related: [react-aria, axe-core, radix]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [components](../topics/components.md), [ux-patterns](../topics/ux-patterns.md), [documentation](../topics/documentation.md)

# ARIA Authoring Practices Guide

## What it is

The ARIA Authoring Practices Guide is the W3C reference for accessible widget behaviour. Each pattern names the roles and states a widget needs, describes the keyboard interaction it must support, and links to a working example. It is explicitly non-normative, but it is what teams cite when they argue about a combobox.

## When to open it

- Before building any interactive component: dialog, tabs, menu, listbox, combobox, tree, grid.
- When a keyboard review fails and you need the expected key behaviour, not an opinion.
- When reviewing a component library's claims about accessibility.

## Most useful

- Keyboard interaction tables per pattern, which are the part most hand-rolled widgets miss.
- The role and state list per pattern, so ARIA is added for a reason rather than by habit.
- Working examples that show the pattern end to end.

## Using it with agents

No MCP server, CLI or llms.txt was documented at review. An agent can read the pages, but the guide is written for people and expects judgement about when a pattern applies.

## Watch out for

- ARIA attributes do not make a broken widget accessible; behaviour and focus management come first.
- The guide covers widgets, not page structure, forms or content decisions.
- It is non-normative and occasionally lags newer platform behaviour, so verify against the latest WAI material.

## Reusable ideas

- Take the keyboard table as the acceptance criteria for a component.
- Link each component in a design system to the pattern it implements.

## Related

[React Aria](react-aria.md), [axe-core](axe-core.md), [Radix](radix.md)
