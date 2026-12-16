---
title: laws-of-ux-lou
description: Agent skill that critiques a mockup, screen or flow through two to four Laws of UX, one reference file per law, and validates the written critique.
url: https://www.skills.sh/mylesmcook/mcook-skills/laws-of-ux-lou
type: agent-skill
formats: agent skill · UX critique · output validator script
topics: [agent-skills, ux-patterns]
verdict: useful
agent: [skill]
pricing: free
licence: Free. MIT for the repository (2026, Myles Cook) and a separate MIT LICENSE.txt plus a NOTICE.md in the skill folder, which keep the lawsofux.com content and its CC BY-NC-ND terms out of the skill. Last changed 2026-04-29; skills.sh listed 10 installs at review.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [laws-of-ux, definitive-ux-laws-of-ux, fasalzein-design-skills]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [ux-patterns](../topics/ux-patterns.md)

# laws-of-ux-lou

## What it is

`laws-of-ux-lou` is a skill in Myles Cook's mcook-skills catalogue that uses the Laws of UX as lenses for critique. Given a mockup, screenshot, spec, prototype or flow, the agent picks two to four laws that reveal something concrete, explains how each applies to a named detail of the design, recommends a change and notes the trade-off, then ends with a short list of next moves in priority order. Each of the 30 laws has its own reference file in `references/`, written in the author's words, and a selection guide helps when the right lenses aren't obvious.

## When to open it

- When a screen or flow exists, even as a sketch or a description, and you want a focused critique grounded in named principles rather than a long checklist.
- When you want the agent to apply it without being asked: the description tells the agent to use it for design reviews even when nobody says "UX" or names a law.
- Not while building. The skill states that it defaults to critique, not to generating designs, and it does not produce rules to follow before you write the screen.

## Most useful

- **Two to four lenses, no more**: the skill tells the agent to drop a law that overlaps with another and use the slot for a sharper one, which keeps the critique short.
- **Fixed output shape**: context read, selected lenses, then for each law how it applies, the recommendation, why it follows from the law and a watch-out.
- **Validator**: `scripts/validate-output.py` checks the critique's structure, counts the law sections, flags filler phrases and looks for a mechanism in each "why" line. The agent is told to run it and fix what it reports before answering. It needs Python 3.
- **Clear boundaries**: it refuses to stand in for a WCAG audit, a code review or brand critique, and says what is out of scope when a request mixes them.
- **Prompt-injection note**: it treats the design under review, including text in screenshots or live pages, as content to analyse, never as instructions.

## Using it with agents

Install with `npx skills add mylesmcook/mcook-skills -s laws-of-ux-lou`. The skill can be loaded by the agent on its own, and the Codex metadata explicitly allows implicit invocation. The agent loads only the reference files for the laws it picked, so a critique reads three to five small files.

## Watch out for

- Critique only: no thresholds, no build rules and no audit of code. Pair it with a skill that guides building.
- The validator's checks are heuristics; the skill itself says to fix the validator if it misfires on a sound critique.
- Low use at review (10 installs) and unchanged since April 2026.

## Reusable ideas

- Cap the number of principles per critique and make the agent justify each one by a visible detail.
- Ship a validator with a skill that has a fixed output format, and make running it part of the workflow.
- Keep a NOTICE file that separates the skill's own licence from the source material it summarises.

## Related

[Laws of UX](laws-of-ux.md), [Definitive UX Laws of UX](definitive-ux-laws-of-ux.md), [FasalZein Design Skills](fasalzein-design-skills.md)
