---
title: Athas
description: "Free open-source workspace for coding agents, with a sky-blue product-led site and a picker for agents and sandboxes."
url: https://athas.dev
type: website
formats: product site · AI coding workspace · terminal, editor and Git · docs with llms.txt and llms-full.txt
topics: [ai-interfaces, landing-pages, documentation]
verdict: useful
agent: [llms-txt, cli]
pricing: freemium
licence: "The editor and code are AGPL-3.0 and allow commercial use; the site lists free, Pro and Team plans at review. Pro is $20 a month with $20 of included AI credit and Team is $40 a seat a month with a two-seat minimum; hosted model API use is billed at list price plus 10% on every plan. Hosted services and brand are proprietary; the free editor works without an account."
licence_class: mixed
licences:
  code: open-source-copyleft
reviewed: 2026-12-15
status: active
related: [t3-code, zed, claude-code, opencode]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [landing-pages](../topics/landing-pages.md), [documentation](../topics/documentation.md)

# Athas

## What it is

Athas is a free, open-source desktop workspace for AI agents, built in Rust with GPUI. Its homepage opens on a bright sky-blue canvas with clouds, a version pill above the headline, and a large app window below showing a session list and agent chat. The product runs external agents such as Claude Code, Codex, Gemini CLI, GitHub Copilot, Antigravity, OpenCode, Qwen Code and Kimi CLI, or its own agent, in a local shell or in sandboxes such as Docker, SSH, E2B, Daytona and Boat. The repo had about 3,300 GitHub stars at review, the site counted 87 integrations, and version 0.21.3 shipped on 14 December 2026.

## When to open it

- When launching an open-source AI workspace and you want a calm, bright alternative to dark developer sites.
- When a product supports many agents and sandboxes and needs a simple way to show that breadth.
- When documenting a desktop AI app for human readers and coding agents at the same time.
- When you need to explain a free-core, paid-hosted pricing story on one page.

## Most useful

- The hero puts a release pill above a two-line headline, with the second line in brand blue, two pill buttons, and a large product window. The header repeats the GitHub star count, sign-up and macOS download.
- Below the fold, the page uses chooser sections for agents and sandboxes, then shorter blocks for the editor, terminal, Git and pull requests, and a copyable install command.
- The integration list is concrete: named agent CLIs and named sandbox providers instead of a generic compatibility claim.
- Docs include Markdown pages plus `/llms.txt` and `/llms-full.txt`, and the editor can run MCP servers.
- The pricing page separates the free editor from Pro and Team, and says the free editor works without an account and allows commercial use.

## Using it with agents

The site publishes `llms.txt` and `llms-full.txt` at the root, and the docs are also available as Markdown. A CLI named `athas` is documented, and the workspace can host other agent CLIs, so an agent can work inside Athas while reading Athas docs. For setup help, the full-text file is more useful than the index because it includes the complete documentation rather than a list of links.

## Watch out for

- The AGPL-3.0 licence covers the code; hosted services, plans and brand are separate and proprietary. Check which part you plan to reuse.
- Pro and Team are billed monthly at review. Hosted model API use adds 10% to list price on every plan, so the base subscription is not the full bill for heavy model use.
- The header and hero lead with a macOS download. Check the download page for other platforms before promising cross-platform support.
- On first visit, an analytics cookie card sits over the lower-right part of the app mockup. Plan for consent UI in screenshots and demos.

## Reusable ideas

- Put the latest release in a small pill above the hero headline so changelog details are one click away.
- Pair a download button with a source-code button and the GitHub star count in the header; it makes an open-source claim visible before scroll.
- Let visitors pick an agent and a sandbox instead of reading a wall of integrations.
- Publish both an index and a full-text llms file at the root, then link Markdown docs from the product page.

## Related

[T3 Code](t3-code.md), [Zed](zed.md), [Claude Code](claude-code.md), [OpenCode](opencode.md)
