---
title: SFX Kit
description: 320 tagged CC0 WAV effects, 36 of them interface sounds, with data for choosing, timing and mixing each one.
url: https://github.com/wyzowl/sfx-kit
type: sound-library
formats: WAV effects · JSON metadata · usage guide · catalogue
topics: [sound]
verdict: useful
agent: []
pricing: free
licence: 'CC0 1.0, stated in the repository: commercial use allowed, no credit required.'
licence_class: public-domain
reviewed: 2026-12-07
status: active
related: [soundkit-ui, web-have-sounds, soundcn]
---
[← Atlas](../site/home.md) · Topics: [sound](../topics/sound.md)

# SFX Kit

## What it is

SFX Kit is a downloadable library of 320 WAV effects from Wyzowl, released under CC0. Thirty-six are categorised as interface sounds, and the rest cover the usual game and UI range. What makes it more than a folder of files is the metadata: a `sounds.json`, a guide and a catalogue describe what each sound is for, where it should land and how loud it should be relative to others.

## When to open it

- When you need sound files for a prototype and want the licence question settled immediately.
- When you want guidance on which sound fits a state rather than auditioning 300 files.
- When an agent should pick a sound from structured data instead of guessing a filename.

## Most useful

- CC0 across the library, so no attribution bookkeeping.
- A JSON catalogue with intended use per sound, which is rare for a free pack.
- Mixing and timing notes in the guide, which treat sound as part of interaction design.

## Using it with agents

The repository is designed to be usable by AI tools and pairs structured metadata with the audio, but no MCP server, llms.txt or CLI was documented at review. An agent reads the JSON and the guide from the repo.

## Watch out for

- Only a third of the library is interface sound; the rest skews towards game effects.
- WAV files are large for the web; convert and compress before shipping.
- Metadata is guidance, not a mix: levels still need tuning in context.

## Reusable ideas

- Ship a JSON manifest next to a sound library so tools can choose by intent.
- Write the sync point for each cue, not only its mood.

## Related

[SoundKit UI](soundkit-ui.md), [Web Have Sounds](web-have-sounds.md), [soundcn](soundcn.md)
