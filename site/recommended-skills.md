---
title: Recommended skills and sites
description: Design skills and sites by other people that we use ourselves, grouped by what they're for.
---

# Other people's skills and sites

We'd install every skill here ourselves. The name of each one opens our review. Most install with the [skills CLI](https://github.com/vercel-labs/skills); for the rest, our review explains the setup. They work in Claude Code, Codex, Cursor and similar agents.

Pin a version when you install. A skill that follows its latest release can behave differently next week.

## Sites to keep open

| Site | What it does |
|---|---|
| [Anti Web Slop](https://antiwebslop.com/) | Paste your link and it scores how AI-made the site looks, then says what to change first. It also has a hand-picked library of references your agent can search over MCP. Free, in Spanish. |
| [skills.sh](https://skills.sh/) | Vercel's directory of agent skills, with install counts and links to the source. |
| [UI Skills](https://www.ui-skills.com/) | A directory of design skills, with a CLI and an MCP server. |
| [Agent skills in the atlas](../topics/agent-skills.md) | Every skill we've reviewed, including the ones not listed here. |

## When the result looks generated

| Skill | What it does | Install |
|---|---|---|
| [Impeccable](../sites/impeccable.md) · [source](https://github.com/pbakaus/impeccable) | The biggest of the lot: 24 commands, from critique and audit to typesetting and animation, plus a detector you can run in CI. Apache-2.0. | `npx skills add pbakaus/impeccable` |
| [Hallmark](../sites/hallmark.md) · [source](https://github.com/nutlope/hallmark) | Decides the page structure before any styling, then runs 57 checks for generated-looking patterns. MIT. | `npx skills add nutlope/hallmark` |
| [Taste Skill](../sites/taste-skill.md) · [source](https://github.com/Leonxlnx/taste-skill) | For landing pages: a list of banned patterns, three sliders for how bold, dense and animated the page is, and a checklist before shipping. MIT. | `npx skills add Leonxlnx/taste-skill` |
| [antislop-ui](../sites/antislop-ui.md) · [source](https://github.com/miqdadbadjuber/anti-slop) | Each rule says when it applies, and the agent has to show it checked before it ships. Covers dashboards too. MIT. | `npx skills add miqdadbadjuber/anti-slop` |
| [unslop](../sites/unslop.md) · [source](https://github.com/heydamir/unslop) | Lists what looks generated, picks a direction from the product itself, then fixes spacing first and motion last. CC BY 4.0. | `npx skills add https://github.com/heydamir/unslop --skill unslop` |
| [Molveau anti-slop](../sites/molveau-skills.md) · [source](https://github.com/molveau/skills) | Scans your code for 20 known patterns, with separate checks for contrast, motion and copy. MIT. | `npx skills add molveau/skills -s anti-slop` |

## When a screen is finished and needs a second opinion

| Skill | What it does | Install |
|---|---|---|
| [Vercel web design guidelines](../sites/vercel-agent-skills.md) · [source](https://github.com/vercel-labs/agent-skills) | Checks your UI against 100+ rules and points to the file and line. It downloads the rules on every run. | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` |
| [Superfuture Design Review](../sites/superfuture-design-review.md) · [source](https://github.com/Superfuture/design-review) | Reviews ten areas, worst problems first, each with the exact fix. It sends a usage ping it doesn't mention. | `npx skills add https://github.com/Superfuture/design-review --skill design-review` |
| [Jakub Krehel's skills](../sites/jakubkrehel-skills.md) · [source](https://github.com/jakubkrehel/skills) | One short review each for interface, type, colour, layout, accessibility and writing. MIT. | `npx skills add jakubkrehel/skills` |

## When you need a direction or a design system

| Skill | What it does | Install |
|---|---|---|
| [OpenDesign](../sites/open-design.md) · [source](https://github.com/nexu-io/open-design) | A design tool that runs on your machine, with 151 DESIGN.md files you can copy and adapt. Apache-2.0. | See [our review](../sites/open-design.md) |
| [Interface Design](../sites/interface-design.md) · [source](https://github.com/Dammyjay93/interface-design) | For dashboards and SaaS apps. Writes its decisions to `system.md` so the next session remembers them. MIT. | `npx skills add https://github.com/dammyjay93/interface-design --skill interface-design` |
| [Frontend Design](../sites/anthropic-frontend-design.md) · [source](https://github.com/anthropics/skills) | Anthropic's skill for making generated UI look less like every other generated UI. Apache-2.0. | See [our review](../sites/anthropic-frontend-design.md) |
| [Superdesign](../sites/superdesign.md) · [source](https://github.com/superdesigndev/superdesign-skill) | Lays out directions on a canvas before any code. It uploads your source files to superdesign.dev. | See [our review](../sites/superdesign.md) |
| [UI Skills](../sites/ui-skills.md) · [source](https://github.com/ibelick/ui-skills) | 306 small skills behind one entry point, with a CLI and an MCP server. | `npx skills add https://github.com/ibelick/ui-skills --skill baseline-ui` |

## Motion, UX rules and accessibility

| Skill | What it does | Install |
|---|---|---|
| [Emil Kowalski's skills](../sites/emil-kowalski-skills.md) · [source](https://github.com/emilkowalski/skills) | 19 skills on motion: when to animate at all, which curve and how long, springs and gestures. MIT. | `npx skills add emilkowalski/skills` |
| [Definitive UX Laws of UX](../sites/definitive-ux-laws-of-ux.md) · [source](https://www.skills.sh/sergioribera/definitive-ux/laws-of-ux) | Start here for the Laws of UX. The agent picks it up on its own for quick answers, audits and rules before building, with current thresholds such as the WCAG 2.2 target size. MIT. | `npx skills add sergioribera/definitive-ux -s laws-of-ux` |
| [laws-of-ux-lou](../sites/laws-of-ux-lou.md) · [source](https://www.skills.sh/mylesmcook/mcook-skills/laws-of-ux-lou) | For critiquing a mockup or screen: two to four laws, each tied to a detail and a fix. Not for building. MIT. | `npx skills add mylesmcook/mcook-skills -s laws-of-ux-lou` |
| [FasalZein Design Skills](../sites/fasalzein-design-skills.md) · [source](https://www.skills.sh/fasalzein/design-skills/laws-of-ux) | The Laws of UX by decision, with an audit at the end; it runs only when you call it. The older standalone version loads on its own but has no audit. | `npx skills add FasalZein/design-skills -g -s laws-of-ux` |
| [AccessLint](../sites/accesslint-skills.md) · [source](https://github.com/AccessLint/skills) | Five skills for WCAG 2.2: find problems, explain them, fix them and compare before and after. | `npx skills add AccessLint/skills` |
| [Diagram Design](../sites/diagram-design.md) · [source](https://github.com/cathrynlavery/diagram-design) | 45 kinds of diagram, drawn as HTML and SVG in your site's style. MIT. | `npx skills add cathrynlavery/diagram-design` |

## Don't let two skills argue

Skills disagree on small things, such as how far a button shrinks when you press it. Install two that cover the same area and the agent gets mixed instructions. Pick one skill for motion, one for colour and type, one for reviews, and copy the values you like into your project's own rules. The [agent skills topic](../topics/agent-skills.md) lists the conflicts we've found.
