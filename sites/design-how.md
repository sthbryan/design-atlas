---
title: design.how
description: "Free design systems for agents: four installable systems, nine skills, 75 visuals, Markdown docs and MIT source."
url: https://design.how
type: design-system
formats: four installable design systems · shadcn registry · 9 agent skills · 75 visual skills · Markdown docs · llms.txt · directory
topics: [agent-skills, components, design-tokens]
verdict: very-useful
agent: [llms-txt, registry, skill]
pricing: free
licence: "Free. The source on GitHub (arla6ka/design.how) is MIT at review. The four systems install free from the shadcn registry; the nine skills need an email signup at review to get the install command and zip. The live site did not state a separate licence for the system content beyond the MIT source."
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [shadcn-ui, design-system-checklist, estilo-mongarde]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [components](../topics/components.md), [design-tokens](../topics/design-tokens.md)

# design.how

## What it is

design.how is Arlan Marat's collection of free design systems and skills for coding agents. It publishes four original design systems: Sodium, sharp and mono, for infrastructure and data tools; Glaze, glassy and compact, for AI products; Quartz, cold and calm, for AI agents and developer tools; and Lime, warm and light, for consumer apps. Each is its own shadcn registry with tokens, components, blocks, documentation and a lint, and installs with a single `npx shadcn` command. The site says every docs page and its agent view come from the same structured data, so the human page and the Markdown an agent reads cannot disagree.

Around the systems it adds nine agent skills for design system work, a Vault of 75 visual effects that install as their own skills, and a directory of 90 company design systems, 40 open source UI libraries and 17 icon libraries at review. The About page was last updated on 19 October 2026.

## When to open it

- When a coding agent writes generic UI and you want a fixed design system for it to install and follow.
- When you need a starting point for a dashboard, AI product, developer tool or consumer app, with components, tokens, rules and a lint in one package.
- When you want an agent to build, migrate, review or document a design system in an existing project.
- When you want to study how an agent-ready design system is structured, or find company systems and UI libraries to compare.

## Most useful

- **Four systems, each for a product type**: Sodium for data infrastructure, Glaze for compact AI products, Quartz for AI agents and developer tools, Lime for consumer apps. Quartz and Sodium ship lint rules with exact code examples and reasons, such as one primary action per group or no raw hex colours.
- **Install lines**: `npx shadcn@latest add https://design.how/r/sodium/theme.json` (also `glaze`, `quartz`, `lime`) installs the theme, components and skill into a project.
- **Skills**: design-system-boss triages the work and runs the others: build-design-system, migrate-design-system, token-mapping, component-docs, ui-review, make-font, make-motion and make-logo. Install with `npx skills@latest add https://design.how`.
- **Vault**: 75 type, grid and motion visuals at review (Smear type, Orbit, Holo, Checker conveyor and more), each installable as a skill with a template, brief and check script. Each has a Markdown file at `/vault/<slug>.md`.
- **Directory and guides**: the directory lists company design systems, UI libraries and icon libraries it studies. Guides cover AI slop UI, naming Tailwind 4 tokens by job, Cursor rules and comparing the approach with DESIGN.md files and shadcn presets.
- **Machine-readable docs**: `/llms.txt`, `/llms-full.txt`, a `llms.txt` per system, a Markdown twin at every docs URL by adding `.md`, and an agent skills index at `/.well-known/agent-skills/index.json`.

## Using it with agents

Install the skills with `npx skills@latest add https://design.how`, or a system with `npx shadcn@latest add https://design.how/r/<system>/theme.json`. The agent loads the system's skill and reads its rules as Markdown before writing UI. The site also publishes answers and comparisons as Markdown pages, including `/design-systems-for-agents.md`, `/best-design-system-for-ai-agents.md` and `/claude-code-design-system.md`. No MCP server was found at review.

The skills are free after an email signup on `/skills`, which gives the install command and a zip. The `llms.txt` links directly to each skill's Markdown page. The four systems need no account.

## Watch out for

- At review, the rendered `/skills` page showed placeholder copy ("npx blah@blah add blahs://blah.blah", "Blah blah"), while the Markdown twin at `/skills.md` listed the real nine skills. Use the Markdown twins or `llms.txt` for the true names and descriptions.
- A design system for agents fixes one direction. If you want each page to choose a new direction, the site itself points to DESIGN.md files or the frontend-design skill instead.
- The four systems are original work by design.how, not official brand systems. The directory only names and links company systems and open source libraries.
- Each system brings a lint with rule ids that fail specific patterns. Expect existing code to need changes when you adopt one.
- The nine skills need an email signup at review, while the systems are open.
- The project is new and edited quickly (about page updated 19 October 2026); check the GitHub repository for the current set.

## Reusable ideas

- Ship a design system as a shadcn registry that brings tokens, components, blocks, a skill and a lint in one install.
- Print the human docs and the agent Markdown from the same data so they cannot drift apart.
- Give every lint rule a planted violation it must catch and a clean screen it must pass, and fail the build when either breaks.
- Name each system for a product type and a mood instead of offering a single style for everything.
- Make an entry skill that triages plain-word complaints and then runs the other skills in order.
- Keep visual experiments in a Vault where each installs as its own skill with a brief and a check script.

## Related

[shadcn/ui](shadcn-ui.md), [Design System Checklist](design-system-checklist.md), [Estilo Mongarde](estilo-mongarde.md)
