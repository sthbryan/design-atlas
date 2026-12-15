---
title: Lottie Web
description: Airbnb's original Lottie player for the web, rendering After Effects JSON exports in SVG, canvas or HTML.
url: https://github.com/airbnb/lottie-web
type: js-library
formats: JavaScript library · SVG, canvas and HTML renderers · Bodymovin export plugin
topics: [motion, assets]
verdict: useful
agent: []
pricing: free
licence: MIT for the player and repository code (Airbnb). The Bodymovin plugin for After Effects is listed on aescripts and Adobe Exchange separately.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [lottiefiles, lottielab, rive, useanimations]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md), [assets](../topics/assets.md)

# Lottie Web

## What it is

Lottie Web is Airbnb's open-source player for Lottie animations in the browser. It reads the JSON that the Bodymovin plugin exports from Adobe After Effects and draws the animation with one of three renderers: SVG, canvas or HTML. The repository had about 33k stars, a last push in September 2025 and npm version 5.13.0 from May 2025 at review. Documentation, examples and the FAQ live at airbnb.io/lottie, and Airbnb also maintains players for Android, iOS, React Native and Windows.

## When to open it

- When a designer hands you an After Effects animation as Lottie JSON and you need it on a web page.
- When you compare Lottie players and want the original Airbnb implementation as the baseline.
- When you maintain an existing lottie-web integration and need its API, events or renderer options.

## Most useful

- **One call to start**: `lottie.loadAnimation()` takes the animation data or a path, a container and renderer options such as `renderer: 'svg'`, `'canvas'` or `'html'`, plus loop and autoplay flags.
- **Playback control**: play, pause, stop, go to a frame or time, set speed or direction and play a named segment of the timeline.
- **Renderer settings**: canvas context reuse, `clearCanvas`, `progressiveLoad` and `hideOnTransparent` for SVG, and accessible `title` and `description` fields.
- **Still frames**: take a snapshot of a rendered frame for a poster image.
- **Expressions**: support is limited and documented on the repository wiki. Image sequences, video and audio are not supported.

## Using it with agents

No llms.txt, MCP server, agent skill or API was found at review. The `llms.txt` path on the docs site returns the HTML page, not an index. The npm package ships TypeScript definitions, so an agent can install it and read the type file plus the README. The practical route is to give the agent the Lottie JSON and the airbnb.io/lottie docs, ask it to call `lottie.loadAnimation()` with an explicit renderer, and check the result in a browser.

## Watch out for

- The repository had its last push in September 2025 at review and the npm release was a year old then. The LottieFiles page notes that new work belongs on the dotLottie players, so check maintenance before starting a new project.
- Features differ by renderer. Test the one you ship, not the one in the demo.
- Image sequences, video and audio are out of scope. Expressions cover a subset of After Effects behaviour.
- Large JSON files can be heavy on the main thread and in the DOM. Optimise assets and measure on low-end phones.
- The Bodymovin plugin has its own distribution and install path outside npm. Check its terms before shipping the export workflow.

## Reusable ideas

- Keep one data format and let the player choose the drawing target.
- Put playback controls (segments, speed, direction) in the runtime instead of baking them into each export.
- Expose accessibility title and description in renderer settings, not only in the app markup.
- Offer a frame snapshot as a poster fallback for slow connections or reduced motion.

## Related

[Lottie](lottiefiles.md), [Lottielab](lottielab.md), [Rive](rive.md), [useAnimations](useanimations.md)
