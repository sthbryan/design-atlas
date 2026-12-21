---
title: Inspicado
description: "Free library of 465K real app screens, user flows, websites and creator ads, with search, revenue estimates and an MCP server."
url: https://inspicado.com
type: gallery
formats: design reference library · 465K screens, 118K flows, 24K creator ads, 300+ sites · MCP server · MIT agent skills
topics: [galleries, ux-patterns, agents-and-prompts]
verdict: very-useful
agent: [mcp, skill]
pricing: free
licence: "Free to browse at review; the pricing page says the public library is free and the site is sponsor-supported. MCP and skills are free with an Inspicado account and no API key. The terms, effective 29 December 2024, say site content is the intellectual property of Inspicado or its contributors and may not be reproduced, distributed, modified or used for derivative works without written consent. Screens and ads show third-party apps."
licence_class: proprietary-free
reviewed: 2026-12-15
status: broken
note: The site answers HTTP 503 with a "we'll be back" page (checked 2026-12-21).
related: [refero, mobbin, appinspo]
---
[← Atlas](../site/home.md) · Topics: [galleries](../topics/galleries.md), [ux-patterns](../topics/ux-patterns.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Inspicado

## What it is

Inspicado is a free design reference library built from real products. At review the homepage counted 465K screens, 118K flows, 24K creator ads, plus websites and UI elements, covering apps such as ChatGPT, YouTube, TikTok, Instagram, Goodnotes, Calm, Spotify, Gmail and Discord. The site has a compact left rail with Library links (Apps, Sites, Explore, Screens, Flows, UI Elements, UGC, Saved), more links for Pricing, MCP and Skills, Jobs and Blog, and a sponsored card. The main canvas is light gray with app icons scattered in a ring around a large black headline, rotating orange phrases such as "with great screens" and "with smart flows", and a search bar.

## When to open it

- When you need real screens and ordered flows to research onboarding, paywalls, activation or checkout.
- When you need creator ad and UGC examples with view counts and breakdowns.
- When you want to give a coding agent design references through MCP or an agent skill.
- When comparing cross-platform patterns with revenue and download context beside them.
- When designing a sponsor-supported free library with a clear explanation of why it is free.

## Most useful

- Flow views keep every step in order and place estimated revenue and downloads beside the app, so a reference comes with business context. The estimates come from Appfigures.
- Separate areas for Apps, Sites, Screens, Flows, UI Elements and UGC ads let one library serve several research jobs.
- App cards show rank, category, estimated monthly revenue and downloads. The onboarding section shows a step strip from Goodnotes with its revenue and download figures.
- The UGC library shows real creator videos with view counts, hooks and breakdowns.
- The MCP page supports Claude, ChatGPT, Codex, Claude Code, Cursor, VS Code and other clients. It is free with an Inspicado account and needs no API key. The skills repository at `github.com/inspicado/skills` is MIT-licensed (59 stars at review) and gives an agent a research workflow that respects the existing design system.
- The pricing page carries a short plain-language note explaining that the public library is free and why, rather than only a plan table.

## Using it with agents

Connect the Inspicado MCP server in a supported client and add the skill from `github.com/inspicado/skills`. The MCP page shows prompts for tasks such as comparing subscription screens from Goodnotes, Suno and Speak. The skill tells the agent to find references, keep the product's existing tokens and components, then check the layout, content and affected interactions after building. Free with an account, no API key. There is no `llms.txt` at review, so use MCP or the normal pages.

## Watch out for

- Automated headless capture hit a Cloudflare human check ("Verify you are human") at review. Page content and MCP pages loaded by fetch, but screenshot pipelines need to handle the interstitial.
- The terms are restrictive: content belongs to Inspicado or its contributors and may not be reproduced, distributed, modified or used for derivative works without written consent. Use references for research, not to republish the library.
- Screens and ads show third-party apps. Revenue and download numbers are estimates, not official figures.
- The library is sponsor-supported and free at review. Check the pricing page before assuming every future feature stays free.
- There is no `llms.txt`; an agent that cannot use MCP should read the pages normally.

## Reusable ideas

- Keep flow steps in order and attach real revenue and download context to each app.
- Split a large library into Apps, Sites, Screens, Flows, UI Elements and Creator Ads so visitors can choose a research job.
- Publish a plain-language note on the pricing page that explains why the core library is free.
- Offer a free MCP server and an open-source skill with no API key, including ready-made prompts.
- Use a compact left rail and a labeled icon grid to keep a dense reference site browsable.

## Related

[Refero](refero.md), [Mobbin](mobbin.md), [Appinspo](appinspo.md)
