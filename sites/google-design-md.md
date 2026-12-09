---
title: Google DESIGN.md
description: An alpha format from Google Labs pairing design tokens with written guidance for coding agents, plus a CLI to lint it.
url: https://github.com/google-labs-code/design.md
type: documentation
formats: DESIGN.md format spec · YAML token groups · section order · CLI lint and token export
topics: [design-md, design-tokens, documentation]
verdict: very-useful
agent: [cli]
pricing: free
licence: Apache-2.0, stated in the repository.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
note: The format is marked alpha, so treat the spec as moving. It is a different format from the atlas's own site/DESIGN.md, which the design-atlas-ui skill owns.
related: [brandmd, dembrandt, designmd]
---
[← Atlas](../site/home.md) · Topics: [design-md](../topics/design-md.md), [design-tokens](../topics/design-tokens.md), [documentation](../topics/documentation.md)

# Google DESIGN.md

## What it is

Google Labs publishes an open format called DESIGN.md that pairs machine-readable design tokens with human-readable guidance, so a coding agent has both values and reasons in one file. Tokens live in YAML, either as front matter or in code blocks inside sections, and cover colours, typography, radii, spacing, motion and components. The repository also ships a CLI that lints a file, checks token references and computes contrast.

## When to open it

- When you are defining what a DESIGN.md should contain for a project or a team.
- When a generated design file needs validating before an agent consumes it.
- When you are comparing conventions: Google's token schema, Shopify's free-form theme note, the atlas's own format.

## Most useful

- A named token group structure, so two files from different teams can be compared.
- A canonical section order, from overview and colour through components and do's and don'ts.
- A CLI that checks token references and contrast, which makes the format testable.

## Using it with agents

The file is written to be read by an agent, and the CLI is the machine channel: it lints and exports tokens. Google Stitch consumes the format, and any agent that reads Markdown can use it, but no MCP server was documented.

## Watch out for

- The spec is alpha and sections are optional, so two valid files can look quite different.
- It is a format, not a source of design judgement; a valid file can still describe a bad system.
- It is not the same file as the atlas's `site/DESIGN.md`, which follows a different, stricter schema.

## Reusable ideas

- Put tokens and the reason for them in one file, next to each other.
- Validate the file in CI so token references cannot rot.

## Related

[brandmd](brandmd.md), [Dembrandt](dembrandt.md), [DESIGN.md](designmd.md)
