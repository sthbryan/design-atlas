---
title: Visual Studio Code
description: "Microsoft's code editor site, leading with agent orchestration, dark editor mockups and a live open-source feed."
url: https://code.visualstudio.com
type: website
formats: product site · code editor and agent host · extensions marketplace · docs with llms.txt and Markdown docs
topics: [ai-interfaces, landing-pages, documentation]
verdict: useful
agent: [llms-txt, cli]
pricing: freemium
licence: "Editor binaries are free under Microsoft Software License Terms; source at github.com/microsoft/vscode is MIT. Extensions and the Marketplace have their own terms. GitHub Copilot features need a Copilot plan or another provider through BYOK at review; Copilot Free adds a monthly allowance. Microsoft collects telemetry unless most of it is switched off."
licence_class: mixed
licences:
  code: open-source-permissive
reviewed: 2026-12-15
status: active
related: [cursor, zed, claude-code, codex]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [landing-pages](../topics/landing-pages.md), [documentation](../topics/documentation.md)

# Visual Studio Code

## What it is

Visual Studio Code is Microsoft's free code editor, extended by an extension marketplace, remote development and a growing set of agent features. The homepage opens on a pale gray canvas with a bold black sentence that highlights four verbs in blue: code, collaborate, orchestrate and continue. Below it, a dark editor mockup shows a TypeScript file and a Copilot chat panel asking to finish an auth-core migration after reading `session.ts` and `AGENTS.md`. The header keeps Features, Release notes, Blog, Resources, search and a macOS download. Further down are open-source contribution numbers, a live merged pull-request feed and blog cards. The repo had about 194,000 GitHub stars at review, and the site claimed more than 3,000 contributors and 56,000 merged pull requests.

## When to open it

- When an established developer tool needs to introduce agents without making its classic editor feel obsolete.
- When a hero mockup should show code, file names and agent steps in one realistic workspace.
- When you need to pair product marketing with open-source proof and release notes.
- When documenting a large tool with an agent-readable docs index.

## Most useful

- The one-sentence hero colours the four core verbs in blue against black, so four product pillars scan without a separate feature grid.
- The dark mockup is concrete: real tabs, a TypeScript snippet and an agent task that names the files it read. It explains the agent workflow through the editor itself.
- The page puts open-source proof directly under the hero, including contributor and merged-PR counts and a live list of recent merges.
- The AI story covers model and harness choice, including Copilot, Claude, Codex, other providers and bring-your-own-key setups, alongside MCP and skills documentation.
- The docs publish `/llms.txt` and full Markdown docs for agents, skills, MCP and the `code` CLI, which makes the documentation accessible to coding agents as well as people.

## Using it with agents

`code.visualstudio.com/llms.txt` points to Markdown versions of the documentation, including agent setup, skills, MCP and CLI references. The `code` CLI can install extensions and manage editor sessions, and the docs describe agent modes, model providers and tool connections. Signing in with an eligible account enrols it in Copilot Free, while BYOK can provide chat access without a Copilot plan.

## Watch out for

- The editor is free, but AI features depend on a GitHub Copilot plan (Copilot Free has a monthly allowance at review) or another provider through BYOK. The Marketplace also has paid or separately licensed extensions.
- Microsoft collects telemetry; most can be disabled, but review the telemetry settings and extension policies before an enterprise rollout.
- Source code is MIT, binaries use Microsoft licence terms, and extensions and the Marketplace are separate. Do not assume the MIT licence covers the whole product bundle or the logo.
- The product and docs move quickly. Check release notes, pricing and provider docs before treating a feature or free allowance as fixed.

## Reusable ideas

- Colour the main verbs inside one hero sentence instead of writing four separate value propositions.
- Show a realistic file, task and agent step in the hero mockup so the workflow proves itself.
- Follow a big product claim with public contributor numbers and a live merge feed for credibility.
- Keep an `llms.txt` that links straight to Markdown versions of the docs, and document agent features in the same place as human setup.
- Use a dismissible announcement strip above the main nav for events or launches.

## Related

[Cursor](cursor.md), [Zed](zed.md), [Claude Code](claude-code.md), [Codex](codex.md)
