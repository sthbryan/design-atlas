---
title: Zed
description: "Rust code editor site with a blueprint grid, oversized serif headline and paired mockups for Zed and Delta."
url: https://zed.dev
type: website
formats: product site · code editor and agent panel · Delta code forge · docs with llms.txt · CLI
topics: [ai-interfaces, landing-pages, documentation]
verdict: very-useful
agent: [llms-txt, cli]
pricing: freemium
licence: "The core editor source mixes GPL-3.0 and Apache-2.0 licences; hosted AI services and paid plans are proprietary. Personal is free forever with your own API keys or external agents. Pro is $10 a month with $5 of included tokens and usage beyond that; Business is $30 per seat a month. Prices at review."
licence_class: mixed
licences:
  code: open-source-copyleft
reviewed: 2026-12-15
status: active
related: [visual-studio-code, cursor, athas, t3-code]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [landing-pages](../topics/landing-pages.md), [documentation](../topics/documentation.md)

# Zed

## What it is

Zed is a Rust code editor with GPU acceleration, multiplayer editing and an agent panel, now paired with Delta, a code forge built for agents. The homepage is a pale blueprint-style grid with a large serif headline, "Tools for building software together", above two side-by-side app mockups: a Zed editor window with Rust code and a commit panel, and a Delta window showing an agent thread with review comments. Under each window sit a product label (Zed, Est 2021 and Delta, Est 2026) and a download chip. The repo had about 96,900 GitHub stars at review, and release v1.32.0 shipped on 9 December 2026.

## When to open it

- When a mature developer tool needs a distinctive visual identity that is not another dark neon landing page.
- When launching a second product beside an existing one without burying it below the fold.
- When you want to show code and agent review output in a hero that still feels editorial.
- When documenting an editor, agent tools and an external code forge for agents.

## Most useful

- The blueprint grid, faint ruler marks and oversized serif heading give an engineering tool a print-like, crafted feel.
- The two-up hero gives Zed and Delta equal weight. Each mockup has its own product label, founding year, one-line descriptor and download chip, so the relationship is legible at a glance.
- The mockups show real syntax-highlighted Rust code, a Git commit panel and a Delta thread with comments and code context instead of abstract UI blocks.
- The product sections cover editor fundamentals such as LSP, Git, debugger, remote development, multibuffer editing, Vim and Helix modes and Dev Containers, alongside extensions with usage counts, blog posts and release notes.
- Docs publish `/llms.txt` and `/docs/llms.txt` with feature and platform summaries, and the site explains the Personal, Pro and Business split.

## Using it with agents

Zed publishes `llms.txt` at the root and a docs index at `/docs/llms.txt`. The Personal plan works with your own API keys or external agents such as Claude Agent and Codex CLI, so an agent can run inside Zed without a paid Zed AI plan. The `zed` CLI opens files and projects from a shell. The docs index is the better starting point for an agent that needs feature or platform detail.

## Watch out for

- The repository mixes GPL-3.0 and Apache-2.0 components, which is why GitHub reports the licence as undetected; check which licence covers the code you reuse. Hosted AI and paid plans are separate.
- Personal is free only with your own keys or external agents. Pro includes $5 of tokens before metered usage, and Business is per seat; prices and limits change.
- Delta is new, and putting two products in one hero can confuse first-time visitors. Keep separate paths and names clear.
- Two wide windows and a long feature section become dense on small screens; check stacking and crop behaviour before copying the layout.

## Reusable ideas

- Use a blueprint grid and serif display type to separate a technical tool from typical dark SaaS pages.
- Pair two product screenshots in the hero, each with its own name, origin year, tagline and download chip.
- Let the mockups show real code and review comments rather than placeholder shapes.
- Put an `llms.txt` at both the root and the docs path so agents can find marketing and reference entry points.
- Label products with short origin stories to build a family brand without a separate campaign.

## Related

[Visual Studio Code](visual-studio-code.md), [Cursor](cursor.md), [Athas](athas.md), [T3 Code](t3-code.md)
