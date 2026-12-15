---
title: gifenc
description: Small, fast pure-JavaScript GIF encoder with a color quantizer and palette mapping, for canvas frames in browser or Node.
url: https://github.com/mattdesl/gifenc
type: js-library
formats: JavaScript library · ESM and CommonJS · browser and Node.js
topics: [assets, motion]
verdict: niche
agent: []
pricing: free
licence: MIT, per the repository licence at review.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [squoosh, shotreel, compresto]
---
[← Atlas](../site/home.md) · Topics: [assets](../topics/assets.md), [motion](../topics/motion.md)

# gifenc

## What it is

gifenc is a pure-JavaScript GIF encoder by mattdesl for turning RGBA frames, such as pixels from a canvas, into an animated GIF. It exposes three small pieces: `quantize` reduces an image to a palette, `applyPalette` maps pixels to palette indexes, and `GIFEncoder` writes frames into a GIF byte stream. The encoder supports still images, animation, transparency and per-frame palettes, works in browsers and Node.js as ESM or CommonJS, and can spread work across web workers. The README claimed a 9 KB footprint before gzip and about 2.1 seconds for 150 frames of 1024 by 1024 pixels with workers in Chrome. The repository had about 524 stars, a last push in September 2024, and npm version 1.0.3 from 2021 at review.

## When to open it

- When a browser tool exports a canvas animation as a GIF and you want to encode locally.
- When a Node script turns a folder of rendered frames into a GIF.
- When you need direct control over palettes and frames, or need the speed of worker-based encoding.
- When the artwork is flat or vector-like, where its quantizer and lack of dithering work well.

## Most useful

- **Three-step pipeline**: call `quantize(data, 256)`, `applyPalette(data, palette)`, then write frames with `GIFEncoder().writeFrame()`, finish with `finish()` and read `bytes()`.
- **Palette formats**: choose between 565, `rgb444` and `rgba4444` for speed and quality, with alpha options such as `oneBitAlpha` and `clearAlpha`.
- **Animation and transparency**: write multiple frames with delays and a palette, or a single image with transparency.
- **Workers**: split frames across web workers for multi-core encoding, as the README benchmark does.
- **Internals explained**: the README describes how GIF encoding works, which helps when tuning colors or debugging odd frames.

## Using it with agents

No llms.txt, MCP server, agent skill, CLI or hosted API was found at review. The README is a compact reference and the API has a small surface, so an agent can read it and build the three-step pipeline. It works in Node for server-side batch jobs and in the browser for client-side exports. Verify the output in a real GIF viewer, since palette and transparency mistakes are easy to miss in raw frame data.

## Watch out for

- The README carries an experimental stability badge. The latest npm release was 1.0.3 from 2021 and the last push was September 2024 at review.
- There is no dithering. Photos, gradients and video footage band badly with the included quantizer, which the README recommends for flat vector-style graphics instead.
- It is an encoder only, with no decoder. You supply RGBA frames and decide timing and looping.
- GIF transparency is one bit. Partial alpha becomes a threshold or is cleared depending on options, so check edges against both light and dark backgrounds.
- File size grows with frame count and dimensions. Reduce frames and colors before encoding on low-power phones.

## Reusable ideas

- Split quantization, palette mapping and encoding into separate calls so each step can be cached, tested or run in a worker.
- Keep the encoder low-level and small, and document its speed tricks instead of hiding them behind presets.
- Offer explicit palette formats as a speed-to-quality dial.
- State the intended input clearly (flat graphics, not photos) so users choose the right tool.

## Related

[Squoosh](squoosh.md), [Shotreel](shotreel.md), [Compresto](compresto.md)
