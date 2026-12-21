---
title: Funshader
description: Nine animated WebGL shader components, four landing pages and five heroes installed as source with the shadcn CLI.
url: https://funshader.com
type: component-registry
formats: shader component registry (shadcn) · landing pages · hero sections
topics: [3d-and-shaders, components, landing-pages, motion]
verdict: useful
agent: [registry]
pricing: not-stated
licence: The site does not state a licence or price for the shader components and landing pages at review.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [shadertoy, shaders, paper-shaders, reactbits, shadercn]
---
[← Atlas](../site/home.md) · Topics: [3d-and-shaders](../topics/3d-and-shaders.md), [components](../topics/components.md), [landing-pages](../topics/landing-pages.md), [motion](../topics/motion.md)

# Funshader

## What it is

Funshader is a small shadcn-compatible registry of animated WebGL backgrounds and page sections, each installed as source code rather than a runtime package. At review it showed nine shaders, four full scroll-driven landing pages and five single-screen heroes. The shaders are hand-written WebGL1 without three.js, with parameters exposed as props, and the files land under `components/shaders`.

## When to open it

When a hero or landing page needs a live background with a specific behaviour, such as smoke that follows the cursor or a dot globe that turns in perspective. It fits teams already using the shadcn CLI that want to edit the GLSL, not only configure a black-box component. It is less useful for dense app UI.

## Most useful

- **Shaders**: Smoke, Metaballs, Mesh Gradient, Waves, Mesh Drift, Tunnel, Moon Terrain, Dot Globe and Floating Grove, each with tags such as cursor response, OKLab colour or simplex noise.
- **Landing pages**: Nova Agent, Drift, Verdant and Kernel One are complete scroll scenes with video, canvas, interactive sorters or mode switches.
- **Heroes**: Lumora, Zapline, Vela, Synthora and Lumen Index combine cursor-scrubbed video, charts, gradients or node diagrams.
- **Tuning props**: colours, speed, cursor effect, vignette and other uniforms; open the installed files to change the GLSL.
- **Battery and motion guards**: pauses in hidden tabs and offscreen, draws a still frame for reduced motion, and caps DPR at 2.

## Using it with agents

Each shader is a registry item, for example `pnpm dlx shadcn@latest add https://funshader.com/r/metaballs.json`, which copies the component, its preset and shared engine into the project. An agent can install an item through the shadcn registry flow, then set props such as `speed`, `colors`, `cursor` and `vignette`. There is no `llms.txt` or MCP server at review; the shader pages document the available props.

## Watch out for

- The site does not state a licence or price; ask the author before shipping, especially for a client project.
- The collection is small (nine shaders at review) and the site says more are on the way.
- WebGL costs battery and frame time; test on low-end phones and with reduced motion, even though the code pauses offscreen.
- The landing pages bring their own three.js scenes and fonts, so check bundle size before dropping one into an existing site.

## Reusable ideas

- Ship shader effects as source copied into the project, not as an opaque dependency.
- Pause rendering when the tab is hidden or the canvas is offscreen, and draw one still frame for reduced motion.
- Expose visual uniforms as props so designers can tune a shader without editing GLSL.
- Pair a live hero with one clear interaction, such as a cursor pool or a scroll camera move.

## Related

[Shadertoy](shadertoy.md), [Shaders](shaders.md), [Paper Shaders](paper-shaders.md), [React Bits](reactbits.md), [shadercn](shadercn.md)
