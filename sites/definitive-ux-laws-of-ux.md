---
title: Definitive UX Laws of UX
description: Agent skill that turns the 30 Laws of UX into quick answers, reviews and build rules with current thresholds, loading one decision area at a time.
url: https://www.skills.sh/sergioribera/definitive-ux/laws-of-ux
type: agent-skill
formats: agent skill · quick answers · UX review · build rules · part of the definitive-ux pack
topics: [agent-skills, ux-patterns]
verdict: useful
agent: [skill]
pricing: free
licence: Free. The repository LICENSE is MIT (2026, Sergio Ribera) with an added attribution note for the work it adapts, which is why GitHub labels it unrecognised. The skill was last changed on 2026-11-26; the repo had 1 star and skills.sh listed 3 installs for this skill at review.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [laws-of-ux, laws-of-ux-lou, fasalzein-design-skills]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [ux-patterns](../topics/ux-patterns.md)

# Definitive UX Laws of UX

## What it is

`laws-of-ux` is one skill from Sergio Ribera's definitive-ux pack, which had 14 skills at review, including a router skill called `definitive-ux` that picks which ones run. This one applies the 30 principles catalogued on lawsofux.com to a concrete interface: an observed problem, the one law that explains it and a fix in the project's own stack. The summaries are the author's own words, and each law links back to its page on lawsofux.com.

The skill works in four modes: a short quick answer to one question, a standalone audit, a set of rules to decide before building, and a "why layer" that supplies the law behind a finding when another review skill is doing the audit. The main file holds a one-line gist of every law, a block of thresholds and the audit and build rules. Six area files (layout, navigation and choices, forms and input, feedback states, onboarding and flows, ethics) sit in `references/areas/`, and the skill tells the agent to read at most three of them per task.

## When to open it

- When you want one UX skill that triggers on its own for quick questions, such as the right size for a button or whether a delay is too long, and also handles audits and build planning.
- When you need current numbers rather than folklore: the target sizes and the line on Miller's law below are the reason to pick it.
- When the project is a Rust desktop app (Freya, egui, gpui). The area files carry Rust-specific red flags next to the web ones.

## Most useful

- **Thresholds**: 24 by 24 px as the web minimum with WCAG 2.2 SC 2.5.8 cited and 44 by 44 as the recommendation, the platform sizes for iOS and Android, response-time bands from instant to "show a cancel button", 45 to 75 characters per line, and contrast ratios.
- **Miller's law handled correctly**: the skill says the 7 plus or minus 2 figure is about what people must hold in mind, not a cap on menu length, and works with about four chunks.
- **Audit discipline**: every finding needs observable evidence, and findings are split into defects, risks (with what would confirm them) and suggestions that must not be dressed up as defects. One or two laws per finding at most, and typically four to eight findings.
- **Build mode ends with a short "UX decisions" note** pairing each decision with its law, so a reviewer can check the reasoning.
- **Conflicts named**: it spells out when laws pull against each other (Hick and Occam against Tesler, Jakob against differentiation) and what to do.
- **Ethics area**: the skill owns dark-pattern and consent checks, such as pre-ticked consent and manipulative defaults.

## Using it with agents

Install only this skill with `npx skills add sergioribera/definitive-ux -s laws-of-ux`. Its SKILL.md has no flag that disables model invocation, so the agent can load it on its own when a UX question comes up; the Codex metadata adds a display name and a default prompt. The whole pack also installs as a Claude Code plugin with a prompt hook that routes UI work to the router, but that is optional and only Claude Code runs the hook. Answers come back in the user's language with law names kept in English.

## Watch out for

- For framework idioms the skill defers to another skill in the pack, `stack-map`. Installing `laws-of-ux` alone leaves that pointer dangling; the laws, thresholds and web red flags still work, so you don't need `stack-map` unless you want its API maps.
- The description says it is usually called by the `definitive-ux` router, and the why-layer mode names the pack's `better-interface` and `design-review` skills. Without them, use the quick answer, audit and build modes.
- The Rust examples are specific to particular framework versions; check them against the version you use.
- Very new and barely used at review (3 installs, 1 star), so expect changes. Pin the version you install.

## Reusable ideas

- Split a principle catalogue into a small always-loaded core and area files, and cap how many areas a task may load.
- Separate defects, risks and suggestions in every audit, and require evidence for each finding.
- Close a build with a short list of decisions and the law behind each one.

## Related

[Laws of UX](laws-of-ux.md), [laws-of-ux-lou](laws-of-ux-lou.md), [FasalZein Design Skills](fasalzein-design-skills.md)
