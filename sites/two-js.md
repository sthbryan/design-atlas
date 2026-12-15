---
title: Two.js
description: Renderer-agnostic 2D drawing API in JavaScript, with the same scene graph running in SVG, canvas or WebGL.
url: https://two.js.org
type: js-library
formats: JavaScript library · SVG, canvas and WebGL renderers · TypeScript types
topics: [motion, documentation]
verdict: useful
agent: []
pricing: free
licence: MIT, per the repository licence at review.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [konva, threejs, animejs]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md), [documentation](../topics/documentation.md)

# Two.js

## What it is

Two.js is a two-dimensional drawing library for modern browsers, created by Jono Brandel. It offers one API for shapes, paths, groups and text, and renders the same scene graph in three contexts: SVG, canvas 2D and WebGL. Its design draws on flat motion graphics, so creating and animating vector shapes is concise. The npm package was 0.8.26 in December 2026, the repository had about 8.9k stars and a last push on 15 December 2026 at review. The docs, examples and changelog are at two.js.org.

## When to open it

- When you need flat vector shapes, text and simple motion without a full 3D engine.
- When the same scene must work in SVG, canvas and WebGL, or switch renderers at runtime.
- When you import SVG artwork and want to animate its parts.
- When you want a small scene graph and a built-in animation loop rather than low-level drawing calls.

## Most useful

- **Scene graph**: paths, groups, text, images and basic shapes keep their position, rotation, scale and opacity, so you animate objects, not pixels.
- **Animation loop**: bind an `update` handler and advance properties every frame with `autostart` or your own control.
- **Three renderers**: SVG, canvas and WebGL use the same API. Custom builds can leave out renderers you do not need. The site listed a 54 KB production download at review.
- **SVG import**: `two.load()` sanitises SVG input by removing stylesheets and active content, and external images need an explicit option. `two.interpret()` accepts trusted DOM nodes without sanitising them.
- **Developer ergonomics**: ES modules, direct module imports, and TypeScript definitions in the npm package.

## Using it with agents

No llms.txt, MCP server, agent skill or CLI was found at review; the `llms.txt` path returned 404. The docs and API reference at two.js.org and the TypeScript definitions are the reference for an agent. Because the library is still 0.x, ask the agent to check method names and options against the current docs, then run the page and inspect the result in each renderer you ship.

## Watch out for

- The version is 0.8.26 at review. Expect API changes before 1.0 and read the changelog before upgrading.
- The homepage still explains that builds before v0.7.0-alpha.1 required Underscore and Backbone. Older tutorials may repeat that setup.
- The library is 2D. It has no 3D scene, physics or rich text layout.
- Check which features each renderer supports. SVG and canvas do not behave identically in every edge case.
- `two.interpret()` does not sanitise its input, so use it only on trusted DOM.

## Reusable ideas

- One scene graph with swappable renderers lets a project trade file size, text quality and speed without rewriting the scene.
- A sanitised import path with a separate trusted escape hatch is a clean contract for loading user SVG.
- An update event gives simple animation loops a home without making every user wire `requestAnimationFrame`.
- Modular imports and custom builds keep unused renderers out of the bundle.

## Related

[Konva](konva.md), [Three.js](threejs.md), [Anime.js](animejs.md)
