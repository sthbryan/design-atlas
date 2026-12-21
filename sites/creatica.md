---
title: Creatica
description: Open source generator with 59 SVG and PNG background styles, deterministic seeds, CLI, MCP and Figma or code export.
url: https://creatica.app
type: tool
formats: SVG background generators · PNG export · CLI · MCP · Figma and code export
topics: [assets, 3d-and-shaders, agents-and-prompts]
verdict: useful
agent: [mcp, cli]
pricing: freemium
licence: Editor and local generation are free; the engine and packages are MIT at review. Hosted rendering is listed at $7 per month.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [haikei, backgrounds-supply, pattterns, svgbackgrounds]
---
[← Atlas](../site/home.md) · Topics: [assets](../topics/assets.md), [3d-and-shaders](../topics/3d-and-shaders.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Creatica

## What it is

Creatica is an open source generator for SVG backgrounds. At review it offered 59 generators, including waves, blobs, Bauhaus patterns, topography, grain gradients, geometric grids, planets and other abstract styles. Each generator is deterministic: the same settings and seed produce the same image at any resolution. It exports SVG and PNG up to 4K and works with Figma and code.

## When to open it

When a hero, section, card or slide needs a unique background that matches a palette, instead of a stock image. It is useful for landing pages, social cards, presentation covers and decorative empty states. The CLI and MCP let an agent generate backgrounds from a brand palette and reuse the same seed later.

## Most useful

- **Generators**: 59 styles at review, from waves and blobs to topography, grain and geometric grids.
- **Palette control**: swap palettes or paste brand colours, adjust density, shapes and noise.
- **Deterministic output**: re-render the same seed for an identical result at any size.
- **Exports**: clean SVG for web and Figma, PNG up to 4K.
- **CLI and MCP**: `npx @creatica/cli gen wave -o hero.svg` at review; hosted remote MCP on paid plans.
- **Open source**: engine and packages are MIT licensed.

## Using it with agents

Ask the agent to run the CLI with a generator, palette and seed and write the SVG into the repo, so the result is reproducible and versionable. Keep the seed and parameters in the brief so the team can regenerate the background later. Check visual balance and contrast behind text.

## Watch out for

- Generated backgrounds can compete with text; keep contrast and legibility first.
- Hosted rendering and remote MCP are paid at review; local CLI and editor are free.
- MIT covers the engine, not third-party fonts or assets you mix into it.
- The generator styles have defaults that can look generic; tune palette and composition.

## Reusable ideas

- Make decorative generators deterministic and seed-based so results are reproducible.
- Export vector SVG as the primary format with PNG as a fallback.
- Offer a CLI and MCP so agents can generate assets locally.
- Keep an open source engine with a paid hosted option.

## Related

[Haikei](haikei.md), [Backgrounds Supply](backgrounds-supply.md), [Pattterns](pattterns.md), [SVG Backgrounds](svgbackgrounds.md)
