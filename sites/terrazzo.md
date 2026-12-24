---
title: Terrazzo
description: "Open-source DTCG token toolkit with a CLI, linting, plugins and code generation for CSS, Sass, JS/TS, Swift, Tailwind and more."
url: https://terrazzo.app/
type: tool
formats: CLI · DTCG linting and validation · plugins · JS API · output integrations
topics: [design-tokens, documentation]
verdict: useful
agent: [cli]
pricing: free
licence: "MIT. The site describes a collection of MIT-licensed open-source tools, and the repository (terrazzoapp/terrazzo) is MIT at review. The npm package @terrazzo/cli is at 2.11.0; free for commercial use."
licence_class: open-source-permissive
reviewed: 2026-12-24
status: active
related: [style-dictionary, design-token-kit, design-tokens-community-group, winden-tokens]
---
[← Atlas](../site/home.md) · Topics: [design-tokens](../topics/design-tokens.md), [documentation](../topics/documentation.md)

# Terrazzo

## What it is

Terrazzo is a collection of MIT-licensed open-source tools for managing design tokens in DTCG JSON and generating code for different platforms. The homepage says "Design systems for everyone" and lists CLI, docs, plugins and GitHub, with "Design Lab coming soon". The CLI, installed as @terrazzo/cli, provides init, build, lint, check and bundle commands; the config lives in terrazzo.config.ts. The docs list integrations for Android, CSS, CSS-in-JS, Sass, JS/TS, Storybook, Swift, Tailwind and Vanilla Extract, plus guides for DTCG tokens, resolvers and theming, Figma import and migrating to 2.x.

## When to open it

Open it when tokens are kept as DTCG JSON and you want validation, linting and code generation with a short config. It is a lighter alternative to Style Dictionary when the listed integrations cover your targets, and a good source for DTCG vocabulary and linting practice.

## Most useful

- **DTCG checks**: tz check validates a token file against the DTCG specification, and tz lint runs the linter on its own; tz build also runs linting.
- **The CLI**: init scaffolds a terrazzo.config.ts and can start from a popular open-source design system; build, lint, check and bundle cover the workflow.
- **Plugins and integrations**: output plugins and integrations for CSS, CSS-in-JS, Sass, JS/TS, Tailwind, Swift, Android, Storybook and Vanilla Extract.
- **Guides**: DTCG tokens, resolvers and theming, import from Figma, styleguide, linting and migrating to 2.x.
- **Extensibility**: a plugin API and a JS API sit beside the CLI for custom pipelines.

## Using it with agents

The CLI is the agent path: install @terrazzo/cli (2.11.0 at review) with npm, pnpm or bun, then run tz init, tz check, tz lint or tz build inside the project. The binaries are tz and terrazzo. No real llms.txt was found at review (the path returned HTML) and no MCP server was documented; the docs are readable HTML pages.

## Watch out for

- "Design Lab" is listed as coming soon at review; do not plan around it yet.
- The Getting Started page still says resolvers and other 2025.10 DTCG features are coming in 2.0 while npm already serves 2.11.0; check the guide that matches your installed version.
- The integration list is specific; confirm your target platform or framework is covered before committing to the tool.
- DTCG is evolving, so lint rules and token types can change between releases; pin the version in the lockfile.
- No mobile app or hosted service is offered; it is a local toolkit run in your own build.

## Reusable ideas

- Treat token validation and linting as part of the build, not a separate review step.
- Ship a starter config that can adopt an existing open-source design system.
- Keep one plugin per output target so teams can add Tailwind or Swift without changing token files.
- TypeScript config makes a token pipeline easier to read and extend.

## Related

[Style Dictionary](style-dictionary.md), [Design Token Kit](design-token-kit.md), [Design Tokens Community Group](design-tokens-community-group.md), [Winden Tokens](winden-tokens.md)
