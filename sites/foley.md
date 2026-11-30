---
title: Foley
description: 28 UI sound cues in 7 families, synthesized live with Web Audio, MIT licensed, with an agents.md and no audio files.
url: https://usefoley.dev
type: sound-library
formats: JavaScript sound library · ES module · React and Vue bindings · agents.md
topics: [sound, motion]
verdict: very-useful
agent: [cli, prompts]
pricing: free
licence: MIT licensed at review (the project says "foley · MIT licensed" and points at its GitHub and npm package). Cues are generated at play time rather than shipped as audio, so there is no sample licence to clear.
licence_class: open-source-permissive
reviewed: 2026-11-30
status: active
related: [sfxmint, uisfx, sensory-ui, tonejs]
---
[← Atlas](../site/home.md) · Topics: [sound](../topics/sound.md), [motion](../topics/motion.md)

# Foley

## What it is

Foley is a JavaScript library of 28 UI sound cues, synthesized with Web Audio at the moment they play instead of loaded from files. Version 2.9.0 weighs 7.6 kB at review, has no dependencies and no audio assets, and splits the cues into seven families with their own material: noise for touch, glides for motion, harmonics for news.

## When to open it

- When you want interface sound without shipping or clearing audio files, because every cue is generated rather than sampled.
- When the sound has to respond to state, not just an event: a two-part press, a toggle whose on and off are siblings, a tick that re-pitches with a stepper value.
- When the sound is part of a design system and the team should be able to restyle all 28 cues at once instead of replacing files.

## Most useful

- The 28 cues with a real API: `data-foley-press`, `data-foley-release`, `data-foley-toggle`, `data-foley-hover="tick"`, `data-foley-type="thock"` and `data-foley-enter="ping"` cover the common cases before any JavaScript, and `play("complete")`, `play("tick", { pitch })` cover the rest.
- `observe()` plays sounds for elements that mount later, so a toast sounds because it arrived rather than because the page called play for it.
- A working designer on the same page: four dials reshape any cue, and the result exports as .wav or JSON or as a shareable link that carries the sound.
- Four themes (Default, Soft, Mechanical, Glass) that reshape all 28 cues at once, with exports following the choice.
- The accessibility and annoyance work is documented rather than implied: a master limiter, a 60 ms cooldown against repeats stacking, pitch humanized up to 30 cents, loops quiet in background tabs, and a `set({ muted: true })` kill switch.

## Using it with agents

Two channels. `agents.md` at the domain root is written for coding agents, and the npm packages (`@foleyjs/core`, `@foleyjs/react`, `@foleyjs/vue`) give a CLI install the agent can run. The documented surface is small enough for an agent to use correctly: attributes for markup, `play` for calls, `set` for volume, transpose, reverb and theme, plus `toWav` for an offline render. Tell the agent that browsers block audio until a user gesture, because `bind()` handles the unlock and a missing click is the usual bug.

## Watch out for

- Nothing plays before a user gesture, by browser policy. The library installs a one-time unlock listener, but a page that never receives a real click stays silent.
- Synthesis is not a sample. If the sound needs a specific recorded character, this is the wrong tool, and the designer is the escape hatch rather than a sample pack.
- The marketing copy on the page is deliberately absurd (fake testimonials, a "letters page"). Take the technical claims from the docs and the code, not the jokes.
- It is a sound library, not a sound policy. Twenty-eight cues are plenty and most interfaces need three or four of them.

## Reusable ideas

- Generate the sound instead of shipping one, which removes cache, licence and asset-size questions at once.
- Make on and off siblings rather than twins in a toggle, so the state is audible without looking at the control.
- Re-pitch a single tick with the value of a stepper or slider, so quantity gets a contour from one sound.
- Ship a designer next to the library and let its output be data, so a team can own its sound identity without forking the code.

## Related

[SFXMint](sfxmint.md), [UI SFX](uisfx.md), [sensory-ui](sensory-ui.md), [Tone.js](tonejs.md)
