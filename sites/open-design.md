---
title: OpenDesign
description: Apache-2.0 local design engine for coding agents, with 151 forkable DESIGN.md packages, a large skill catalogue and MCP.
url: https://open-design.ai
type: design-workspace
formats: open-source design workspace (desktop app) · DESIGN.md system catalogue · MCP · CLI
topics: [design-md, agent-skills, agents-and-prompts, typography-and-styles]
verdict: very-useful
agent: [mcp, cli, skill]
pricing: freemium
licence: "the desktop app (macOS and Windows) is free and Apache-2.0 at `nexu-io/open-design` (about 112k stars on GitHub at review, last commit 2026-12-13). It's BYOK: you pay your model provider directly. Optional managed plans add bundled credits and cloud deploys: Plus $20, Pro $100, Max $200 per month, plus team seats and enterprise. The terms say you keep ownership of what you create. Each design-system package records its own provenance and licence, and vendored skills keep their upstream licences."
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [designmd, refero-styles, getdesign-md, typeui, aura, screenshot-to-code]
---
[← Atlas](../site/home.md) · Topics: [design-md](../topics/design-md.md), [agent-skills](../topics/agent-skills.md), [agents-and-prompts](../topics/agents-and-prompts.md), [typography-and-styles](../topics/typography-and-styles.md)

# OpenDesign

## What it is

A local-first "design engine" layer for the coding agents you already run (Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Qwen and many more). It bundles composable skills, rendering templates, plugins and a catalogue of DESIGN.md brand systems, and it writes real files: HTML prototypes, dashboards, decks, images, video, with HTML/PDF/PPTX/MP4 export. It's run by Powerformer, Inc. and presents itself as an open alternative to hosted AI design tools.

## When to open it

- When you want a large, free, versionable set of DESIGN.md files you can read and fork on GitHub rather than behind an account.
- When you want your local agent to generate on-brand prototypes or decks from a DESIGN.md without adopting a hosted builder.
- When you're designing your own DESIGN.md package format and want a worked example with manifests, compiled tokens and validation.

## Most useful

- The repo's `design-systems/` folder: the README states 151 bundled packages (the site says 152+). Each package is a folder with `manifest.json` (id, name, category, description, `source` provenance), `DESIGN.md` (the prose for agents) and `tokens.css` (compiled semantic tokens). Richer packages add `USAGE.md`, `components.html`, `design-tokens.json`, `tailwind-v4.css`, previews and source evidence. Some also ship DESIGN.md translations.
- Bundled brand files use a nine-part layout: Visual Theme & Atmosphere, Color Palette & Roles, Typography Rules, Component Stylings, Layout Principles, Depth & Elevation, Do's and Don'ts, Responsive Behavior, and an Agent Prompt Guide (quick color reference, example component prompts, iteration guide, known gaps). New packages only need at least seven substantive H2 sections, in any order, kept in sync with `tokens.css`.
- The skill catalogue: the repo held 565 `SKILL.md` files at review, 169 of them in `skills/`. Read them by origin. About 85 are short stubs that point to an upstream bundle (gstack's `plan-design-review`, `ui-skills` and others), a group are vendored full copies of other authors' skills (`emil-design-eng`, `taste-skill`, `web-design-guidelines`), and about 25 are OpenDesign's own. The originals worth reading are `reference-design-contract` (references in, a nine-heading DESIGN.md, a design contract and an implementation handoff out), `design-brief`, `brand-extract`, `research-decision-room` and `motion-design`.
- The design agent's system prompt is in the open, in `apps/daemon/src/prompts/discovery.ts`: a question form only when an answer would change the result, brand colours grepped from the brand's own CSS rather than remembered, a fixed seed-template plan, a P0 checklist, then a five-dimension self-critique (philosophy, hierarchy, execution, specificity, restraint) where any score under 3 of 5 sends it back. `docs/critique-theater.md` describes an optional jury that weights the critic 0.4, brand, accessibility and copy 0.2 each, and the designer 0.
- Importers from a local folder, a GitHub repo or a shadcn setup (`od design-systems import-*`), plus a Design System surface in the app for extracting a brand from references.
- The site also has a machine-readable `/llms.txt` and `/pricing.md`.

## Using it with agents

`od mcp install <agent>` (or `curl -fsSL https://open-design.ai/install.sh | sh -s claude`) sets up its MCP server for Claude Code, Claude Desktop, Codex, Cursor, Copilot, OpenCode, Cline, Kiro and others (`--print` for a dry run). It can also run as a skill or plugin with no GUI; the repo's Claude Code marketplace entry is MCP-only and needs the `od` daemon running. There is no `npx skills add` route, so to use one skill on its own, copy its folder and keep its licence. Outside the app, the simplest route is to copy one package's `DESIGN.md` (and `tokens.css`) into your repo and reference it from your agent's rules file.

## Watch out for

- Many packages are named after real brands (Airbnb, Stripe, Apple and so on). The repo says these are aesthetic inspirations, not official brand assets. Much of the content comes from upstream sources, mainly `VoltAgent/awesome-design-md` (MIT) and `bergside/awesome-design-skills`, so check each package's `manifest.source` and any local licence file before reusing or republishing it.
- Apache-2.0 covers the software. Trademarks and the hosted interface belong to Powerformer, and Cloud use falls under separate terms, credits and billing.
- The site's messaging is SEO-heavy and changes often (agent counts, star counts, promo banners), so trust the repo over the landing page for facts.
- Compared with [DESIGN.md](designmd.md) and [Refero Styles](refero-styles.md), it's a full workspace to install, not just a library to browse.

## Reusable ideas

- Split every reference into Keep, Change and Do not copy, and label each claim as observed, provided or inferred.
- Judge a design record by whether a second agent could build the first screen from it without asking anything.
- Let the author's own score count for nothing in a review; weight an independent critic most.
- Ship each DESIGN.md with a manifest that records provenance and a compiled token file, so prose and values can be checked against each other.
- Treat derived exports (Tailwind, DTCG JSON, component index) as caches rebuilt from one token source, never edited by hand.
- End a DESIGN.md with an "agent prompt guide" and a "known gaps" list, so the agent knows how to use the file and where it's thin.

## Related

[DESIGN.md](designmd.md), [Refero Styles](refero-styles.md), [getdesign.md](getdesign-md.md), [TypeUI](typeui.md), [Aura](aura.md), [Screenshot to Code](screenshot-to-code.md)
