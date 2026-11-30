---
title: Nexus UI
description: UI sound effects for React and Next.js with a Mac-style preset, registry install and MCP server.
url: https://www.nexus-ui.com/sounds
type: sound-library
formats: sound library · shadcn registry · MCP server
topics: [sound, components]
verdict: useful
agent: [registry, mcp]
pricing: freemium
licence: "Freemium / the core sound library is free for personal and commercial projects via the shadcn CLI; the Pro set unlocks 48 additional sounds and the full plan."
licence_class: mixed
reviewed: 2026-11-29
status: active
related: [uisfx, soundcn, audiobits, sensory-ui]
---
[← Atlas](../site/home.md) · Topics: [sound](../topics/sound.md), [components](../topics/components.md)

# Nexus UI

## What it is

Nexus UI's sounds surface is a library of interface sounds for React and Next.js, made entirely in code with the Web Audio API except for nine recordings. At review it listed 72 sounds: 24 free and 48 Pro, across categories such as Actions, Feedback, Navigation, Notifications, Selection, Movement, Progress, System, Glass, Paper and wood, Arcade, Studio, Devices, Gallery and Recorded sets. Every sound plays on the site, and 196 Nexus components use them on press, toggle, snap, send, drop and success rather than hover.

## When to open it

Open it when a React app wants sound that follows components you already use, for example a pop for a like, a latch for a toggle or a chime for a toast. It is also useful when you need a second voice for the same cues, since the free set can be re-voiced as a Mac or iPhone style across every component.

## Most useful

- **Audition everything**: all 72 sounds and both styles play on the page, sorted by category and searchable, before you pay for Pro
- **One-file free library**: the free set is a single TypeScript module of about 8 KB with no audio files, installed with `npx shadcn@latest add @nexus-labs/ui-sounds`
- **Sound-native helpers**: `playSound`, `useSound`, enable flags, volume and a remembered on/off switch, plus autoplay that stays silent until first interaction
- **Pro depth**: 39 synthesized sounds in glass, paper and wood, arcade, studio, device and gallery sets, plus nine recorded clips that ship inside the package

## Using it with agents

An MCP server lets agents add components by name, and the registry makes sounds installable by name. Point the agent at the sound patterns on the sounds page, require a visible sound switch and keep sounds off hover to match the project's stated tone.

## Watch out for

- Pro prices are early prices that can go up, listed at review as 49.99 dollars a year or 79.99 dollars once
- The recorded set exists because synthesis does not do all moments well, so listen across both rather than assuming one covers the other
- Browsers block audio before a user gesture, so call `playSound` from click, key or pointer events
- Sound is optional and quiet by default here, while in your own app it is on by default, so add a remembered mute from the start

## Reusable ideas

- Let every sound play on the page so a team can audition before committing
- Re-voice one cue set as a second style instead of recording alternatives
- Score component animations with sounds that follow the animation rather than generic clicks

## Related

[UI SFX](uisfx.md), [soundcn](soundcn.md), [AudioBits](audiobits.md), [sensory-ui](sensory-ui.md)
