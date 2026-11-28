---
title: Remotion
description: React framework for making videos and motion graphics as code, with Studio preview and rendering.
url: https://www.remotion.dev
type: js-library
formats: React video framework · Studio editor · templates · CLI rendering
topics: [motion]
verdict: useful
agent: [llms-txt, cli, skill]
pricing: freemium
licence: Free License for individuals and teams up to 3 people at review, with all features and commercial use; larger companies need a Company License per seat or per render. Source is public but governed by the proprietary Remotion License, not OSI open source.
licence_class: source-available
reviewed: 2026-11-28
status: active
related: [gsap, motion-dev]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md)

# Remotion

## What it is

A React framework for creating videos and motion graphics as code, with Remotion Studio for previewing and editing, plus templates, a Player and rendering via CLI, Node.js, browser, Lambda or Vercel at review.

## When to open it

When motion should be data driven: parameterized videos, repeated renders, or a video editor built on top. Code is the source of truth, the video is the output.

## Most useful

- Animation, transitions, shapes, sound and captions as React primitives
- Studio for live preview while writing the animation
- Rendering options from local CLI to cloud automation
- Templates and motion design systems to start from

## Using it with agents

Provides an llms.txt, installable Agent Skills and plugins for coding agents, and a documented CLI. The hosted MCP server was shut down at review, with Agent Skills as the replacement.

## Watch out for

- Eligibility is by total company headcount, not by who writes the code
- The licence forbids selling or relicensing a derivative, and rendering services need prior written approval
- Generated media is unrestricted by Remotion, but third party rights stay with the user

## Reusable ideas

- Define a video once as parameters, render many variants from the same code
- Treat motion timing as data (props) so a design system can drive every output

## Related

[GSAP](gsap.md), [Motion](motion-dev.md)
