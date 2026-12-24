---
title: Style Dictionary
description: "Open-source token build system that turns DTCG JSON into CSS, JavaScript, iOS, Android and other outputs from one config."
url: https://styledictionary.com/
type: tool
formats: CLI · Node.js library · transforms and formats · live demo
topics: [design-tokens, documentation]
verdict: very-useful
agent: [cli]
pricing: free
licence: "Apache-2.0. The source repository (style-dictionary/style-dictionary) is active and the npm package style-dictionary is at 5.8.1 at review. Free for commercial use; keep the licence and notice files when redistributing."
licence_class: open-source-permissive
reviewed: 2026-12-24
status: active
related: [design-token-kit, design-tokens-community-group, tokens-studio, style-dictionary-configurator]
---
[← Atlas](../site/home.md) · Topics: [design-tokens](../topics/design-tokens.md), [documentation](../topics/documentation.md)

# Style Dictionary

## What it is

Style Dictionary is an open-source build system that parses and transforms design tokens, then exports them to the platforms a project needs: iOS, Android, CSS, JavaScript, HTML, Sketch files, style documentation or custom formats. It runs in Node.js and the browser. The tool is forward-compatible with the Design Tokens Community Group (DTCG) specification, and the docs cover transforms, format helpers, filters, parsers, preprocessors, actions, hooks and the configuration API. The home page includes a live demo that accepts JSON or ZIP tokens, converts them to DTCG and shows a CSS export.

## When to open it

Open it when one token source must feed several platforms, when a build pipeline in CI has to generate CSS or native files, or when you are moving a token set toward the DTCG format. It is also the reference to read before writing custom transforms and formats.

## Most useful

- **One source, many outputs**: built-in formats cover CSS, JavaScript, iOS, Android and more, and custom formats can target anything else.
- **The pipeline reference**: docs for parsers, preprocessors, transforms, transform groups, formats, format helpers, filters, file headers, actions and hooks, with built-in lists and utilities.
- **CLI and Node module**: the npm package installs a style-dictionary binary, so a build can run from a shell script or CI, while the Node API fits custom scripts.
- **DTCG support and demo**: the home page describes forward compatibility with the DTCG spec and lets you upload tokens to preview the CSS output.
- **Examples and migrations**: a basic example, splitting output files, and migration guidelines for v4 and v5.

## Using it with agents

The CLI is the agent path: an agent can install the package, edit token JSON or config, run the style-dictionary binary and diff the generated CSS or platform files without a browser. A Node API is also available for scripts. No MCP server or llms.txt was documented at review; the docs are static pages an agent can fetch.

## Watch out for

- The home page links a "Migration to Version 4" page while the docs sidebar includes a v5 migration guide and npm serves 5.x; match the guide to the version you install.
- Output differs by platform, so a format that works for CSS may need custom transforms or formats for iOS and Android.
- The DTCG specification is still evolving; validate token types after upgrading.
- The project is active (npm 5.8.1 at review), so pin the version in the lockfile and rerun the build.
- Apache-2.0 requires keeping the licence and notice files.

## Reusable ideas

- Generate every platform from one token source so names stay consistent.
- Keep transforms small and named by intent (colour, dimension, typography) instead of one giant script.
- Document each format and transform with a runnable example in the same reference.
- Put a browser demo on the docs home so people can see their tokens compile before installing.

## Related

[Design Token Kit](design-token-kit.md), [Design Tokens Community Group](design-tokens-community-group.md), [Tokens Studio](tokens-studio.md), [Style Dictionary Configurator](style-dictionary-configurator.md)
