---
title: Dembrandt
description: Open-source CLI and MCP server that extracts design systems from live sites, exports tokens and checks drift in CI.
url: https://github.com/dembrandt/dembrandt
type: tool
formats: DESIGN.md extraction · DTCG tokens · Tailwind and HTML output · MCP server · CI drift checks
topics: [design-md, design-tokens, documentation]
verdict: useful
agent: [mcp, cli]
pricing: free
licence: MIT, stated in the repository. A hosted app is in beta and its pricing was not verified at review.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [brandmd, designpull, google-design-md]
---
[← Atlas](../site/home.md) · Topics: [design-md](../topics/design-md.md), [design-tokens](../topics/design-tokens.md), [documentation](../topics/documentation.md)

# Dembrandt

## What it is

Dembrandt extracts a design system from a live website with a browser, then exports it as a DESIGN.md, DTCG tokens, Tailwind or HTML. It runs as a CLI and as an MCP server, and it can compare a live site against a committed baseline, which turns design drift into a check that can run in CI.

## When to open it

- When a rebuild has to start from what the current site actually uses.
- When you want a design-consistency check in CI rather than a one-off audit.
- When an agent should extract or analyse a site through MCP.

## Most useful

- Multi-page extraction instead of one representative page.
- A drift check against a baseline, which is the rare feature here.
- MCP tools exposed for MCP-compatible clients, plus GitHub Actions support.

## Using it with agents

MCP integrations are documented for several clients, and the CLI can run in a workflow. That makes it one of the few extractors an agent can operate end to end.

## Watch out for

- Extracted tokens describe the current site, including its inconsistencies.
- Drift checks need a baseline the team agrees is correct.
- The hosted beta has no verified pricing; the CLI is the supported path.

## Reusable ideas

- Commit an extracted baseline and check drift, so a redesign is a diff.
- Extract several page types, because a marketing page and an app screen use different tokens.

## Related

[brandmd](brandmd.md), [designpull](designpull.md), [Google DESIGN.md](google-design-md.md)
