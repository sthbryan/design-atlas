---
title: FasalZein Design Skills
description: Choose UX principles by the decision at hand, then check the resulting flow in source and in a running browser.
url: https://www.skills.sh/fasalzein/design-skills
type: agent-skill-collection
formats: UX heuristics · design reviews · UI verification scripts
topics: [agent-skills, ux-patterns]
verdict: useful
agent: [skill, cli]
pricing: free
licence: Free at review. The project README declares MIT. A separate repository licence file was not present at review. The older standalone fasalzein/laws-of-ux repository carries an MIT LICENSE file.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [laws-of-ux, definitive-ux-laws-of-ux, laws-of-ux-lou, interface-design, superfuture-design-review]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [ux-patterns](../topics/ux-patterns.md)

# FasalZein Design Skills

## What it is

A collection that connects UX principles, component design and verification. Its [laws-of-ux skill](https://www.skills.sh/fasalzein/design-skills/laws-of-ux) groups principles by decisions such as navigation, input, feedback and recovery.

The same author also published an older, standalone [laws-of-ux](https://www.skills.sh/fasalzein/laws-of-ux/laws-of-ux) in its own repository, released on 2026-04-30 and not changed since. Both cover the 30 Laws of UX but differ in shape:

- **Current version, in this collection**: eight sections named after the decision at hand (navigation, forms, multi-step flows, actions, feedback, layout, copy, errors). The agent picks the sections a change touches, applies each rule and finishes with an audit table that has a row per section. It was rewritten this way in November 2026.
- **Older version, its own repository**: one file ordered by psychology (decision and memory cost, familiarity, attention, memory of the experience, motor cost and timing, grouping, robustness and prioritisation), followed by a decision matrix and a self-check list. There is no closing audit step.

## When to open it

A working flow still asks people to remember details from another step, or a failed submission leaves them guessing what to do. Start with the decision that causes friction.

## Most useful

Read the form and recovery sections together. For a booking flow, keep the selected date visible on the confirmation screen and preserve it if a different field fails validation. Verify that visitors can correct the field without restarting.

## Using it with agents

Invoke the relevant skill explicitly. The current laws-of-ux sets `disable-model-invocation: true` (since September 2026, like design-craft and design-qa), so in Claude Code and other agents that honour that field it runs only when called by name; install it with `npx skills add fasalzein/design-skills -s laws-of-ux`. The older standalone skill has no such flag, so the agent can load it on its own when a UX decision comes up; install it with `npx skills add fasalzein/laws-of-ux`. Install one or the other, not both, since they share the name `laws-of-ux`. Pair the decision with an observable outcome and check it with [design-qa](https://www.skills.sh/fasalzein/design-skills/design-qa). The [repository guide](https://github.com/FasalZein/design-skills#design-qa) lists local scanner dependencies and explains which checks require a rendered page.

## Watch out for

The full workflow references other skill packs. Check which are available before adopting it. A named UX principle gives a reason to try a change. Evidence from the actual task determines whether it helped. Review the project's [licence statement](https://github.com/FasalZein/design-skills#license) before reuse.

## Reusable ideas

For every finding, record the user's goal, the extra effort imposed by the current screen and the action that would demonstrate an improvement. This also gives a reviewer a repeatable test.

## Related

[Laws of UX](laws-of-ux.md), [Definitive UX Laws of UX](definitive-ux-laws-of-ux.md), [laws-of-ux-lou](laws-of-ux-lou.md), [Interface Design](interface-design.md), [Superfuture Design Review](superfuture-design-review.md)
