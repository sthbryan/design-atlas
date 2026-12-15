---
title: T3 Code
description: "Open-source control plane for coding agents, shown on a dark grid hero with floating provider icons and agent-ready docs."
url: https://t3.codes
type: website
formats: product site · open-source agent control plane · desktop, web and mobile apps · docs with llms.txt, Markdown pages and JSON API
topics: [ai-interfaces, landing-pages, documentation]
verdict: very-useful
agent: [llms-txt, cli, skill, api]
pricing: free
licence: "MIT for the source, with the name, logo and trademarks excluded. The product is free and works with your own agent subscription; T3 Connect remote access was free for up to three hosts at review. Site copy and brand assets are look-only."
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [athas, claude-code, codex, opencode]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [landing-pages](../topics/landing-pages.md), [documentation](../topics/documentation.md)

# T3 Code

## What it is

T3 Code is an open-source control plane for coding agents from T3 Tools Inc. It runs Claude Code, Codex, Antigravity, OpenCode, Grok Build and Muse Code from one desktop, web or mobile app, with threads tied to branches and worktrees, one-button commit, push and pull-request actions, and remote access through `t3 up`. The repo had about 101,000 GitHub stars at review and release v0.1.16 shipped on 12 December 2026. The site uses a black grid backdrop, a large centered white headline, floating rounded-square provider logos and an electric blue download button.

## When to open it

- When building a developer-tool landing page that should feel native to developers without copying the default SaaS look.
- When explaining a multi-agent control plane: many providers, one surface, bring your own subscription.
- When you need documentation that works for people and agents, including an agent skill and a JSON API.
- When designing a dark hero where provider logos carry the compatibility story.

## Most useful

- The hero puts a faint grid over near-black, a huge centered three-line headline, floating provider app icons, a blue macOS download button, a plain source link reading "Steal our code (legally)", phone links for iOS and Android, and a dark app window peeking in below.
- The page names supported agents and tells visitors to bring their own subscription. Credibility comes from the product window and the star count in the header rather than a logo wall.
- Provider login snippets, a testimonial wall of posts, and a pull-request workflow section show the product in use instead of listing features in isolation.
- Workflow features include branch and worktree threads, one-button commit, push and PR, `t3 up` remote access, and T3 Connect for remote hosting.
- Docs expose `/llms.txt`, `/docs/llms.txt`, Markdown pages, a JSON API and an agent skill named `t3-code-docs`. The repository is MIT-licensed.

## Using it with agents

Agents can read the root `llms.txt` for official links and boundaries, then the docs index at `/docs/llms.txt` for the user guide. Markdown twins, a JSON API and the `t3-code-docs` agent skill make the docs readable without scraping HTML. The `t3` CLI and npm package (`npx t3@latest`) run the app. T3 Code connects to your existing agent subscriptions rather than shipping its own model.

## Watch out for

- You bring your own provider subscription or API key; the listed agents bill separately.
- MIT covers the source code, but the name, logo and trademarks are not licensed. Do not reuse the brand for a fork.
- The product is early at v0.1.16, and interfaces and provider support can change quickly. T3 Connect was free for up to three hosts at review; confirm current limits.
- The hero depends on wide spacing and many floating logos. On narrow screens, check that the headline and supporting text do not collide with the icons.

## Reusable ideas

- Put a faint grid behind a centered headline and arrange provider icons around it to show compatibility without a feature table.
- Put GitHub stars and a plain source link next to the hero CTA for a developer audience.
- Follow a strong headline with a dark app screenshot that shows real threads, branches and PR actions.
- Publish `llms.txt` at the root and under `/docs`, plus a named agent skill for documentation lookup.

## Related

[Athas](athas.md), [Claude Code](claude-code.md), [Codex](codex.md), [OpenCode](opencode.md)
