---
title: Konva
description: 2D canvas scene graph for interactive editors, whiteboards and diagrams, with drag, transforms, filters and export.
url: https://konvajs.org
type: js-library
formats: JavaScript library · Canvas 2D scene graph · React, Vue, Svelte and Angular wrappers · llms.txt
topics: [components, motion]
verdict: very-useful
agent: [llms-txt]
pricing: free
licence: MIT, per the repository LICENSE at review. No licence key is needed.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [two-js, threejs, lume]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [motion](../topics/motion.md)

# Konva

## What it is

Konva is an open-source 2D HTML5 canvas framework for interactive graphics: design editors, whiteboards, diagrams, annotations, maps and similar tools. It gives canvas a scene graph of stages, layers, groups and shapes, so every shape has events, drag behaviour, transforms, animations, caching and export instead of raw drawing commands. The npm package was 10.14.0 in December 2026; the repository had about 15.2k stars and a last push on 9 December 2026 at review. Official wrappers exist for React (`react-konva`), Vue, Svelte and Angular. The project began as a fork of KineticJS, is MIT licensed and is maintained since 2015 according to the site.

## When to open it

- When you build a canvas editor, whiteboard, diagram, annotation layer or map tool.
- When users need to select, drag, resize and rotate objects, and you want a transformer control built in.
- When you need shape events, hit testing and layering with a scene graph rather than hand-written canvas code.
- When a React, Vue, Svelte or Angular app needs canvas graphics with a wrapper for its framework.

## Most useful

- **Stage, layer, group, shape**: each layer is a separate canvas, each shape is an object with its own state, and events bubble and delegate through the node tree.
- **Interaction**: drag and drop, a built-in transformer for resize and rotate handles, and pointer and touch input through one event system.
- **Drawing features**: animations and tweens, filters, caching, and export of a stage or node to a canvas, data URL or Blob at a chosen pixel ratio.
- **Performance controls**: import only the core plus the shapes you use from `konva/lib/Core` and shape modules to keep the bundle small.
- **Developer tools**: a `konva-devtool` extension for Chrome shows Konva objects and their properties instead of only the canvas element.
- **Demo sandboxes**: the docs include a canvas editor, free drawing, image crop and window frame designer.

## Using it with agents

Konva publishes a real `llms.txt` at konvajs.org/llms.txt. At review it described the stage, layer, group and shape hierarchy, shapes, animations, events, drag and drop, filters and framework integrations. No MCP server or agent skill was found. The npm package ships TypeScript definitions, and the docs have tutorials and an API reference. Tell the agent to fetch `llms.txt` first, then the relevant docs page, before writing canvas code.

## Watch out for

- It is canvas 2D only. There is no WebGL or 3D, and canvas content has no automatic accessible DOM tree, so plan fallbacks and labels yourself.
- Each layer adds another canvas element. Many layers can cost memory and draw time, so group shapes inside fewer layers when possible.
- The README promotes Polotno, a commercial editor SDK from the maintainers. It is optional, but expect an upsell in the docs.
- Konva has had major versions with breaking changes. Pin the version and read the changelog during upgrades.
- The core build leaves out shapes and filters by design. Remember to import the shape modules you use.

## Reusable ideas

- Model canvas drawing as a scene graph with a dedicated transformer control instead of app-specific handles.
- Use one event system for mouse, pen and touch, with bubbling like the DOM.
- Let layers map to canvases but groups map to logical structure, so authors can choose the trade-off.
- Publish a devtool that exposes objects inside a canvas, where browser inspectors normally show nothing useful.
- Ship an llms.txt that explains your object model to agents before dumping an API list.

## Related

[Two.js](two-js.md), [Three.js](threejs.md), [Lume](lume.md)
