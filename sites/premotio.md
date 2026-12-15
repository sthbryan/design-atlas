---
title: Premotio
description: "Browser motion editor that turns still designs into looping videos with presets, plus a remote MCP server for Pro users."
url: https://premotio.com
type: tool
formats: browser motion editor · handcrafted presets · looping video export · remote MCP server · llms.txt
topics: [motion, assets, agents-and-prompts]
verdict: useful
agent: [llms-txt, mcp]
pricing: freemium
licence: "Proprietary web app and motion presets. The Template License, effective 3 December 2026, grants a perpetual, non-exclusive licence to use exported videos commercially, including client work; your own media stays yours. You may not resell videos as templates or stock, share projects or presets, rebuild or extract templates, train generative models on them or compete with premotio using them. Guest and Free export up to 720p MP4, 10 times a month; Pro was $15 a month billed monthly or $10 a month billed yearly ($120), with 4K, unlimited exports, 50 GB storage and MCP."
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [shotreel, launchvideos-gallery, motion-canvas]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md), [assets](../topics/assets.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Premotio

## What it is

Premotio is a browser motion editor for designers. It turns finished images and clips into looping videos using handcrafted motion presets grouped into Carousels, Rings, Grids, Rolls, Fields, Reveals and Trails. You swap the media, add type from 1,900+ fonts, change the background, stack shots with transitions, apply distortions such as Flare, Prism and Bend, and export at 3:4, 4:5, 9:16, 1:1, 4:3 or 16:9 up to 4K at 60 fps on Pro. It runs in a browser with WebGL 2 on desktop, tablet and phone. The homepage uses a pale gray canvas, a huge black sans headline split across corners ("Designed already" left and "Now make it ( move )" right), small explanatory text blocks near the bottom, a floating pill nav and fine ruler ticks down the right edge. Later sections repeat the typographic, parenthetical style, show an MCP chat mockup and use animated pricing numerals.

## When to open it

- When static designs need motion for feeds, portfolios, case studies or launches.
- When you want to edit motion from a phone or tablet as well as a desktop.
- When connecting an agent to a motion editor through MCP.
- When designing a kinetic-typography landing page that feels editorial rather than like another SaaS template.
- When you need a preset system that avoids the generic template look.

## Most useful

- The type-driven art direction is distinctive: oversized sans headlines, action words in parentheses, tiny body copy blocks, ruler ticks on the right and a thin pill nav.
- Presets are organized by motion family rather than as static templates. Pick a movement, swap in your media, then restyle.
- The editor adds 1,900+ fonts, solid, gradient or image backgrounds, ten transition types, stacked shots and distort effects.
- MCP is available on Pro through a remote server at `https://api.premotio.com/mcp` using Streamable HTTP and OAuth. Claude, ChatGPT or Cursor can search presets, create and edit projects, add shots, transitions, text, sound and media, view rendered frames and export. Changes appear live in the open editor with per-change undo.
- The pricing model lets visitors try the editor without an email first: Guest runs locally in the browser with limited exports, Free adds cloud projects, and Pro removes the limits.

## Using it with agents

Read `llms.txt` for the tool list and limits. The remote MCP server needs a Pro account and OAuth approval. An agent can build and edit a sequence while the designer stays in charge of direction, and every change is visible in the open editor with an undo entry. Frames and exports are drawn by the editor, so premotio must stay open in a browser for those steps. No separate CLI or public REST API was listed at review.

## Watch out for

- MCP requires Pro and OAuth, and the editor has to be open in a browser to draw frames or export video. An agent cannot finish a render while the app is closed.
- The Template License is strict. Exported videos can be used commercially, including client work, but you may not resell them as templates or stock, share project files or presets, rebuild or extract templates, train generative models or compete with premotio using them.
- Sample media in a new project is only for trying the editor. Replace it with your own assets before publishing.
- Guest projects stay local in the browser. Free accounts add 1 GB of cloud storage; Pro adds 50 GB. Free and Guest exports are limited to 720p MP4 and 10 a month.
- Pro was $15 a month billed monthly or $10 a month billed yearly ($120) at review. Taxes may apply, payments run through Creem, and refunds are available within 14 days of a first payment.
- The kinetic hero type can look clipped or shifted in automated captures; at review the first screenshot caught it mid-transition.

## Reusable ideas

- Animate a two-part typographic headline across the viewport so the motion is the demo.
- Put action words in parentheses to create a recognizable editorial voice.
- Let guests try the editor before signup with local projects and limited exports.
- Sync MCP edits live with undo so a person can direct an agent without losing control.
- Group presets by movement family and let users simply replace the media.

## Related

[Shotreel](shotreel.md), [Launch Videos Gallery](launchvideos-gallery.md), [Motion Canvas](motion-canvas.md)
