---
title: Salesforce Lightning Design System
description: "Salesforce's SLDS 2 design system: styling hooks as CSS custom properties, components, patterns and AI development guidance."
url: https://www.lightningdesignsystem.com
type: design-system
formats: design system · styling hooks · components · patterns · utility classes · Figma kits · linter · AI development skills
topics: [components, design-tokens, documentation]
verdict: useful
agent: []
pricing: free
licence: "BSD-3-Clause for the @salesforce-ux/design-system npm package at review (2.264.3). The docs are free to read; Salesforce brand marks and product screenshots are not covered."
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
note: "The docs site adds a build hash to every path (for example /2e1ef8501/), so deep links change when the site is rebuilt. Start from the home page."
related: [atlassian-design, carbon-design-system, primer]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [design-tokens](../topics/design-tokens.md), [documentation](../topics/documentation.md)


# Salesforce Lightning Design System

## What it is

Salesforce Lightning Design System 2 (SLDS 2) is the design system for Salesforce's Lightning platform and its products. At review, the home page presents SLDS 2 around an architecture built on CSS custom properties. The docs cover design tokens, styling hooks, utility classes, components, patterns, tools and a section on building with AI, from vibe coding to prompt design.

## When to open it

- When you design dense business software: forms, tables, trees, side navigation and dialogs.
- When you want a design system whose theming is built on CSS custom properties and per-component styling hooks.
- When you need an example of a vendor writing agent and prompt guidance beside its component docs.

## Most useful

- **Styling API**: a styling hook index, global styling hooks and component-level styling hooks, all on CSS custom properties instead of fixed class names.
- **Utility classes**: alignment, border, box, grid, layout, interactions and more, each with examples and its CSS classes.
- **Component docs** split into Usage, Develop, Specifications and Accessibility. Examples at review include Tooltip, Tree Grid, Tree, Vertical Navigation, Empty State, File Selector and Form Element.
- **Patterns**: navigation, system messaging, notifications, in-app feedback, loading, empty states and interaction models.
- **Tools**: Figma kits, starter kits for LWC and React, an SLDS linter and AI development skills.
- **AI section**: a vibe coding workflow that turns a Figma design into component code with Agentforce Vibes and the Figma MCP server, plus agentic patterns, a prompt design guide, conversation design and a section on voice and tone.

## Using it with agents

No public `llms.txt`, MCP server or CLI for the documentation was found at review; the `/llms.txt` path returned 404. SLDS does publish agent-facing material as docs: AI development skills, agentic patterns, a prompt design guide and the Agentforce Vibes workflow with Figma MCP. Those are pages to read, not an endpoint an agent can query.

## Watch out for

- SLDS 2 is Salesforce's platform language. Outside Salesforce it is a strong reference for styling hooks and docs structure, not a drop-in theme for a marketing site.
- Deep links carry a build hash and break between rebuilds. Navigate from the home page or search inside the site.
- The npm package and the docs can move at different speeds. Check npm for the current version before pinning one.
- BSD-3-Clause covers the code package. Salesforce logos, illustrations and product screenshots are not included.

## Reusable ideas

- Name styling decisions as hooks, global and per component, so a theme change updates every component at once.
- Give each component fixed tabs for usage, development, specifications and accessibility.
- Treat agent guidance (prompt elements, context, guardrails, patterns) as part of the design system, next to the component docs.

## Related

[Atlassian Design](atlassian-design.md), [Carbon Design System](carbon-design-system.md), [Primer](primer.md)
