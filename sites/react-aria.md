---
title: React Aria
description: Adobe's unstyled React components and hooks with ARIA semantics, focus management, keyboard behaviour and i18n built in.
url: https://react-aria.adobe.com/
type: component-library
formats: React components · hooks · ARIA patterns · focus management · i18n · MCP server · llms.txt · agent skill
topics: [accessibility, components]
verdict: very-useful
agent: [mcp, llms-txt, skill]
pricing: free
licence: Apache-2.0, stated in the repository for React Aria.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [aria-authoring-practices, radix, axe-core]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [components](../topics/components.md)

# React Aria

## What it is

React Aria is Adobe's unstyled component and hook layer for React. Components carry the ARIA roles, states, focus management and keyboard behaviour for a widget while you own every visual decision. It documents which screen readers and browsers each component was tested against, and covers internationalisation across many languages and calendar systems.

## When to open it

- When you are building a design system and do not want to reimplement focus traps, typeahead and RTL.
- When a component needs the APG keyboard table implemented rather than approximated.
- When an agent should build interactive components with correct semantics.

## Most useful

- Hooks for the hard parts (`useButton`, `useDialog`, `useSelect`) separate from rendering.
- Documented accessibility testing per component, which is uncommon.
- Three agent channels: an MCP server, a live llms.txt and an installable skill.

## Using it with agents

The site publishes an llms.txt listing the component documentation as Markdown pages, an MCP server, and an agent skill installable from the docs site. All three are first-party, which makes it one of the better agent-ready component sources.

## Watch out for

- Unstyled means you supply the design; it is not a visual library.
- React only, and the API surface is large.
- Accessibility testing claims are per component; check the ones you actually use.

## Reusable ideas

- Separate behaviour from presentation in your own system the way these hooks do.
- Publish an llms.txt next to component docs so agents read the same source as people.

## Related

[ARIA Authoring Practices Guide](aria-authoring-practices.md), [Radix](radix.md), [axe-core](axe-core.md)
