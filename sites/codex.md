---
title: Codex
description: "OpenAI's coding agent product page, pairing a text-led tour with plan cards and Markdown docs for agents."
url: https://openai.com/codex/
type: website
formats: product site · AI coding agent for desktop, CLI, IDE, web and iOS · docs with llms.txt and Markdown pages · Apache-2.0 CLI source
topics: [ai-interfaces, landing-pages, documentation]
verdict: useful
agent: [llms-txt, cli]
pricing: freemium
licence: "Proprietary OpenAI product and hosted service; source is not public except the Apache-2.0 CLI repository at github.com/openai/codex. Codex comes with ChatGPT plans, with limited Free and Go access in the desktop app at review and fuller access from Plus up. Pricing lists Plus at $20 a month, Pro from $100, and Business from $20 per user a month billed annually for two or more seats. Credits and API keys bill separately. Site and brand are look-only."
licence_class: mixed
licences:
  code: open-source-permissive
reviewed: 2026-12-15
status: active
related: [claude-code, cursor, t3-code, visual-studio-code]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [landing-pages](../topics/landing-pages.md), [documentation](../topics/documentation.md)

# Codex

## What it is

Codex is OpenAI's coding agent across desktop app, CLI, IDE extension, web and iOS, included with ChatGPT plans. Its product page at openai.com/codex/ is a text-led marketing page with the headline "Build anything with Codex", feature blocks, plan cards and testimonials. At review an automated headless browser hit a Cloudflare human check, so this entry relies on the page text and docs rather than a visual capture. The CLI source lives at github.com/openai/codex, with about 138,600 stars at review under Apache-2.0.

## When to open it

- When writing a product page for a large AI coding platform that needs to stay restrained and text-led.
- When you need to show plan tiers and included usage next to the product story.
- When comparing how OpenAI packages a coding agent across desktop, CLI, IDE, web and mobile.
- When building agent-readable documentation with Markdown twins and multiple context sizes.

## Most useful

- The page structure is direct: a bold promise, feature blocks, plan cards and testimonials rather than a busy feature grid. It reads like a platform page, not a campaign microsite.
- Plan framing makes the buying model clear. Codex is included with ChatGPT: Free and Go get limited desktop access at review, while Plus lists web, CLI, IDE extension, iOS, automatic code review and Slack. Pro tiers start at $100, Business seats are billed annually, and credits or API keys are separate.
- Feature copy covers coding, code review, plugins and parallel agent work, matching the multi-agent direction of the docs.
- The developer docs at developers.openai.com/codex/ publish `llms.txt`, Markdown twins at `/docs/<slug>.md`, a condensed Codex manual and combined docs. They document `AGENTS.md`, subagents, rules, sandboxing and approvals, plugins and an app-server protocol for embedding Codex.
- The open-source CLI repository gives developers a concrete code path instead of a closed black box.

## Using it with agents

Start with `/codex/llms.txt` for a compact map, then fetch the Markdown twin of a specific page or the condensed manual for a smaller context budget. Signed-in clients use the ChatGPT plan allowance; API-key sessions bill at API rates. Projects can give instructions through `AGENTS.md`, and the docs cover sandboxing, approval policies, subagents and an app-server protocol for custom integrations.

## Watch out for

- The product is proprietary and tied to ChatGPT plans or API billing. Free and Go access is limited at review, and Pro tiers, credits and model availability change often; confirm on the current pricing page.
- Automated headless capture hit a Cloudflare human check at review. Fetch the developer docs if you need stable text, and plan for interstitials in any screenshot pipeline.
- Apache-2.0 covers the CLI source, not the hosted service, product name or brand.
- The llms index covers ChatGPT and Codex docs together, so links and page names can shift as that shared docs set changes.

## Reusable ideas

- Put plan cards where visitors can compare them without leaving the product story, and link to a dedicated pricing doc for usage detail.
- Offer an llms index, per-page Markdown twins and a condensed manual so agents can choose the right context size.
- Document approvals, sandboxing and subagents next to setup, since they are part of the daily workflow.
- Keep product, docs and repository under one restrained typographic identity.

## Related

[Claude Code](claude-code.md), [Cursor](cursor.md), [T3 Code](t3-code.md), [Visual Studio Code](visual-studio-code.md)
