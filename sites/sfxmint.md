---
title: SFXMint
description: CC0 UI sound packs with 61 sounds in 8 groups, hotlinkable MP3s, a JSON API and an MCP server for agents.
url: https://sfxmint.com/sets/ui-soft
type: sound-library
formats: sound library · hotlinkable MP3 files · JSON API · MCP server · llms.txt
topics: [sound, assets]
verdict: very-useful
agent: [llms-txt, mcp, api]
pricing: free
licence: CC0 1.0 at review. Every sound is dedicated to the public domain, free for commercial use, with no attribution required and hotlinking welcome. Single files need no signup; a whole-set download takes a free account's API key.
licence_class: public-domain
reviewed: 2026-11-30
status: active
related: [uisfx, freesound, soundcn, kenney]
---
[← Atlas](../site/home.md) · Topics: [sound](../topics/sound.md), [assets](../topics/assets.md)

# SFXMint

## What it is

SFXMint publishes UI sound packs where every file is generated and then checked one by one, and releases them under CC0. The Soft UI set is the interface-focused one: "61 sounds in 8 groups · WAV, MP3 & OGG · CC0 · royalty-free · commercial use · no attribution" at review, with 26 packs on the site in total.

## When to open it

- When you want a finished interface sound set with nothing to attribute and no licence reading: CC0 covers the sounds, so shipping them in a product needs no credit line.
- When the sound has to land in code today and an MP3 hotlink is enough, because the site exposes stable CORS-enabled URLs per sound.
- When you are wiring sounds into an agent workflow and would rather call an MCP tool than download a ZIP.

## Most useful

- The 8 groups, each with its own count and its own purpose: Taps and clicks 8, Toggles and switches 5, Screens and transitions 11, Notifications and messages 10, Success and confirm 6, Errors and alerts 6, Everyday actions 9, Loading and timers 6.
- Named files with durations and a one-line context, such as "Faint Interface Hover Tick 08" at 1.52s for hover states or "Clean Countdown Beeps With Final Go Tone 04" at 3.21s for countdown timers, so a sound can be chosen by job.
- A generated event-to-file map (click, hover, toggle, swipe, pop, menu, modal, alert, notification, confirm, success, error) that you can copy as JSON, which is the fastest path from picking sounds to shipping them.
- Sibling sets by mood: Crisp UI 12, Spacious UI 12, plus chat, productivity, retro game and 26 packs in all at review.
- `llms.txt`, a JSON API (`GET /api/v1/sets/ui-soft`) and MCP tools such as `get_sound_set("ui-soft")`.

## Using it with agents

This is one of the few sound libraries with a complete agent path. `llms.txt` describes the library, the API returns every event with a hotlinkable URL, and MCP exposes the set as a tool. The site also states the limits plainly: file lookups need no key at 20 a day per network, file downloads take an API key at three different sounds a day, and a 429 should stop the run rather than be retried in a loop. Playing a hotlinked MP3 in a browser is never counted.

## Watch out for

- The sounds are AI-generated or procedurally synthesized and then checked, which is a different provenance from a recorded foley library. Listen before assuming a character.
- Bulk download needs a free account's API key even though the licence is CC0. The licence is free, access to the archive is metered.
- The event map is a recommendation. Twelve events covered does not mean every product needs twelve sounds.
- Hotlinking depends on their infrastructure. For anything durable, copy the files into your own storage with the CC0 note.

## Reusable ideas

- Attach a duration and a one-sentence use case to every sound file. That turns a filename list into something a designer can choose from without auditioning all 61.
- Publish the mapping from interface event to file as data, so the same decision can be reused in code, in a prompt, or over an API.
- Separate the free-to-play path from the metered download path, and say so on the page, which avoids an agent hammering an endpoint it will never get through.

## Related

[UI SFX](uisfx.md), [Freesound](freesound.md), [soundcn](soundcn.md), [Kenney](kenney.md)
