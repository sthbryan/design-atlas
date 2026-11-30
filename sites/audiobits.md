---
title: AudioBits
description: Procedural blend of Web Audio synthesis and catalog sounds installed as editable source, with an agent skill.
url: https://www.audiobits.dev/
type: sound-library
formats: sound library · JS library · shadcn registry · agent skill
topics: [sound, components]
verdict: useful
agent: [registry, skill, mcp]
pricing: free
licence: "Free / repository MIT; catalog source you copy is 0BSD. The npm runtime is separate from the copied recipes, so you can inspect both."
licence_class: mixed
licences:
  code: open-source-permissive
  assets: public-domain
reviewed: 2026-11-29
status: active
related: [uisfx, soundcn, sensory-ui, web-kits-audio]
---
[← Atlas](../site/home.md) · Topics: [sound](../topics/sound.md), [components](../topics/components.md)

# AudioBits

## What it is

AudioBits is a procedural sound library for the web by joacod. Instead of shipping audio files, it builds sound effects in the browser from editable recipes and a small npm runtime. The public catalog at review held eight interactive experiences, such as Lightsaber and Energy Charge, plus thirteen one-shot and sustained sounds, such as Confirmation, Whoosh, Impact and a Rock drum kit. You can play and adjust each item on the site, then install a recipe as source with the shadcn registry or build from the runtime directly.

## When to open it

Open it when you want interface sounds that model game feel or musical interaction rather than short clicks, or when you need a sound whose pitch, brightness or intensity can follow live application state. It also helps when a team wants versioned JSON recipes they can diff and remix instead of replacing binary assets.

## Most useful

- **Catalog breadth**: lightsaber, thruster, rift and groove-mixer experiences over a set of short confirmation, impact, whoosh and power-up sounds
- **Editable recipes**: sounds are data with parameters and seeds, so the same recipe can be replayed or tuned without editing audio
- **Clean install**: `npx shadcn@latest add joacod/audiobits/<item>` copies recipe source into your project and the runtime comes from npm
- **Agent path**: an official AudioBits skill helps coding agents create and wire sounds, and optional MCP tooling is documented for complex workflows

## Using it with agents

The project ships an agent skill, a shadcn registry item list and an optional MCP server, so agents can install a recipe, inspect editable source and connect controls. Ask the agent to map sounds to real outcomes, keep a mute switch and play only after a user gesture. Browser support is still centered on current Chromium, so verify in the target browsers before shipping.

## Watch out for

- The library is young (version 0.7.0 at review), so pin the runtime and expect API changes
- Audio starts only after a user gesture, so bind play to a click, key or pointer event rather than page load
- Interactive examples pair sound with their own visuals and input adapters; installing a recipe copies the sound controller, not the showcase demo
- The optional MCP tooling is local and optional, not a substitute for listening across the project's own interactions

## Reusable ideas

- Treat sounds as versioned recipes with live parameters instead of finished audio files
- Split short UI cues from longer interactive experiences, each with its own playback and lifecycle rules
- Ship a skill that maps agent actions to sound outcomes and cleanup, alongside a registry for human installs

## Related

[UI SFX](uisfx.md), [soundcn](soundcn.md), [sensory-ui](sensory-ui.md), [@web-kits/audio](web-kits-audio.md)
