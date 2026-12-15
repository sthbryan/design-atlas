---
title: Shifty
description: Lightweight TypeScript tweening engine with promises, playback control and hooks, built to sit under custom animation code.
url: https://github.com/jeremyckahn/shifty
type: js-library
formats: JavaScript and TypeScript library · UMD, ESM and CommonJS · TypeDoc API reference
topics: [motion]
verdict: useful
agent: []
pricing: free
licence: MIT, per the repository licence at review.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [gsap, ola, animejs]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md)

# Shifty

## What it is

Shifty is a TypeScript tweening engine by Jeremy Kahn, built as a low-level animation library. It calculates in-between values for tweened properties and leaves rendering to the caller. Its core promises are speed, playback control for each tween, hooks at key lifecycle points and Promise support, so an animation can be awaited. It packages easing formulas, including Bezier curves adapted from Scripty2, and works in browsers and Node 10 or newer. The npm package was 3.0.9 from November 2026, the repository had about 1.7k stars and a last push on 7 December 2026 at review. API documentation is published with TypeDoc on GitHub Pages.

## When to open it

- When you need tween math inside your own animation layer for DOM, canvas, WebGL or another renderer.
- When animation sequences should read like async code with `await`.
- When you want playback control and lifecycle hooks per tween without pulling a full animation framework.
- When you build a higher-level tool on a small, unopinionated engine.

## Most useful

- **`tween()` API**: pass `render`, `easing`, `duration`, `from` and `to`. The render callback receives the current values, and the returned promise resolves when the tween finishes.
- **Reusable tweenables**: the result includes a tweenable whose state you can tween again, so one object can chain moves without rebuilding configuration.
- **Easing**: named formulas such as `easeInOutQuad` plus custom curves and Bezier helpers.
- **Async support**: tweens are thenables and work with `async`/`await`.
- **Playback and hooks**: control a tween and extend the lifecycle, which is why the README calls it a base for higher-level tools.
- **Module support**: UMD, ESM and CommonJS builds, with separate browser and Node entry points.

## Using it with agents

No llms.txt, MCP server, agent skill or CLI was found at review. The TypeDoc site at jeremyckahn.github.io/shifty/doc/ and the README are the reference. Because the engine is typed and renderer-agnostic, an agent can write a small render function and a test to check values. Ask it to check whether it is reading docs for version 3, since the README keeps a v2 documentation link for older code.

## Watch out for

- Shifty computes values but does not render anything. You write the `render` function and decide whether it drives styles, canvas or shaders.
- Version 3 renamed much of the API compared with v2, for example `step` became `render` and `set()` became `setState`. Old tutorials and legacy branches can mislead.
- In Jest, the scheduler can keep an open handle. The README recommends `shouldScheduleUpdate(false)` in test setup.
- The documentation site covers the latest version, while older versions point to separate legacy docs. Check the version selector.
- No agent channel is published, so provide the README or TypeDoc page to your agent as context.

## Reusable ideas

- Pass a render callback to a tween so the engine stays independent of DOM, canvas or any renderer.
- Make tweens awaitable, so complex choreography uses normal async control flow.
- Keep the library at the minimum useful core and expose lifecycle hooks for higher-level tools to build on.
- List breaking changes with old and new names in the README when shipping a major version.

## Related

[GSAP](gsap.md), [Ola](ola.md), [Anime.js](animejs.md)
