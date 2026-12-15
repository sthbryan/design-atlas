---
title: Libraries.dev
description: Nine MIT effect libraries and three on-device models for AI interfaces, with agent skill, llms.txt and copy-ready prompts.
url: https://libraries.dev
type: component-library
formats: React and SwiftUI effect libraries · npm packages · on-device models · agent skill · llms.txt · copy prompts
topics: [components, motion, ai-interfaces, agents-and-prompts]
verdict: very-useful
agent: [mcp, llms-txt, prompts, skill]
pricing: freemium
licence: The nine effect libraries are MIT and free on npm at review. Models ship under the Libraries.dev Model License, free for personal and non-commercial use; commercial apps need Pro up to 10,000 monthly users, Business up to 50,000 or Enterprise above. Pro is $9 a month and Business $29 a month for 3 seats; site content and Pro presets are not MIT.
licence_class: mixed
reviewed: 2026-12-15
status: active
related: [libraries-dev-orbs, reactbits, magic-ui, aceternity-ui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [motion](../topics/motion.md), [ai-interfaces](../topics/ai-interfaces.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Libraries.dev

## What it is

Libraries.dev is Jakub Antalik's collection of UI effect libraries and on-device models for AI interfaces, built to be added by coding agents. At review there were nine MIT libraries, each an npm package with one React component, and several also in SwiftUI: Border Beam, Thinking Orbs, Gooey, Voice Glow, Voice Ring, Distortion Waves, Bot Avatars, Liquid Metal and Image FX. Three on-device models shipped alongside as kits: Mood recognition and Voice Position in beta, and Magnetic UI. The GitHub repository had about 5.5k stars and a last push on 11 December 2026 at review.

## When to open it

- When an AI chat, voice or agent interface needs a finished effect for loading, thinking, speaking, listening or generation.
- When a SaaS page needs an animated border, liquid metal button or bot avatar that fits a React codebase.
- When you want a coding agent to find where an effect fits and install it with the right props.
- When an interface should react to on-device signals such as user frustration, voice direction or a magnet, without sending data to a server.

## Most useful

- **Nine libraries with playgrounds**: each has a live page at libraries.dev, for example /beam, /orbs, /gooey, /voice, /voice-ring, /waves, /bots, /metal and /image, plus a Markdown reference at `/llms/<slug>.md`.
- **Placement rules**: `llms.txt` tells agents to skip effects for waits under 2 seconds, use Thinking Orbs for waits of 2 seconds or more, add Border Beam over 3 seconds and never put two effects on the same or neighbouring elements.
- **Agent skill**: install the free skill with `npx skills add Jakubantalik/Libraries.dev` or `npx libraries-dev skill`. It teaches all nine libraries and three models, finds where each fits and installs it with chosen options.
- **Copy prompts**: every library page has a button that packs the install line, usage and props for your current settings.
- **Models and kits**: Mood recognition is a 142 KB on-device model with a React kit that reads frustration, confusion and lost signals from pointer, press, scroll and typing patterns. Voice Position uses the iPhone stereo microphones in SwiftUI. Magnetic UI uses the magnetometer through a bridge app.
- **Studio and Pro**: live tuning with a built-in AI agent, Pro presets and variants, and a Pro skill with the full option set.

## Using it with agents

The site publishes `llms.txt`, `llms-full.txt` and a Markdown reference per library. Its llms.txt asks agents to read the reference before writing code and never guess a prop. The free skill installs from GitHub, or through `npx libraries-dev skill`; `npx libraries-dev skill --pro` adds the Pro options. Business plans add a team MCP server at review. On the business side, Studio uses monthly AI credits, and Pro pages list license terms for client work. Claude Code, Cursor, GitHub Copilot, Codex and Gemini CLI are named as supported.

## Watch out for

- The libraries are MIT, but the models are not. The Models License separates personal and non-commercial use from commercial release, with limits by monthly users for Pro and Business.
- Studio, presets, the Pro skill and variants are licensed by plan. Check what happens to your projects if a subscription ends.
- Avoid stacking effects. The site's own rules discourage effects for short waits and multiple effects on nearby elements.
- The library count has changed as items were added, and site copy was inconsistent in the past. Trust the repository and `llms.txt` for the current set.
- Framework coverage differs. Check whether a library has React, React Native or SwiftUI support before choosing it.
- MCP is a Business feature at review, not part of the free tier.

## Reusable ideas

- Give every component a machine-readable Markdown reference, a copy prompt with the user's current settings and a live playground.
- Publish explicit placement rules so agents choose effects by wait length instead of adding decoration everywhere.
- Keep the libraries MIT on npm and charge for Studio, presets and commercial model licences.
- Run models on the device and say so, so interfaces can adapt without uploading behaviour data.
- Make installation part of the skill: find where it fits, then install and wire it.

## Related

[Libraries.dev: Thinking orbs](libraries-dev-orbs.md), [React Bits](reactbits.md), [Magic UI](magic-ui.md), [Aceternity UI](aceternity-ui.md)
