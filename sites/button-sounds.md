---
title: Button Sounds
description: A free collection of 50+ multi-sampled button sounds with an npm package and React bindings.
url: https://buttons.joshwcomeau.com
type: sound-library
formats: sound library · npm package · React hooks · MP3 and WAV
topics: [sound, components]
verdict: useful
agent: []
pricing: free
licence: Free to use as an npm package and audio assets; no reuse licence text was visible in this review.
licence_class: not-stated
reviewed: 2026-11-29
status: active
related: [soundcn, uisfx, howlerjs, dailysounds]
---
[← Atlas](../site/home.md) · Topics: [sound](../topics/sound.md), [components](../topics/components.md)

# Button Sounds

## What it is

Button Sounds is a free collection of 50+ professionally recorded button sounds by Josh W. Comeau, where each sound has at least 8 samples (4 presses and 4 releases), up to 16 per sound. The multi-sample trick means a repeated click rarely plays the exact same recording twice. The library ships as the `button-sounds` npm package (about 3 kB gzipped, loading Howler on demand) with React hooks, and the audio is available as 192 kbps MP3 or lossless 48 kHz WAV.

## When to open it

When a primary button or toggle needs tactile feedback that does not turn robotic after ten clicks. It is also a good reference for how to wire sounds to press and release events without bundling audio eagerly.

## Most useful

- **Sound Playground**: audition all 50+ sounds on the project page before choosing one.
- **`wireUp` helper**: one call attaches pointer events, preloads only the chosen sound and loads audio from the CDN when needed.
- **React hooks**: `useButtonSounds` covers the common React case without manual listeners.

## Using it with agents

The GitHub README and the vanilla and React docs give an agent everything needed to install the package and wire a button in a few lines. Point the agent at the relevant doc, then verify in the browser that the sound fires on press and release.

## Watch out for

- Audio loads from a CDN by default; self-host if the project needs offline or first-party delivery.
- One site scope only: this library covers button and toggle sounds, not a full UI sound set.

## Reusable ideas

- Ship multiple samples per sound and pick randomly at trigger time, so repetition noise disappears cheaply.
- Lazy-load audio only when the first interaction is wired, so unused sounds cost nothing.
- Bundle the player tiny and let the CDN serve the heavy files.

## Related

[soundcn](soundcn.md), [UI SFX](uisfx.md), [Howler.js](howlerjs.md), [DailySounds](dailysounds.md)
