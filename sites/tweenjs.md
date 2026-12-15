---
title: TweenJS
description: Part of CreateJS, a chained tweening library for JavaScript object properties and CSS styles, last updated in 2023.
url: https://github.com/CreateJS/TweenJS
type: js-library
formats: JavaScript library · CreateJS suite · npm package tweenjs
topics: [motion]
verdict: niche
agent: []
pricing: free
licence: MIT, per the repository licence and package metadata at review.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [shifty, gsap, ola]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md)

# TweenJS

## What it is

TweenJS is a chained tweening library in JavaScript and part of the CreateJS suite from gskinner.com. It was made to fit EaselJS but does not depend on it, although it uses the CreateJS Ticker and Event classes by default. You build a tween as a chain of steps (`to`, `wait`) and actions (`call`, `set`, `play`, `pause`) around a target object. A Timeline class groups and controls tweens together, and the Ease class supplies easing functions driven by a single progress ratio. It tween numeric object properties and some CSS style properties. The repository had about 3.7k stars and its last push was in December 2023 at review; npm `tweenjs` was 1.0.2 from 2017 and the newest GitHub release shown was 1.0.0 from 2017.

## When to open it

- When you maintain an older CreateJS or EaselJS project and need its tween API.
- When you want short chained tweens on canvas or DOM properties without adopting a larger animation framework.
- When you need a small deterministic timeline where steps can be positioned and reused.

## Most useful

- **Chained API**: `createjs.Tween.get(target)` followed by `.to({ x: 300 }, 400)`, `.set({ label: 'hello' })`, `.wait(500)` and `.call(onComplete)`.
- **Steps and actions**: steps have a duration and are deterministic, so a tween's position can be set exactly. Actions run between steps in order.
- **Configuration**: options such as `loop`, `useTicks`, `css` for CSS property mapping and `ignoreGlobalPause` can be passed when the tween is created.
- **Groups**: the `Timeline` class synchronises several tweens and controls them as a group.
- **Replacing tweens**: pass a flag to `Tween.get` to remove existing tweens on the same target before starting a new one.

## Using it with agents

No llms.txt, MCP server, agent skill or CLI was found at review. The `llms.txt` path on createjs.com returns the site HTML, not an index. There are no TypeScript definitions in the npm package at review. The README and createjs.com docs are the reference. An agent can work from the short API, but you should check the browser result because the library writes to the global `createjs` namespace.

## Watch out for

- Development is quiet: last push December 2023, npm release 1.0.2 from 2017 and a 2017 GitHub release at review. Evaluate maintenance before starting new work.
- Actions such as `call` and `play` are guaranteed to run in order but not at the exact timeline moment, and the README warns this can give indeterminate results when tweens interact.
- `css: true` maps only some CSS properties. Use `set` or a render callback for the rest.
- The browser build expects a script tag and the `createjs` global. Module setups need extra care.
- For a new React or web UI project, newer engines have more features, maintenance and agent support.

## Reusable ideas

- A chainable builder turns a timeline into readable method calls.
- Separate deterministic timed steps from actions that happen between them, and document the difference.
- A timeline object lets several tweens be played, paused or positioned as one group.
- Easing functions can take a single linear progress value as their whole contract.

## Related

[Shifty](shifty.md), [GSAP](gsap.md), [Ola](ola.md)
