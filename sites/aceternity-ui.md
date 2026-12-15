---
title: Aceternity UI
description: 200+ React and Tailwind landing-page components, blocks and templates; 118+ components free, All-Access paid from $169 one-time.
url: https://ui.aceternity.com
type: component-library
formats: React component library for landing pages · blocks · templates · micro-interactions · MCP server
topics: [components, motion, inspiration, landing-pages]
verdict: very-useful
agent: [mcp]
pricing: freemium
licence: Free core of 118+ components at review; a one-time "All-Access" pass from $169 for lifetime access to premium blocks and templates (individual templates $79), with commercial use allowed and its own refund policy
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [magic-ui, motion-primitives, shadcn-ui, reactbits, kinetics]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [motion](../topics/motion.md), [inspiration](../topics/inspiration.md), [landing-pages](../topics/landing-pages.md)

# Aceternity UI

## What it is

A library of components, blocks, templates, landing pages and micro-interactions for landing pages, built with React, Tailwind CSS and Motion. At review the site states 200+ production-ready pieces in total, while its agent page lists 118+ components, 185+ blocks, 17 templates and 5 landing pages, and the home page claims 120,000+ founders, developers and creators use it (figures stated by the site itself).

## When to open it

When a project needs eye-catching visual effects (animated backgrounds, bento grids, shaders) for a landing page or product page, rather than flat application components.

## Most useful

Categories with several variants each: heroes, feature sections, bento grids, logo clouds, shaders, background effects, cards, navbars, footers, pricing and testimonials. Three ways to consume it: copy-paste the code, install via shadcn CLI or npm, or let an agent install through MCP. Free components number 118+ at review; blocks, templates and landing pages are mostly paid, with templates at $79 each or in All-Access from $169 one-time.

## Using it with agents

Aceternity now documents connecting Claude Code, Codex, Cursor, Copilot, Gemini CLI, Windsurf, v0, Lovable and other MCP agents to its registry; the setup guide is at `/docs/cli`. Once connected, you describe the section you need, such as a pricing section with a spotlight, and the agent pulls real Aceternity code into your repo.

## Watch out for

It depends on Motion, a heavier dependency than plain CSS: watch bundle size if many animated components are used at once. The more elaborate blocks and templates (large bento grids, shaders) sit behind the paid tier; the free tier covers 118+ components at review.

## Reusable ideas

- Showcase several variants of the same visual pattern as a reference gallery before picking a style
- Isolate "expensive" effects (shaders, particles) into separate components and only load them where they pay off
- Offer installation at three levels (copy, npm, CLI) depending on how much control the developer wants

## Related

[Magic UI](magic-ui.md), [Motion Primitives](motion-primitives.md), [shadcn/ui](shadcn-ui.md), [React Bits](reactbits.md), [Kinetics](kinetics.md)
