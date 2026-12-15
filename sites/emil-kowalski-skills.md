---
title: Emil Kowalski's skills
description: "Emil Kowalski's 19 motion-first skills: when to animate, exact curves and durations, springs, gestures, audits and mobile fixes."
url: https://github.com/emilkowalski/skills
type: agent-skill-collection
formats: agent skill collection · Claude Code plugin
topics: [agent-skills, motion, ux-patterns]
verdict: very-useful
agent: [skill]
pricing: free
licence: free. MIT (© 2026 Emil Kowalski, repo-root LICENSE; about 65k stars at review, last push 2026-12-13). The author's site also promotes a paid course, aiforui.dev, which you do not need to use the skills.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [ui-skills, impeccable, easing-wizard, transitions-dev]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [motion](../topics/motion.md), [ux-patterns](../topics/ux-patterns.md)

# Emil Kowalski's skills

## What it is

A suite of agent skills from Emil Kowalski, the design engineer behind Sonner and Vaul, based on his work at Vercel and Linear. His site lists 19 skills at review in five stages: before you build (animation-vocabulary, pick-ui-library, prototype, ask-emil), building the interface (emil-design-eng, animate, choreograph, apple-design, gestures, mobile-native), refining and reviewing (animation-performance, break-ui, review-animations), looking at the whole app (find-animation-opportunities, improve-animations, remove-animations) and other skills (animate-expo, ask-sonner, learn-taste). The repo also carried skill folders such as write-swift and fix-layout-shift that were not in the site list. The main skill, `emil-design-eng`, covers taste, a decision framework for whether and how to animate, spring rules, component details and a checklist.

## When to open it

- When an agent's animations feel wrong (ease-in entrances, slow dropdowns, things growing from nothing) and you want exact replacement values.
- Before you add motion to app UI, to decide whether an element should move at all given how often people see it.
- When you build gesture-driven UI such as sheets, drawers or drag-to-dismiss, or when a web app has to feel native on a phone.
- When you want a strict animation review that approves or blocks, or a plan for improving motion across a whole app.

## Most useful

- **Frequency gate** (in `emil-design-eng` and `animate`): anything used 100+ times a day, such as a command palette, gets no animation. The delight budget goes to rare moments like onboarding. Actions started from the keyboard never animate.
- **Easing and duration bands**: ease-out for entering and leaving, ease-in-out for moving on screen, never ease-in for UI. Named curves include `cubic-bezier(0.23, 1, 0.32, 1)`. Presses take about 100 to 160 ms and most UI motion stays under 300 ms.
- **Component details**: press at `scale(0.97)`; enter from 0.9 to 0.95 plus opacity, never `scale(0)`; popovers grow from their trigger while modals stay centred; once one tooltip is open, the next ones appear instantly; reduced motion means gentler motion, not none.
- **`apple-design`**: spring presets given as damping and response, velocity handoff on release, momentum projection, rubber-banding at edges, translucent materials, and tracking and leading that change with size. It ends with a need to technique to value table.
- **`review-animations` and `improve-animations`**: a strict review that ends in approve or block, and a read-only audit that writes numbered plans in `plans/` for another agent or a cheaper model to carry out.
- **`break-ui`, `choreograph` and `learn-taste`**: stress-test a table with worst-case data, coordinate several elements that move together, and turn your corrections into rules the next agent follows.

## Using it with agents

Run `npx skills@latest add emilkowalski/skills` to install all of them, or add `--skill <name>` for one. The page at https://emilkowal.ski/skill lists the current skills with example prompts; it showed 4.1M installs on skills.sh and about 60,746 GitHub stars at review. In Claude Code, the repo also works as a plugin: add its marketplace and install the `emil` plugin. There is no MCP server. Each skill is a plain `SKILL.md`, a few with extra files (`RECIPES.md`, `STANDARDS.md`, audit and plan templates), so copying a folder into your skills directory also works. `pick-ui-library`, `prototype`, `review-animations` and `break-ui` run only when you call them by name.

## Watch out for

- `emil-design-eng`'s description is a philosophy statement with few trigger phrases, so it may not load on its own. Invoke it by name.
- The site list and the repo can drift: the site listed 19 skills at review while the repo carried extra folders. Follow the repo README for the current set.
- The main skill is nearly all motion despite its name. Layout and colour get little attention; only `apple-design` goes deep on type.
- Parts assume Motion and Base UI (`useSpring`, `--transform-origin`). The main skill says UI motion should stay under 300 ms, yet some of its own examples run at 400 ms.
- Used together with Jakub Krehel's suite, the values clash: press scale is 0.97 (range 0.95 to 0.98) here and exactly 0.96 in `better-ui`, and springs here may bounce while `better-ui` keeps bounce at 0. A dashboard built with both shipped both press scales. Pick one and write it into your project rules.
- `write-swift` and `ask-sonner` are not general UI guidance; leave them out if that is all you want.

## Reusable ideas

- Decide whether to animate from how often the user sees the element, before choosing any curve.
- Move slowly where the user is deciding and quickly where the system is answering; make exits faster than entrances.
- Give every review the same Before, After and Why table.
- Keep auditing apart from implementing: a read-only pass writes self-contained plans that any agent can run.
- Teach the agent precise names for effects such as rubber-banding or pop in; a named effect gets better motion than a description.

## Related

[UI Skills](ui-skills.md), [Impeccable](impeccable.md), [Easing Wizard](easing-wizard.md), [Transitions.dev](transitions-dev.md)
