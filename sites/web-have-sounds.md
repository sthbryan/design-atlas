---
title: Web Have Sounds
description: Zero-dependency Web Audio library that synthesises UI cues and looping states at runtime, with an agent skill.
url: https://github.com/NormVg/web-have-sound
type: js-library
formats: Web Audio synthesis · named interaction sounds · loops · data-attribute binding · custom sound registration · agent skill
topics: [sound]
verdict: useful
agent: [skill]
pricing: free
licence: MIT, stated in the repository. No audio assets are bundled, so no separate sound licence applies.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [cuelume, web-kits-audio, sfx-kit]
---
[← Atlas](../site/home.md) · Topics: [sound](../topics/sound.md)

# Web Have Sounds

## What it is

Web Have Sounds is a small JavaScript and TypeScript library that generates interface sounds in the browser with the Web Audio API. It has named one-shot cues, tweakable sound "feels", declarative binding through data attributes, and loops for states such as loading or processing. Nothing is downloaded at runtime, because nothing is bundled.

## When to open it

- When you want interface sound without shipping audio files.
- When a long-running state should have a sound that loops and stops with the state.
- When an agent should add sound from code rather than from an asset pack.

## Most useful

- One API for both one-shots and loops, which most cue libraries split across two systems.
- Data-attribute binding, so markup can declare which sound an element plays.
- Custom sound registration when the built-in cues are not the right character.

## Using it with agents

The repository documents an installable agent skill, so an agent can add cues and loops with the library's own conventions. The code is plain TypeScript, so it also works as a normal dependency.

## Watch out for

- Synthesised sounds are recognisably synthetic; they will not pass as recorded foley.
- Browsers require a user gesture before audio, so the first cue has to be tied to interaction.
- A looping sound needs a stop path on every exit, including errors.

## Reusable ideas

- Bind sounds declaratively so interaction code does not grow sound calls everywhere.
- Treat sound as a state, with an explicit start and stop, not only a one-shot.

## Related

[Cuelume](cuelume.md), [@web-kits/audio](web-kits-audio.md), [SFX Kit](sfx-kit.md)
