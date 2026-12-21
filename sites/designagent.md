---
title: DesignAgent
description: Figma plugin and Claude Code bridge that lets Claude read, build and restyle real frames, components and variables on your canvas.
url: https://designagent.dev
type: tool
formats: Figma plugin · Claude Code plugin · local agent bridge · DESIGN.md export
topics: [ai-interfaces, agents-and-prompts, components]
verdict: useful
agent: [skill]
pricing: free
licence: The Figma plugin is free on Figma Community and the bridge runs through your own Claude Code plan. The site does not state a licence for the bridge code.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [figma, flowstep, open-design, dialkit]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [agents-and-prompts](../topics/agents-and-prompts.md), [components](../topics/components.md)

# DesignAgent

## What it is

DesignAgent is a pair of small plugins, one inside Figma and one in Claude Code, that talk to each other over a local connection. Claude can see the open Figma file, read the selection as layers and pixels, build real frames, text, components and auto layout, and restyle existing nodes. At review the site listed 49 tools and version 0.27.1, with a novelty Claude cursor that moves to whatever it is editing.

## When to open it

When the design lives in Figma and you want Claude to inspect a screen, build a matching screen on the canvas, or carry a spec from Figma into code without copying coordinates by hand. It also helps when a team wants to keep spacing, colour and type on its variables instead of hardcoded values.

## Most useful

- **Read and inspect**: `get_spec` returns hierarchy, tokens, layout and text as JSON; `list_variables_and_styles` lists collections and modes; `get_design_md` exports the selection as a DESIGN.md spec.
- **Create and restyle**: frames, text, rectangles, `html_to_design`, fills, gradients, shadows, noise, glass effects, auto layout and component creation.
- **Web and app import**: `html_to_design` turns HTML or a running local or live URL into editable Figma layers at several widths; pages behind a login are out of reach.
- **Variables and assets**: bind variables to spacing, radius, type, colour, size and effects; export SVG and PNG assets; place Lucide or Material Symbols icons by name; capture a booted iOS Simulator on macOS.
- **Motion (beta)**: list, apply, read and remove Figma Motion styles, then export animations as MP4, WebM or GIF.

## Using it with agents

Install the Figma plugin from Figma Community, then run `/plugin marketplace add sherizan/designagent` and `/plugin install designagent@designagent` in Claude Code. Press Start in the Figma panel and give Claude a task. A newer beta lets you chat with Claude inside the Figma panel, using your own Claude Code plan. Claude only edits project files if you allow it. Anonymous telemetry counts tool names and never design content or parameters; opt out with `DESIGNAGENT_TELEMETRY=0`.

## Watch out for

- It needs Claude Code and the Figma plugin running together, so it is not a hosted MCP server for any client.
- Motion tools, chat inside Figma and video export are marked beta, and the local bridge is still at 0.x.
- Local or live URLs import through a private browser window and cannot pass logins.
- The site does not state a licence for the bridge; check the repository before bundling it.

## Reusable ideas

- Bridge design and code in both directions: let the agent read the canvas, write to it, and export a spec that code can follow.
- Bind spacing, colour and type to variables instead of literal values, so one edit updates every screen.
- Tell the agent what changed by hand since its last look, while ignoring its own edits.
- Export a DESIGN.md specification from a selection so generated UI starts from the real system.

## Related

[Figma](figma.md), [Flowstep](flowstep.md), [OpenDesign](open-design.md), [DialKit](dialkit.md)
