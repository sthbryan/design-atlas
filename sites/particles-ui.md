---
title: Particles UI
description: Hosted design-token platform for versioning, reviewing and exporting tokens, with MCP, CLI and API access.
url: https://www.particles-ui.com/
type: tool
formats: token versioning · review and governance · Figma and code export · MCP server · CLI · API
topics: [design-tokens, components, documentation]
verdict: useful
agent: [mcp, cli, api]
pricing: freemium
licence: Commercial hosted platform with a free plan, Pro listed at $19 a month and Team at $29 an editor a month at review. The site calls its CLI open source but does not name the licence, so verify it in the repository before shipping.
licence_class: proprietary-paid
reviewed: 2026-12-07
status: active
related: [tokens-studio, design-token-kit, shadcndesign-ds-manager]
---
[← Atlas](../site/home.md) · Topics: [design-tokens](../topics/design-tokens.md), [components](../topics/components.md), [documentation](../topics/documentation.md)

# Particles UI

## What it is

Particles UI hosts design tokens as a versioned, reviewable artefact. Tokens move from Figma into the platform, get branches, history and governance rules, and come out as code for the projects that consume them. It exposes an MCP server, a CLI and an API on top of the platform.

## When to open it

- When more than one product consumes the same tokens and someone has to approve changes.
- When a token change needs a record of who changed what and why, not just a Git diff of JSON.
- When you want an agent to answer questions about token impact or contrast across the system.

## Most useful

- Branches and reviews for token changes, which treats tokens like code without making designers use Git.
- Impact analysis before a rename, so consumers of a token are known in advance.
- Accessibility checks on token pairs as part of governance rather than a separate audit.
- MCP tools that expose search, impact and governance to an agent, including controlled writes.

## Using it with agents

The MCP server is the documented agent channel, with token, search, impact and accessibility tools. The CLI and API cover scripted work. Write access through MCP is the part to restrict, since a token rename can break every consuming project.

## Watch out for

- The platform is commercial and the free plan is limited; the paid tiers carry the governance features.
- The CLI is described as open source without a named licence, so check the repository.
- A hosted token service becomes a dependency: plan for export if you ever need to leave.

## Reusable ideas

- Put accessibility checks and impact analysis inside the token review, not after it.
- Give agents read tools for tokens and gate write tools behind approval.

## Related

[Tokens Studio](tokens-studio.md), [Design Token Kit](design-token-kit.md), [shadcn Design DS Manager](shadcndesign-ds-manager.md)
