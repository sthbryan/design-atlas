---
title: Cline
description: "Open-source coding agent site that frames its name in braces and splits desktop, IDE and CLI routes into colour cards."
url: https://cline.bot
type: website
formats: product site · coding agent for desktop, IDE, CLI and SDK · MCP marketplace · docs with llms.txt
topics: [ai-interfaces, landing-pages, documentation]
verdict: useful
agent: [llms-txt, cli]
pricing: freemium
licence: "The agent is open source under Apache-2.0 at review (github.com/cline/cline, about 72,000 stars). Free for individual developers with no seat fees; model inference bills at usage rates or with your own key, and Enterprise is custom. Hosted and enterprise services have separate terms; site content and brand are look-only."
licence_class: mixed
licences:
  code: open-source-permissive
reviewed: 2026-12-15
status: active
related: [opencode, claude-code, visual-studio-code, t3-code]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [landing-pages](../topics/landing-pages.md), [documentation](../topics/documentation.md)

# Cline

## What it is

Cline is an open-source coding agent that runs as a desktop app, IDE extension, CLI and SDK. It supports Plan and Act modes, multi-file edits, bring-your-own-model and local models, rules and skills through `.clinerules`, MCP servers and plugins, messaging and issue-tracker automations, and scheduled or multi-agent workflows. The repo had about 72,000 GitHub stars at review under Apache-2.0. The homepage is bright and card-based: a cream canvas, a news strip about Cline for Desktop, a large black "The open agent" headline framed by curly braces, a pale blue trust pill, and colour-coded cards for desktop, IDE and CLI below.

## When to open it

- When an open-source agent needs to show several entry points without making visitors read a comparison table.
- When you want a light, friendly developer-tool site instead of another dark terminal aesthetic.
- When explaining Plan and Act modes, repo rules or an MCP plugin marketplace.
- When you need docs that work for coding agents through both marketing and documentation llms files.

## Most useful

- The curly braces around the headline turn the product name and category into a code-native mark. The surrounding whitespace keeps the hero calm.
- Product surfaces get separate cards: a blue grid card for Desktop with macOS, Windows and Linux downloads, a pink card for the IDE with editor logos, and a CLI card below. Visitors can jump straight to their preferred surface.
- The header stays compact with product links (Desktop, Cloud, IDE, CLI, SDK, ClinePass, Docs), Sign in and a GitHub star count.
- Workflow patterns are concrete: Plan and Act separation, multi-file changes, model choice, `.clinerules` and skills, MCP and plugins, automations across chat and issue trackers, and multi-agent teams or schedules.
- Agent resources include `/llms.txt` on the marketing site, a separate `llms.txt` on docs.cline.bot, the CLI package (`npm i -g cline`), the SDK (`npm install @cline/sdk`) and an MCP marketplace.

## Using it with agents

The root site and docs site each publish `llms.txt`. The CLI installs with `npm i -g cline`, and the SDK with `npm install @cline/sdk`, so scripts and products can embed the agent. Repo-level instructions live in `.clinerules`, and MCP servers add tools. The IDE extension and desktop app are the packaged routes for people who do not want to start from a package.

## Watch out for

- The agent software is Apache-2.0 and free, but inference is not. Hosted model use bills at usage rates, bring-your-own-key shifts billing to the provider, and Enterprise is custom.
- Hosted and enterprise services have separate terms from the open-source code. Site copy, logos and brand assets are look-only.
- The desktop app is newer than the IDE extension, so feature parity differs by surface. Confirm the route you need before standardising on it.
- MCP marketplace plugins are third-party code. Review their permissions and data access before installing them.
- A cookie banner spans the bottom of the page on first load and covers part of the lower cards at 1280 by 800; do not rely on that first view for screenshots.

## Reusable ideas

- Frame a short headline in curly braces to signal a coding-native brand without adding more icons.
- Split product surfaces into colour-coded cards, each with its own download or install action.
- Use a tinted trust pill near the hero as a lightweight alternative to a full logo wall.
- Publish `llms.txt` on both the marketing site and the docs site, and document setup from the CLI and SDK in the same system.
- Give rules or instruction files their own name and docs, so users can version them in a repo.

## Related

[OpenCode](opencode.md), [Claude Code](claude-code.md), [Visual Studio Code](visual-studio-code.md), [T3 Code](t3-code.md)
