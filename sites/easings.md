---
title: Easings.net
description: "Open-source cheat sheet of 30 easing functions with live curves, CSS cubic-bezier values and TypeScript code."
url: https://easings.net
type: tool
formats: easing reference · CSS and TypeScript snippets
topics: [motion]
verdict: very-useful
agent: []
pricing: free
licence: "Free to use. The site source code (GitHub ai/easings.net, about 8.7k stars at review) is GPL-3.0. The easing functions are common mathematical formulas; check GPL obligations before reusing the site's code."
licence_class: open-source-copyleft
reviewed: 2026-12-15
status: active
related: [easing-wizard, epic-easing, animista, transitions-dev]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md)

# Easings.net

## What it is

Easings.net is a cheat sheet for easing functions: the curves that set how fast something changes over time. It covers 30 functions across sine, quad, cubic, quart, quint, expo, circ, back, elastic and bounce, in ease-in, ease-out and ease-in-out forms. Each function has an animated preview, a graph, its CSS cubic-bezier form, a PostCSS path and a TypeScript function. The page also shows how to use easing in gradients and keyframes.

## When to open it

- When choosing an easing curve for an entrance, exit or on-screen movement.
- When you need the exact cubic-bezier value or a TypeScript function for a named easing.
- When explaining why linear motion looks mechanical and why an accelerating exit feels wrong.
- When comparing overshoot curves such as back, elastic and bounce against a plain ease-out.

## Most useful

- **Live comparison**: watch a small object move with each curve instead of guessing from the graph.
- **Copyable values**: CSS cubic-bezier declarations and TypeScript functions for every function.
- **Named families**: the standard easing vocabulary is easier to discuss once you see the shapes side by side.
- **Translations**: the sheet has been translated into many languages.
- **Related tooling**: links to a cubic-bezier editor and PostCSS plugins for easing gradients.

## Using it with agents

There is no MCP server, API, CLI or llms.txt at review. It is a static reference page that is easy to read in a browser. An agent can take a cubic-bezier value from the page, but the site gives no rules about duration, frequency or reduced motion.

## Watch out for

- Bounce, elastic and back curves overshoot. In product UI they are rare and often feel gimmicky; prefer a plain ease-out unless the brief asks for a playful feel.
- The site code is GPL-3.0. Using an easing formula in your own code is different from copying the site's source.
- A curve alone is not motion design. Decide whether an element should animate at all, then pick the easing and a duration.

## Reusable ideas

- Let people compare curves with a moving object instead of only a graph.
- Show one easing in every form: CSS, math function, graph and live preview.
- Name the families the same way across docs, code and design discussion.

## Related

[Easing Wizard](easing-wizard.md), [Epic Easing](epic-easing.md), [Animista](animista.md), [Transitions.dev](transitions-dev.md)
