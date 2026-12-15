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
licence: Free at review. The project README declares MIT. A separate repository licence file was not present at review.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [laws-of-ux, interface-design, superfuture-design-review]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [ux-patterns](../topics/ux-patterns.md)

# FasalZein Design Skills

## What it is

A collection that connects UX principles, component design and verification. Its [laws-of-ux skill](https://www.skills.sh/fasalzein/design-skills/laws-of-ux) groups principles by decisions such as navigation, input, feedback and recovery.

## When to open it

A working flow still asks people to remember details from another step, or a failed submission leaves them guessing what to do. Start with the decision that causes friction.

## Most useful

Read the form and recovery sections together. For a booking flow, keep the selected date visible on the confirmation screen and preserve it if a different field fails validation. Verify that visitors can correct the field without restarting.

## Using it with agents

Invoke the relevant skill explicitly. Pair the decision with an observable outcome and check it with [design-qa](https://www.skills.sh/fasalzein/design-skills/design-qa). The [repository guide](https://github.com/FasalZein/design-skills#design-qa) lists local scanner dependencies and explains which checks require a rendered page.

## Watch out for

The full workflow references other skill packs. Check which are available before adopting it. A named UX principle gives a reason to try a change. Evidence from the actual task determines whether it helped. Review the project's [licence statement](https://github.com/FasalZein/design-skills#license) before reuse.

## Reusable ideas

For every finding, record the user's goal, the extra effort imposed by the current screen and the action that would demonstrate an improvement. This also gives a reviewer a repeatable test.

## Related

[Laws of UX](laws-of-ux.md), [Interface Design](interface-design.md), [Superfuture Design Review](superfuture-design-review.md)
