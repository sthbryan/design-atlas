---
title: MADR
description: Lightweight Markdown template for architectural decision records, useful for documenting design system and token decisions in git.
url: https://adr.github.io/madr/
type: template-library
formats: Markdown templates · ADR guide · linting tools
topics: [documentation, agents-and-prompts]
verdict: useful
agent: []
pricing: free
licence: Dual-licensed under MIT and CC0 at review; you may choose either licence for the work.
licence_class: open-source-permissive
licences:
  code: open-source-permissive
  assets: public-domain
reviewed: 2026-12-21
status: active
related: [designmd, zeroheight, design-system-checklist, mintlify]
---
[← Atlas](../site/home.md) · Topics: [documentation](../topics/documentation.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# MADR

## What it is

MADR (Markdown Architectural Decision Records) is a template format for recording significant architectural decisions in Markdown. An ADR captures one decision, its context, considered options, the decision and its consequences. The project provides full, minimal and bare templates, guidance on applying MADR and tooling for creating and linting records.

## When to open it

When a team needs a durable record of why a design system, token model, component API or accessibility approach was chosen. It is especially relevant before a migration or when agents and new team members need context that code alone does not carry. A short ADR folder in the repository is often enough.

## Most useful

- **Templates**: full template with explanations, minimal template for mandatory sections, and bare variants without instructions.
- **Example records**: sample ADRs showing how to write context, options and consequences.
- **Decision guidance**: when to write an ADR, how to number and title them, and how to handle superseded decisions.
- **Tooling**: links to tools that create, lint and manage ADRs in a repository.
- **Versioned format**: MADR follows semantic versioning and publishes changes in a changelog.
- **Category guidance**: advice for larger projects that group decisions by category.

## Using it with agents

No official MCP or API was verified at review; it is plain Markdown in a git repository, so coding agents can read it directly. Ask an agent to read `docs/decisions` before changing tokens or component APIs, and to add a new ADR for any significant decision. Keep the record short and factual.

## Watch out for

- ADRs record decisions, not full specifications; pair them with design docs and code.
- The template has many optional sections; a small team can use the minimal version.
- Old decisions need a status such as superseded or deprecated; review them during migrations.
- The repository defaults to the develop branch; use the released templates for production work.

## Reusable ideas

- Keep decisions beside the code in Markdown so they are reviewed like code.
- State the context and options before the decision so future readers understand the trade-off.
- Mark superseded records instead of deleting history.
- Include an ADR step in any design system or token migration.

## Related

[DESIGN.md](designmd.md), [zeroheight](zeroheight.md), [Design System Checklist](design-system-checklist.md), [Mintlify](mintlify.md)
