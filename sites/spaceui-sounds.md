---
title: Space UI Sounds
description: "Procedural Web Audio UI sounds with an interactive studio: 27 triggers, brand voice seeds and zero audio files."
url: https://sounds.spaceui.one
type: js-library
formats: JavaScript library · procedural sounds · interactive studio
topics: [sound, motion]
verdict: useful
agent: []
pricing: not-stated
licence: No pricing or licence statement was verified on the homepage at review, so treat the sounds as look-only and check the docs before shipping.
licence_class: not-stated
reviewed: 2026-12-06
status: active
related: [soundcn, uisfx, cuelume, snd]
---
[← Atlas](../site/home.md) · Topics: [sound](../topics/sound.md), [motion](../topics/motion.md)

# Space UI Sounds

## What it is

Space UI Sounds is a procedural UI sound library: 27 triggers (tap, press, release, tick, copy, paste, confirm, deny, open, close, loading, chime, sparkle, toggle, slide and more) synthesized live with the Web Audio API, so no audio files ship. An interactive studio in the browser lets you hear every trigger, tweak the output profile and set a brand voice seed that shifts the tonality and pitch of all sounds into one sonic identity. Install is one npm package with zero dependencies.

## When to open it

- When an interface needs tactile feedback and you do not want an audio asset pipeline.
- When one brand voice should unify every interaction sound in a product.
- When press and release should sound like two parts of one physical action.

## Most useful

- Deterministic procedural cues: the same trigger sounds the same every time, which keeps a product coherent.
- A declarative API (one data attribute per behaviour) so wiring sounds is markup, not code.
- The studio, where output profile and brand voice can be heard before committing.
- Zero dependencies and a tiny footprint compared to sampled audio.

## Using it with agents

No MCP server, llms.txt, CLI or skill was verified at review. The docs and API reference are the integration, so an agent can wire the attributes from the docs once you point it there.

## Watch out for

- No pricing or licence statement was verified at review, so confirm both before shipping.
- Procedural sounds are a taste choice: keep volume low and pair every cue with a visual state.
- Hover sounds in particular need restraint, since they fire constantly.

## Reusable ideas

- Generate cues from one brand seed instead of shipping files, so the whole set retunes together.
- Split press and release into two cues to make controls feel physical.
- Ship an interactive studio so sound choices can be heard, not read about.

## Related

[soundcn](soundcn.md), [UI SFX](uisfx.md), [Cuelume](cuelume.md), [SND](snd.md)
