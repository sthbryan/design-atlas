---
title: brandmd
description: Local CLI that measures a live site and writes a DESIGN.md, CSS, Tailwind, JSON or HTML, checked with Google's linter.
url: https://github.com/yuvrajangadsingh/brandmd
type: tool
formats: DESIGN.md extraction · CSS and Tailwind output · JSON tokens · MCP tool · agent skills
topics: [design-md, design-tokens, assets]
verdict: useful
agent: [cli, mcp, skill]
pricing: free
licence: MIT, stated in the repository. Optional vision extraction uses your own Gemini API key, so provider costs apply.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [designpull, dembrandt, google-design-md]
---
[← Atlas](../site/home.md) · Topics: [design-md](../topics/design-md.md), [design-tokens](../topics/design-tokens.md), [assets](../topics/assets.md)

# brandmd

## What it is

brandmd is a local command line tool that reads a website, measures its styles and writes a design description out of them. Output can be a DESIGN.md that follows Google's format, plain CSS, Tailwind config, JSON tokens or HTML. Extraction can be CSS-only or assisted by a vision model with your own Gemini key, and the project says its DESIGN.md output is tested against the official linter.

## When to open it

- When you need a starting design file for a brand you cannot get documentation from.
- When a migration needs the current site's tokens extracted before a rebuild.
- When an agent should generate a design file from a URL as a first draft.

## Most useful

- Several output formats from one run, so the extraction feeds whichever pipeline you have.
- Linter-tested output, which is unusual among extractors.
- An MCP tool and installable skills alongside the CLI.

## Using it with agents

The CLI, an MCP tool and agent skills are all documented, so an agent can run an extraction and consume the result without manual steps. The vision option depends on a key you supply.

## Watch out for

- Extraction records what a site does, not what it should do; defaults and mistakes come along with the good parts.
- Vision-assisted extraction costs provider credits and can hallucinate structure.
- The output is a draft: names, tokens and rationale need a person's edit before use.

## Reusable ideas

- Validate generated design files with the format's own linter rather than trusting the generator.
- Extract tokens and rationale separately, then reconcile them by hand.

## Related

[designpull](designpull.md), [Dembrandt](dembrandt.md), [Google DESIGN.md](google-design-md.md)
