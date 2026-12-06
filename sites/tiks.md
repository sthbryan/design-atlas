---
title: tiks
description: Procedural UI sounds for the web with zero audio files, four themes and framework adapters.
url: https://rexa-developer.github.io/tiks
type: js-library
formats: JS library · Web Audio synthesis
topics: [sound]
verdict: useful
agent: []
pricing: free
licence: "Free / MIT licence stated in the repository and on the site."
licence_class: open-source-permissive
reviewed: 2026-11-29
status: removed
note: Removed 2026-12-06; canonical source is hosted on GitHub; the atlas no longer lists GitHub-hosted sources.
related: [uisfx, cuelume, audiobits, howlerjs]
---
[← Atlas](../site/home.md) · Topics: [sound](../topics/sound.md)

# tiks

## What it is

tiks is a small procedural UI sound library for the web by rexa-developer. Every sound is synthesized at runtime with oscillators, noise buffers and gain envelopes, so no audio files ship with it. At review the core package exposed ten sounds, click, toggle, success, error, warning, hover, pop, swoosh and notify, across four built-in themes: soft, crisp, arcade and glass. It advertises about 3.5 KB gzipped for the core, zero dependencies and about 2 KB on the demo page.

## When to open it

Open it when a web app needs the sensory layer of native apps, toggle clicks and success chimes, without an asset pipeline. It is also a good starting point when you want one synthesis engine and theme system shared across a few interface moments rather than dozens of recorded clips.

## Most useful

- **Ten named sounds**: short taps, toggles, chimes and whooshes with stated durations, plus dynamic range across click and toggle pairs
- **Four themes**: soft, crisp, arcade and glass change the character of every sound, with runtime switching and custom themes via `defineTheme`
- **Framework adapters**: React, Vue, Svelte and Solid entry points with shared volume and mute semantics, plus tree-shakeable imports for minimal bundles
- **Declarative binding**: `data-tiks` attributes and `bindTiks()` wire elements without handlers, including toggle auto-detection from checkbox or `aria-pressed`

## Using it with agents

There is no MCP, `llms.txt` or agent skill published. An agent can install `@rexa-developer/tiks` from npm, read the README tables for durations and options, and add `init`, `mute`, `setVolume` and theme switching. Keep sounds paired with visual feedback, and use `hover()` only on deliberate low-density targets because it throttles ticks rather than removing them.

## Watch out for

- Browsers start audio after a user gesture; `init` is safe to call early but play must follow interaction
- `prefers-reduced-motion` mutes by default, which is a taste choice rather than a universal rule, so pair it with a visible mute in your own app
- Volume and mute are global across hooks and instances, while theme is per instance, which matters with multiple bundles on one page
- The package is small and specific, so treat it as an interface-cue library rather than a full music or synthesis engine

## Reusable ideas

- One synthesis engine with swappable themes keeps an app's sounds coherent across surfaces
- Short durations and a quiet default volume keep UI feedback tactile instead of intrusive
- Document each sound's character and duration so sound choices can be reviewed like copy

## Related

[UI SFX](uisfx.md), [Cuelume](cuelume.md), [AudioBits](audiobits.md), [Howler.js](howlerjs.md)
