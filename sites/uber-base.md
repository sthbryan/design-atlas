---
title: Uber Base
description: "Uber's design system: principles, design language, components and patterns, plus the open-source Base Web React library."
url: https://base.uber.com
type: design-system
formats: design system · components · patterns · design language · open-source React library (Base Web)
topics: [components, documentation]
verdict: useful
agent: []
pricing: free
licence: "The Base styleguide content belongs to Uber and states no reuse licence. Its open-source React implementation, Base Web (baseweb.design, uber/baseweb), is MIT, with about 9,000 GitHub stars at review."
licence_class: mixed
licences:
  code: open-source-permissive
  assets: not-stated
reviewed: 2026-12-15
status: active
related: [astryx, atlassian-design, carbon-design-system]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [documentation](../topics/documentation.md)


# Uber Base

## What it is

Base is Uber's design system, described as the foundation that unifies interfaces across Uber's products and services. The public styleguide at base.uber.com runs on zeroheight and is organised into System principles, Design language, Components, Patterns and Extension, with sections for Base 2.0, onboarding, screencasts and a style guide app. Uber also publishes Base Web (baseweb.design), an open-source React UI library with its own themes, overrides and a Figma Community kit.

## When to open it

- When designing a consumer app that combines maps, orders, payments and profiles.
- When you want to see how one company separates core components from vertical extensions.
- When you need an open-source React component library with deep theming to build your own system on.

## Most useful

- **Structure**: System principles, Design language (visual styles, expressions, content), Components (usage rules, behaviour, accessibility), Patterns (component combinations and interaction blueprints) and Extension (specialised patterns and asset collections for product verticals).
- **Base 2.0 and What's new**: the changelog and the Base 2.0 page show how the system is changing at review.
- **Base Web**: components from buttons and inputs to datepicker, layout grid and map markers; an Overrides API, configurable themes and the Styletron CSS-in-JS engine; version 18.2.0 at review.
- **Base AI section**: lists Base skills and Base MCP, next to screencasts and playbooks for onboarding.

## Using it with agents

The Base styleguide publishes no `llms.txt`, API or CLI at review. The Base skills and Base MCP pages exist in the navigation but show "This page is private" and ask for Uber SSO, so an agent outside Uber cannot use them. For code, Base Web is an npm package an agent can install and read; no agent-specific docs were found on baseweb.design.

## Watch out for

- The styleguide is written for Uber's products. Its content stays under Uber's copyright and states no reuse licence, so read it as a reference.
- Many components and patterns assume Uber's context (maps, rides, payments). Base Web is the practical open-source part.
- Base MCP and Base skills are private. Do not plan around them.
- Base Web is a versioned library: check its changelog, React version and maintenance status before you adopt it.

## Reusable ideas

- Separate the core system from vertical extensions so product teams can add specialised patterns without growing the base.
- Describe a pattern as a combination of components with an interaction blueprint, not as a new component.
- Keep an open-source React implementation beside the styleguide so teams outside the company use the same code.

## Related

[Astryx](astryx.md), [Atlassian Design](atlassian-design.md), [Carbon Design System](carbon-design-system.md)
