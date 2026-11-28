---
title: Motion Canvas
description: MIT TypeScript animation library with a web editor for vector animations synced to voice-over.
url: https://motioncanvas.io
type: tool
formats: animation library · web editor · Vite plugin · project scaffolder
topics: [motion]
verdict: useful
agent: []
pricing: free
licence: MIT, per the repository licence at review. Free and open source according to the docs, with no paid tier found.
licence_class: open-source-permissive
reviewed: 2026-11-28
status: active
related: [gsap, spline]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md)

# Motion Canvas

## What it is

A TypeScript animation library with a web editor for real time preview, aimed at informative vector animations synced with voice-overs. The docs say it is not a replacement for traditional video editing software. The repository was on MIT at review, with about 20,499 stars and a last push in July 2026.

## When to open it

When an explainer or documentation animation needs to stay in sync with narration, and writing it in code beats keyframing it by hand.

## Most useful

- Generator based animations defined step by step in code
- Editor with live preview powered by Vite
- Signals, tweening, transitions and presentation mode
- Image sequence and video export

## Using it with agents

No agent channel at review: no MCP server, no installable skill and no CLI for fetching content. The quickstart offers a project scaffolder, `npm init @motion-canvas@latest`, which sets up a project once rather than letting an agent query the product. An llms.txt is served, but it mixes real documentation links with unrelated entries, so the docs are the reliable route.

## Watch out for

- The llms.txt lists the real docs and blog alongside unrelated SEO and service pages, so read only its documentation section
- There is no pricing page: `/pricing` resolves to a not-found page that redirects to the blog
- The homepage emitted a Docusaurus base URL warning at review
- The video exporter is relatively new per the docs, and the focus is 2D and vector rather than 3D or full video editing

## Reusable ideas

- Describe animation as a sequence of steps with durations, not hardcoded keyframes
- Sync visual beats to narration markers so the animation survives re-recording

## Related

[GSAP](gsap.md), [Spline](spline.md)
