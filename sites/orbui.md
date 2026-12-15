---
title: OrbUI
description: "113 animated React components for AI interfaces with design tokens, five motion personalities and a free tier of 20."
url: https://orbui.dev
type: component-library
formats: React component library · motion system · agent prompts · llms.txt
topics: [ai-interfaces, components, motion, agents-and-prompts]
verdict: very-useful
agent: [llms-txt, prompts]
pricing: freemium
licence: "Free tier has 20 components with full source and no account; all 113 plus future components are Pro Lifetime ($19 at review, $69 list price, limited seats). The terms allow use and changes in unlimited personal and commercial projects, including client work, but forbid reselling or sharing the source, building a competing library, or publishing Pro source publicly."
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [assistant-ui, boardui, hexta-ui, thinking-orbs, affectui]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [components](../topics/components.md), [motion](../topics/motion.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# OrbUI

## What it is

OrbUI is a React component library for AI interfaces: chat, agent states, streaming text, tool calls, voice, orbs and image generation. At review it listed 113 components built with Tailwind CSS v4 and Motion, styled only through semantic tokens. Its distinctive idea is a shared motion system with five personalities (Precise, Smooth, Playful, Cinematic and Elastic): pick one and every component follows it. It ships light and dark themes, a deliberate reduced-motion fallback, a Studio for tuning and exporting looks, and an agent prompt for every component.

## When to open it

- When building an AI chat, agent status, voice or streaming interface and you want motion designed in.
- When you need one motion decision for a whole app instead of tuning each component by hand.
- When you want components that read design tokens, so a brand can restyle the library from a small file.
- When waiting states matter: thinking, searching, reasoning, planning and writing each have their own pattern.

## Most useful

- **Motion personalities**: one setting maps to springs, easings, travel and blur across the library.
- **Token layers**: primitives, foundation, theme, motion and an optional skin file; components never read raw colours or sizes.
- **Side-by-side demos**: several examples show the same moment without and with OrbUI.
- **Free tier**: 20 components with full source, no account needed, plus all five motion personalities.
- **Agent prompts**: every component page includes a prompt that adds the component to a project.

## Using it with agents

The site publishes `llms.txt`. Setup needs React 18+, Tailwind CSS v4 and Motion. Each component ships as a prompt for Claude Code, Cursor, Codex or v0, and all 113 prompts are covered by Pro. No MCP server or registry was advertised at review. The site works with the buyer's coding agent; Pro source is behind an account.

## Watch out for

- Pro is needed for 93 of the 113 components, and the terms forbid publishing Pro source in a public repository or package.
- Components require Tailwind v4 and Motion as dependencies, which is a large commitment for a project that uses something else.
- All sales on Pro are final according to its terms.
- Check the included accessibility: the terms put testing responsibility on the buyer, and the site only claims a reduced-motion fallback.

## Reusable ideas

- Make motion a token role: one choice sets springs, curves, distances and blur for every component.
- Keep semantic tokens as the only interface components read, then offer a single skin file.
- Show each new pattern beside the plain version so the value is visible.
- Ship a copyable agent prompt on every component page.

## Related

[assistant-ui](assistant-ui.md), [BoardUI](boardui.md), [HextaUI](hexta-ui.md), [Thinking Orbs](thinking-orbs.md), [affectUI](affectui.md)
