---
title: Motion Canvas
description: TypeScript animation library with a web editor for vector animations synced to voice-over.
url: https://motioncanvas.io
type: tool
formats: animation library · web editor · Vite plugin · scaffolding CLI
topics: [motion]
verdict: useful
agent: [cli]
pricing: free
licence: Free and open source under MIT at review, per the docs and repository licence. No paid tier was found.
licence_class: open-source-permissive
reviewed: 2026-11-28
status: active
related: [gsap, spline]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md)

# Motion Canvas

## What it is

A TypeScript animation library with a web editor for real time preview, aimed at informative vector animations synced with voice-overs. The docs say it is not a replacement for traditional video editing software.

## When to open it

When an explainer or documentation animation needs to stay in sync with narration, and writing it in code beats keyframing it by hand.

## Most useful

- Generator based animations defined step by step in code
- Editor with live preview powered by Vite
- Signals, tweening, transitions and presentation mode
- Image sequence and video export

## Using it with agents

A scaffolding CLI (`npm init @motion-canvas@latest`) and an API reference are documented. No MCP server, installable skill or copyable prompt pack was found at review.

## Watch out for

- At review, the domain's /llms.txt and /pricing paths served unrelated agency content, while the homepage and docs served Motion Canvas, so verify the domain before relying on those paths
- The video exporter is relatively new per the docs
- Focus is 2D and vector, not 3D or full video editing

## Reusable ideas

- Describe animation as a sequence of steps with durations, not hardcoded keyframes
- Sync visual beats to narration markers so the animation survives re-recording

## Related

[GSAP](gsap.md), [Spline](spline.md)
