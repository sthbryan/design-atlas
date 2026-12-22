---
title: Kargul UI Kits
description: Nine free Next.js product UI kits with live demos and Claude/Codex prompts; two are MIT and the other seven state no licence.
url: https://kargul.studio/ui-kits
type: template-library
formats: product UI kits · live demos · Next.js templates · prefilled agent prompts
topics: [components, ux-patterns, data-viz]
verdict: useful
agent: [prompts]
pricing: free
licence: The page states no licence. At review, two repositories (sales-crm and calender-app-design) had an MIT licence file; the other seven had no licence file and no reuse terms, so treat them as look-only.
licence_class: mixed
reviewed: 2026-12-22
status: active
related: [easy-ui, tailark, untitled-ui, twentyfirst-ui, shadcnblocks]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [ux-patterns](../topics/ux-patterns.md), [data-viz](../topics/data-viz.md)


# Kargul UI Kits

## What it is

Kargul Studio's UI kits page lists nine product interfaces the studio designed and built, each published as a public GitHub repository with a live demo. The kits are Sales CRM, Calendar workspace, Workflow editor, Kanbaaan, Statsnap, Assetora, Timelines, Alloway and Email Agent. They cover a dark sales pipeline, a people-ops calendar, an automation builder on a canvas, a kanban board, a finance reports dashboard, a real-estate dashboard, a weekly shift scheduler, a second workflow editor and an AI agent builder. All nine repositories are TypeScript and sit under the GitHub user `kargulstudio`, which had nine public repositories at review. The Sales CRM repository, one example, uses Next.js 16, React 19, Tailwind CSS 4, Radix UI, Motion, Lottie and Rive. At review the page showed from 1.9K to 3 stars per kit; the GitHub API counted 1,929 stars for Sales CRM, 874 for Calendar workspace, 446 for Workflow editor, 249 for Kanbaaan, 98 for Statsnap, 53 for Assetora and 3 each for the last three. All nine demo URLs returned 200.

## When to open it

Open it when you need a complete product screen or app layout to adapt, not a marketing page: a CRM table, a scheduling calendar, a kanban board, a finance or property dashboard, or a node editor. Start with the live demo that matches the job to compare density, navigation and states, then open the repository if the code and its licence fit. The kits are full Next.js templates, so they suit teams that can read and trim a codebase rather than drop in a component.

## Most useful

- **Sales CRM**: dark pipeline with company tables, deal stages, win probability and activity trends.
- **Calendar workspace and Timelines**: a people-ops app with week, day and month calendars, time-off requests and dark mode, plus a weekly shift scheduler with department cards, shift bars, days off and conflict warnings.
- **Workflow editor and Alloway**: two automation builders on a canvas, one with triggers, delays and true/false branches, the other with draggable blocks, branches and an inspector panel.
- **Kanbaaan**: task board with to-do, in-progress and done columns, labels, assignees and due dates.
- **Statsnap and Assetora**: finance dashboard with balances, a cash-flow chart and recent transactions; real-estate dashboard with KPI cards, a year-over-year selling chart and a history table.
- **Email Agent**: AI agent builder with an assistant chat panel and the agent flow on a canvas.
- **Shared starter**: the repositories share a "Kargul Starter" README and include helper scripts to convert images to AVIF, pull a poster frame from a WebM video and render stills from Rive files.

## Using it with agents

Each kit card has an "Open in Claude" and an "Open in Codex" link that prefills a prompt with the repository URL, asks the agent to read the repo, explain its structure, run it locally and adapt it. The repositories carry agent notes themselves: sales-crm, workflow-editor and kanban had `CLAUDE.md` or `AGENTS.md` files at review, and sales-crm also had `.mcp.json`, `.claude`, `.agents` and `skills-lock.json`. The site publishes no MCP server, CLI, API, registry or `llms.txt`; the agent route is the prefilled prompt plus the repository files. There is no central index of kits, so the UI kits page or the GitHub account is the entry point.

## Watch out for

- The licence is uneven. Sales CRM and Calendar workspace are MIT; the other seven repositories had no licence file and the page states no reuse terms for the collection. Treat those seven as look-only and ask the owner before shipping their code.
- The account is young: the GitHub user was created in November 2025 and the nine repositories in September to November 2026. Stars are concentrated in the first two kits, and the account is a single user, not an organisation.
- The repositories share a starter README. In the repositories checked, the README names a `CONVENTIONS.md` file that was not present at the repository root, so read the actual code and the remaining docs before trusting the guide.
- Some kits overlap: Workflow editor and Alloway are both node-based automation builders, Email Agent is another canvas builder, and Calendar workspace and Timelines are both scheduling screens. Compare the demos before picking one.
- These are full application templates, not a packaged component library. Expect to remove pages, state and dependencies you do not need.
- All nine demos answered HTTP 200 at review, but the screens were not visually checked in a browser.

## Reusable ideas

- Publish each concept as its own repository, live demo and prefilled agent prompt, so the path from browsing to building takes one click.
- Keep one shared starter across several product templates, with the same stack, tokens and helper scripts.
- Include small asset scripts in each repository: AVIF conversion, video poster frames and Rive stills, so media work stays repeatable.
- Organise a template catalogue by product job (sales, scheduling, automation, finance) instead of by component names.
- Cover the whole app flow, not just the landing page, when showing a product interface as a template.

## Related

[Easy UI](easy-ui.md), [Tailark](tailark.md), [Untitled UI](untitled-ui.md), [Twentyfirst UI](twentyfirst-ui.md), [shadcnblocks](shadcnblocks.md)
