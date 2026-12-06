---
title: Anti Studio
description: "Interaction sound design studio and engine: one theme object generates a coherent sound identity, free for personal use."
url: https://anti.fyi
type: tool
formats: sound design studio · Web Audio engine · theme JSON
topics: [sound, motion]
verdict: useful
agent: []
pricing: freemium
licence: Free for personal projects; commercial studio use is 249 dollars per brand at review. The engine and theme format are described as open and documented, but no specific open licence was stated at review.
licence_class: not-stated
reviewed: 2026-12-06
status: active
related: [soundcn, uisfx, spaceui-sounds, snd]
---
[← Atlas](../site/home.md) · Topics: [sound](../topics/sound.md), [motion](../topics/motion.md)

# Anti Studio

## What it is

Anti Studio is a sound design studio and runtime engine for interface sounds. Instead of a pack of finished files, it renders a fixed grammar of interaction sounds from one theme object: change the theme and every sound retunes at once, in key and on brand. The engine is dependency-free, synthesized in real time with Web Audio, and wired by attribute (`Anti.bind()`, `Anti.play('commit')`, `Anti.setTheme(myTheme)`), with example pages for plain DOM, typing, forms and React.

## When to open it

- When a product needs one coherent sound identity across web, mobile and desktop.
- When fast repeats should thin themselves and silence should be the default, which the engine builds in.
- When you want to design the sound by ear in a studio, then ship it as JSON.

## Most useful

- One theme object as the source of truth: material, key, brightness and firmness retune everything.
- Restraint as a feature: silence by default, nothing spikes, repeats get quieter.
- No build step and nothing fetched at runtime, which keeps the integration trivial.
- A documented grammar and format, so hand-written themes play exactly like studio ones.

## Using it with agents

No MCP server, llms.txt, CLI or skill was verified at review. The engine is a single script or import, so an agent can wire it from the docs and examples.

## Watch out for

- Commercial studio use is per brand (249 dollars at review), so budget before adopting it in a product.
- The live engine is Web Audio, so native and game platforms use rendered packs without the live behaviour.
- No specific open licence was stated at review, so confirm the terms before shipping commercially.

## Reusable ideas

- Encode the sound identity as one theme object, so a rebrand is one change.
- Make the off switch and volume ducking first-class, not afterthoughts.
- Ship example pages per interaction family so the grammar is visible in use.

## Related

[soundcn](soundcn.md), [UI SFX](uisfx.md), [Space UI Sounds](spaceui-sounds.md), [SND](snd.md)
