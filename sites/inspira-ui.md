---
title: Inspira UI
description: "MIT animated component collection for Vue and Nuxt: 150 components for text effects, backgrounds, cards and visualizations, copied as source."
url: https://inspira-ui.com/docs
type: component-library
formats: Vue components · Nuxt components · text animations · backgrounds
topics: [components, motion, landing-pages]
verdict: useful
agent: [llms-txt]
pricing: free
licence: MIT, stated in the repository LICENSE (about 5k GitHub stars at review); the site is free with no account.
licence_class: open-source-permissive
reviewed: 2026-12-06
status: active
related: [magic-ui, motion-dev, reactbits, shadcn-ui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [motion](../topics/motion.md), [landing-pages](../topics/landing-pages.md)

# Inspira UI

## What it is

Inspira UI is an open-source collection of 150 animated components for Vue and Nuxt, from the unovue team. The catalogue covers text animations (breathing, highlight, scroll swap, variable letter), backgrounds, interactive elements, cards and visualizations. Each component can be previewed, tuned by props and copied as source.

## When to open it

- When you are building in Vue or Nuxt and want the animated-component treatment that React libraries usually get.
- When a landing page needs a text effect or background that is more than a fade.
- When you want to own the code, since the install model is copy the source.

## Most useful

- The text animation set, with named effects you can pick by feel instead of writing keyframes.
- Backgrounds and visualizations in the same collection, so hero sections stay in one style.
- Prop-driven previews, so repeated variants are cheap to try before copying.

## Using it with agents

The docs are the integration: an agent can read the component page, copy the source and adjust props. An llms.txt is published for the docs, and the project is a standard Vue codebase, so no special tooling is needed to consume it.

## Watch out for

- Vue and Nuxt only, so it does not help a React codebase.
- Animated components are easy to overuse, so keep one signature effect per page and respect reduced motion.
- Check the docs version against your Nuxt version before copying, since the collection moves with the ecosystem.

## Reusable ideas

- Organize effects by feel (text, background, interaction) rather than by technique, so they are browsable by intent.
- Preview with adjustable props before offering copy, so the reader explores ideas instead of reading code.
- Keep the whole collection under one licence and one install model to lower the cost of trying it.

## Related

[Magic UI](magic-ui.md), [Motion](motion-dev.md), [React Bits](reactbits.md), [shadcn/ui](shadcn-ui.md)
