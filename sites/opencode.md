---
title: OpenCode
description: "Open-source coding agent with a stark white, monospaced landing page and black product cards for desktop, terminal, mobile and SDK."
url: https://opencode.ai
type: website
formats: product site · open-source coding agent · desktop, terminal, mobile and SDK · docs with llms.txt and Markdown pages · CLI
topics: [ai-interfaces, landing-pages, documentation]
verdict: useful
agent: [llms-txt, cli]
pricing: freemium
licence: "Code is MIT; hosted services such as OpenCode Go and Console, plus site content, are proprietary under terms updated 25 November 2026. Open-source use with your own keys is free; Go plans start at $10 a month and Go Plus at $40 a month at review, with free models also listed. The terms say content from unpaid accounts may be used to improve services; check them before use."
licence_class: mixed
licences:
  code: open-source-permissive
reviewed: 2026-12-15
status: active
related: [cline, t3-code, claude-code, codex]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [landing-pages](../topics/landing-pages.md), [documentation](../topics/documentation.md)

# OpenCode

## What it is

OpenCode is an open-source coding agent from Anomaly, with source at github.com/anomalyco/opencode under MIT. It runs as a desktop app, terminal interface, mobile app, SDK and embeddable library, and connects to more than 200 model providers through Models.dev. Free models were listed at review, alongside paid Go plans and a Console. Features include MCP servers, plugins, custom agents, agent skills, custom commands, permissions and undo or redo. The repo had about 233,000 GitHub stars at review and release v2.5.1 shipped on 9 December 2026. The homepage is stark white and editorial: a numbered contents list on the left, a large monospaced headline, and a horizontal row of black product cards for desktop, terminal, mobile and SDK.

## When to open it

- When a developer-tool homepage should feel closer to documentation than to a campaign page.
- When you need to present four product surfaces side by side with dark preview cards.
- When comparing how agent products explain provider choice and free models.
- When you want docs with Markdown twins and llms.txt for agent readers.

## Most useful

- The numbered left index reads `[1] Docs`, `[2] Product`, `[3] Data`, `[4] Console`, `[5] Models`, `[6] Subscriptions`, `[7] Enterprise`. It works as navigation and as a table of contents, setting the tone before any marketing copy.
- The hero headline, "The open source coding agent", is set in a large monospaced face on white. Copy below states free models or 200+ providers in one line, with the provider story before the product cards.
- Each black card shows a distinct surface: a desktop session window, a terminal prompt with a model name and interrupt hint, a dark dot-matrix orb for mobile, and a code snippet for the SDK. Each has its own dark download, install or docs button.
- A small bright blue `NEW` label and announcement strip at the top is the only strong colour above the fold, which makes release news easy to find.
- Product and agent docs cover MCP servers, plugins, custom agents, skills, commands, permissions, the CLI and SDK packages (`@opencode/sdk` and `@opencode/ai`). The site also offers llms.txt and Markdown page versions.

## Using it with agents

The site publishes `llms.txt` and Markdown versions of pages, so agents can pull instructions without parsing HTML. The CLI and SDK packages let scripts drive sessions, while MCP servers and agent skills extend what the agent can do. The repository is public and MIT-licensed, so agents can inspect implementation details directly. Provider keys or subscriptions are still needed for most hosted models.

## Watch out for

- MIT covers the open-source code you run yourself. Hosted OpenCode Go, Console and the site are proprietary under separate terms, and the terms say content from unpaid accounts may be used to improve services at review. Check that before using sensitive code.
- Free model names and availability change, and Go or Go Plus adds a monthly cost. Confirm quotas and provider terms.
- Using many providers requires keys and configuration, and each provider has its own data-handling terms.
- At 1280 pixels the fourth card, SDK, is clipped at the right edge to hint at horizontal scrolling. Make the scroll affordance obvious and keyboard accessible if you copy the row.

## Reusable ideas

- Put a numbered, docs-style contents list on a marketing homepage to speak to developer readers first.
- Keep the canvas white and place dark preview cards in a row; the contrast separates copy from product visuals.
- State provider and free-model numbers above the surface cards to answer the first practical question quickly.
- Give every surface its own preview and action instead of one generic download button.
- Publish Markdown versions of pages and an llms.txt so agents can fetch exact setup instructions.

## Related

[Cline](cline.md), [T3 Code](t3-code.md), [Claude Code](claude-code.md), [Codex](codex.md)
