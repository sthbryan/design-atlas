---
title: Style Dictionary Configurator
description: Browser tool for trying Style Dictionary token transforms and seeing platform output without a local build.
url: https://configurator.tokens.studio/
type: tool
formats: Style Dictionary configuration · in-browser transform preview · web component
topics: [design-tokens]
verdict: niche
agent: []
pricing: not-stated
licence: No price and no licence were stated on the configurator page or its documentation at review. Treat it as a place to experiment, not as a component you may redistribute.
licence_class: not-stated
reviewed: 2026-12-07
status: active
related: [tokens-studio, design-token-kit, winden-tokens]
---
[← Atlas](../site/home.md) · Topics: [design-tokens](../topics/design-tokens.md)

# Style Dictionary Configurator

## What it is

The Style Dictionary Configurator is a browser interface for Style Dictionary, the token build tool. It lets you load token input, change transforms and formats, and see the output for a platform without installing Style Dictionary and running a local build. Tokens Studio publishes it alongside its own token tooling, and the repository describes a reusable web component.

## When to open it

- When a token file produces the wrong CSS and you want to test transforms before editing a build.
- When you are deciding on a Style Dictionary configuration and want a quick loop.
- When you are teaching how token transforms work and need something runnable in a browser.

## Most useful

- A fast edit and preview loop for transforms and formats.
- A way to see how the same tokens become CSS, SCSS or platform specific output.
- Documentation that ties the configurator back to the Style Dictionary workflow in Tokens Studio.

## Using it with agents

No agent channel was documented at review: there is no MCP server, CLI or API for the configurator itself. An agent working with Style Dictionary uses the underlying package and a local build instead.

## Watch out for

- Neither pricing nor licence is stated, so do not treat the configurator or its web component as reusable code.
- It configures Style Dictionary rather than replacing it; the real build still belongs in the project.
- Output shown in the browser is a preview, not a verified build artefact.

## Reusable ideas

- Put a transform playground next to token documentation, so people can test a change before a build.
- Show the same input against several platform outputs in one view.

## Related

[Tokens Studio](tokens-studio.md), [Design Token Kit](design-token-kit.md), [Winden Tokens](winden-tokens.md)
