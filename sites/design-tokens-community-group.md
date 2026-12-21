---
title: Design Tokens Community Group
description: W3C community group standardising design tokens and publishing the DTCG JSON format, now at its first stable version 2025.10.
url: https://www.designtokens.org
type: guidelines
formats: specification · technical reports · glossary · examples · living drafts
topics: [design-tokens, documentation]
verdict: useful
agent: []
pricing: free
licence: The site does not state a licence for the specification text at review; the community group repository reports no detected licence.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [tokens-studio, design-token-kit, zeroheight, penpot]
---
[← Atlas](../site/home.md) · Topics: [design-tokens](../topics/design-tokens.md), [documentation](../topics/documentation.md)

# Design Tokens Community Group

## What it is

The Design Tokens Community Group (DTCG) is a W3C community group of designers, developers and tool vendors that writes and maintains the Design Tokens specification. Its main output is the DTCG JSON format for defining and exchanging design tokens across tools. The group announced the first stable format version, 2025.10, in October 2025, and keeps a living draft on the site.

## When to open it

When you need the reference format for exporting or importing design tokens, or when you are choosing a token structure that must move between Figma, code, documentation and other tools. It is also the place to check which tools and projects say they implement DTCG tokens.

## Most useful

- **Specification**: modules for token types, groups, aliases and format structure, plus technical reports and a living draft.
- **Stable version**: format version 2025.10, the first stable release, announced in October 2025.
- **Glossary and examples**: definitions and sample token files that help a team agree on names and types.
- **Adopters and participants**: a list that includes Abstract, Adobe, Figma, Framer, Knapsack, Marvel, Penpot, Sketch, Style Dictionary, Supernova, Tokens Studio, Zeplin, zeroheight and others.
- **Work in the open**: issues, discussions and community calls on the group's GitHub repository.

## Using it with agents

There is no MCP server or `llms.txt` at review. The specification pages are readable as text and can be given to an agent as a format reference; pair them with a validator or a tokens tool from the adopters list. The site warns that tools vary in how much of the draft they implement, so check the actual output.

## Watch out for

- The site does not state a licence for the specification text, and the repository shows no detected licence; check before republishing large parts.
- This is a community group report and living draft, not a finished product or a formal W3C Recommendation.
- Tool support differs by version and feature; test round trips between your specific tools.
- The site links to implementing tools but does not review or endorse them.

## Reusable ideas

- Use one open JSON format for tokens so design tools, code and docs can exchange the same file.
- Give a format a dated stable version and keep a living draft beside it.
- Publish a glossary and examples next to the specification so non-authors can adopt it faster.
- List adopters and participants openly to show real production use.

## Related

[Tokens Studio](tokens-studio.md), [Design Token Kit](design-token-kit.md), [zeroheight](zeroheight.md), [Penpot](penpot.md)
