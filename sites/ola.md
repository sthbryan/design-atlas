---
title: Ola
description: Small JavaScript library that interpolates numbers in real time, with no tick loop, for custom canvas and DOM motion.
url: https://github.com/franciscop/ola
type: js-library
formats: JavaScript library · ES module and CDN script
topics: [motion]
verdict: niche
agent: []
pricing: free
licence: MIT, per the repository licence at review.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [animejs, shifty, gsap]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md)

# Ola

## What it is

Ola is a small JavaScript library by Francisco that smoothly interpolates numbers over time. You wrap one or more values in `Ola()`, set new targets, and read the current value whenever you paint. The value is computed from elapsed time on read, so there is no tick or update call to schedule. It works with a single number, an object of named properties or an array of numbers, and each instance is independent. The npm package was 1.2.2 from October 2026, the repository had about 2k stars and a last push on 24 October 2026 at review.

## When to open it

- When a custom loop (canvas, WebGL uniforms, transforms set from script) needs values to glide instead of jump.
- When you animate many independent numbers, such as particle positions or counters, and want a small dependency.
- When a target changes while a transition is still running and you want the change to stay smooth.
- When you only need interpolation and plan to write the rendering yourself.

## Most useful

- **Simple API**: `Ola({ x: 0, y: 0 }, 300)` creates values with a 300 ms default duration. Set a target with `.set({ x: 100 })` or by assigning the property. Read `.x` at any time.
- **Numbers, objects and arrays**: use a single number with the `.value` property, named properties for coordinates, or an array for a set of heights. A thousand independent instances is a documented pattern.
- **No tick loop**: because values come from equations, the library calculates a property only when it is read, and only the property you asked for.
- **Smooth retargeting**: the README compares a mid-transition update to other tweening libraries and shows Ola continuing smoothly from the current value instead of drawing a harsh corner.
- **Delivery**: install from npm or load the CDN script, then read the readme for the API.

## Using it with agents

No llms.txt, MCP server, agent skill, CLI or separate documentation site was found at review. The repository readme is the documentation. The package shares no TypeScript definitions at review, so an agent has to read the readme and the small API. This is an easy library to delegate: describe the target numbers and duration, then ask the agent to read values in your render loop.

## Watch out for

- It does one thing. The readme documents interpolation only; easing curves, timelines, sequencing, SVG and DOM rendering are left to your own code.
- No TypeScript types were in the npm package at review, and no API reference site exists.
- It is a small project maintained by one author. Check recent releases before depending on it for a large product.
- The package name is generic, so confirm you install `ola` from this project and not a similarly named package.
- The library calculates values on read. If you read a value every frame but never re-render, you still pay the read, so pair it with an actual render loop.

## Reusable ideas

- Compute in-between values from elapsed time at read time instead of ticking every animated object on a timer.
- Keep each instance independent so many of them scale without shared state.
- Re-target an in-flight transition from the current value to avoid a visible jump.
- One duration parameter in milliseconds, overridable when a single move should be faster or slower.

## Related

[Anime.js](animejs.md), [Shifty](shifty.md), [GSAP](gsap.md)
