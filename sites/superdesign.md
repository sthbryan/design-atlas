---
title: Superdesign Skill
description: MIT agent skill for exploring UI directions on a design canvas, extracting design systems and iterating before code.
url: https://github.com/superdesigndev/superdesign-skill
type: agent-skill
formats: agent skill · CLI · design canvas · design-system extraction · presentation and graphic drafts
topics: [agent-skills, ai-interfaces, design-md]
verdict: useful
agent: [skill, cli]
pricing: not-stated
licence: The skill is MIT. The workflow requires the Superdesign CLI and a login, and no price for that service was stated at review, so check it before depending on it.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [impeccable, ui-skills, google-design-md]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [ai-interfaces](../topics/ai-interfaces.md), [design-md](../topics/design-md.md)

# Superdesign Skill

## What it is

Superdesign is an agent skill from the Superdesign project that turns design exploration into a canvas workflow. Instead of writing components straight away, the agent produces several visual directions, branches them, and keeps a saved design-system context for the codebase. It also covers presentations and simple graphics.

## When to open it

- When you want to compare directions before committing to one implementation.
- When a design system has to be extracted from an existing codebase and reused.
- When an agent is generating UI and you want a review step before it edits files.

## Most useful

- Branchable drafts, so two directions can be judged side by side rather than argued about.
- A saved design-system context that carries type, colour and spacing into later drafts.
- Install commands for several agents, including the skills CLI and a Claude Code plugin marketplace.

## Using it with agents

This is an agent skill first: install it and the agent gains the workflow. The CLI and the hosted canvas are the service behind it, and no MCP server was verified.

## Watch out for

- The skill is MIT but the service it talks to has no stated price at review, so treat the free path as unconfirmed.
- A canvas of drafts can become a place to avoid decisions; the value is in choosing one.
- It overlaps with design skills that review code; this one is for direction before code.

## Reusable ideas

- Generate several directions and pick one, instead of polishing the first idea.
- Save the design system once, then reference it from every later draft.

## Related

[Impeccable](impeccable.md), [UI Skills](ui-skills.md), [Google DESIGN.md](google-design-md.md)
