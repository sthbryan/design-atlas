---
title: Shader Gradient
description: Web editor, Figma and Framer plugins and an MIT React component for looping 3D shader gradients.
url: https://shadergradient.co
type: tool
formats: gradient editor · Figma plugin · Framer component · React package
topics: [3d-and-shaders, motion, assets]
verdict: useful
agent: []
pricing: freemium
licence: "The React packages are MIT, as stated in the repository README and on npm for `@shadergradient/react` at review. The hosted editor and plugins are a proprietary product: the Figma plugin lists a free Basic tier and a Pro plan at $2 a month with all controls and GIF or WebM export."
licence_class: mixed
licences:
  code: open-source-permissive
reviewed: 2026-12-15
status: active
related: [unicorn-studio, haikei, shaders, paper-shaders]
---
[← Atlas](../site/home.md) · Topics: [3d-and-shaders](../topics/3d-and-shaders.md), [motion](../topics/motion.md), [assets](../topics/assets.md)

# Shader Gradient

## What it is

Shader Gradient makes moving 3D shader gradients that can live on a web page or in a design file. The same look is offered as a browser editor, a Figma plugin, a Framer component and a React package that renders the gradient on a canvas with three.js. The editor controls shape, colours, noise, spiral, speed, grain, lighting, position, rotation and animation, so a gradient is a set of parameters rather than a fixed image. The site is a Framer-built page with a full-screen moving gradient behind its headline, and the project is built by Ruucm and Seungmee (about 3,400 GitHub stars at review).

## When to open it

- When a hero or section needs a looping gradient background as live code instead of a video or a static image.
- When you design in Figma or Framer and want the same animated gradient to export or move onto the canvas.
- When you need a small React component for a 3D gradient and can choose props in code.

## Most useful

- **Web editor**: `/customize` has Shape, Colors, Motion and View tabs. Its query string stores the full preset (shape, three colours, camera, lighting, grain, speed, density and more), so a tuned look can be shared as a URL.
- **React package**: the README installs `@shadergradient/react` with `@react-three/fiber`, `three`, `three-stdlib` and `camera-controls`. It works with React 18 or 19, and the README lists matching dependency versions, including R3F v9 with React 19 for Next.js 15 App Router. At review npm listed version 2.4.20.
- **Figma plugin**: the free Basic tier offers unlimited gradient snapshots and basic controls. Pro at $2 a month adds the full controls, unlimited GIF and WebM export, looping export and moving gradients on the Figma canvas; the trial needs no payment.
- **Framer option**: the site offers a Framer plugin and a Remix link alongside the Figma plugin and React component, so the same look can be placed in a Framer page.

## Using it with agents

No MCP server, API, CLI, `llms.txt` or agent guide was found at review. An agent can still work with the React package through its README, props and npm package, and can reuse a preset by reading the query string of a `/customize` URL. The visual editor and plugins are human-facing, so a practical split is for a designer to tune the gradient and hand the preset or component code to the agent.

## Watch out for

- For agents there is no published agent channel: the React code and docs are the path, and the README's compatibility matrix matters when installing the Three.js dependencies.
- The licence differs by what you take. The React packages are MIT, while the hosted editor and plugins are proprietary and the Figma plugin's advanced controls and exports need the $2 a month Pro plan. The pricing page reviewed was the Figma plugin's; check the Framer listing separately.
- Animated shader canvases add GPU and battery cost. Test on low-end devices and offer a static gradient or reduced-motion fallback.
- A gradient behind text can hurt legibility; check contrast over the moving colours, not only over a still frame.

## Reusable ideas

- Encode every visual preset in the URL, so designs can be shared, bookmarked and recreated from parameters.
- Ship one effect as a design plugin and a framework component so design and production use the same output.
- Keep the renderer package small and move optional UI controls into a separate package, as the v2 split does.
- Offer a free tier for basic snapshots and charge a small monthly fee for exports and looping, matching price to production use.
- Let the hero of the product page be the product itself: a full-bleed moving gradient.

## Related

[Unicorn Studio](unicorn-studio.md), [Haikei](haikei.md), [Shaders](shaders.md), [Paper Shaders](paper-shaders.md)
