---
title: Zeplin
description: Design delivery workspace for specs, annotations, flows and design system cataloguing, with MCP, API and CLI access.
url: https://zeplin.io
type: tool
formats: design handoff · specs · annotations · flows · styleguides · MCP server · API · CLI
topics: [documentation, design-tokens, agents-and-prompts]
verdict: useful
agent: [mcp, api, cli]
pricing: freemium
licence: Free plan includes one project; paid plans list Advanced at $12 per seat per month billed annually and per-project tiers from $13.75 per month at review. Hosted commercial service.
licence_class: proprietary-paid
reviewed: 2026-12-21
status: active
related: [figma, zeroheight, mintlify, design-system-checklist]
---
[← Atlas](../site/home.md) · Topics: [documentation](../topics/documentation.md), [design-tokens](../topics/design-tokens.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Zeplin

## What it is

Zeplin is a design delivery and handoff workspace. Designers publish final screens from design tools; developers read specs, annotations, assets, design tokens and flows without digging through live design files. It adds screen version history, approvals, styleguides and links between components and code, plus MCP, API and CLI access.

## When to open it

When a team needs a stable handoff layer between design and engineering, especially across multiple projects or when designs change often. It is a good model for separating in-progress design work from ready-for-development screens, and for connecting published screens to a design system and coded components.

## Most useful

- **Specs and assets**: measurements, colours, typography, spacing and exportable assets on published screens.
- **Annotations and flows**: notes on behaviour or implementation, plus Flow Boards for journeys.
- **Version history**: per-screen versions and comparison, inspired by version control.
- **Design system**: styleguides, components connected to code, and tokens available to developers.
- **Agent access**: MCP server for specs, annotations, assets and tokens; REST API and CLI also documented.
- **Integrations**: Figma and other design tools, Jira, Azure, Storybook, Slack, Teams and VS Code at review.

## Using it with agents

Connect the MCP server to Cursor, Windsurf or VS Code with Copilot, or call the API and CLI from a script. An agent can pull structured screen and component specs, annotations and tokens to generate UI code. Point it at a published screen, require it to use the design tokens, and review output against the target platform.

## Watch out for

- The free plan includes one project and 100 screens at review; paid plans start from per-project or per-seat tiers.
- Zeplin adds a step: someone must publish and maintain screens after design changes.
- Hosted commercial service; check the linked terms before storing sensitive product designs.
- Specs do not capture every interaction or edge case; annotations still matter.

## Reusable ideas

- Separate in-progress design files from published, ready-for-development screens.
- Version each screen like code so developers can see what changed.
- Annotate behaviour and edge cases beside the visual spec.
- Connect design components to code components and tokens so handoff stays in sync.

## Related

[Figma](figma.md), [zeroheight](zeroheight.md), [Mintlify](mintlify.md), [Design System Checklist](design-system-checklist.md)
