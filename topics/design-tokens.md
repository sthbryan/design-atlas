---
title: Design tokens
description: token formats, editors, synchronisation and the DTCG pipeline from Figma to CSS.
order: 22
---
[← Atlas](../README.md)

# Design tokens

Design tokens are the named values a system reuses: colour roles, type steps, spacing, radii, motion timing. This hub covers the tools that author, version, validate and convert them, mostly in the W3C DTCG format.

## Start here

- [Tokens Studio](../sites/tokens-studio.md): the team workflow: tokens authored in Figma in DTCG or the older format, theme sets, and export for code.
- [Design Token Kit](../sites/design-token-kit.md): the pipeline pick: validate a token file and convert it to CSS custom properties or Tailwind, from a CLI or an API.
- [Winden Tokens](../sites/winden-tokens.md): the free, MIT option for editing Figma variables as a spreadsheet and seeing reference graphs.
- [Google DESIGN.md](../sites/google-design-md.md): read it before defining your own token file's shape; it pairs named token groups with the written rules an agent needs.
- [Adobe Leonardo](../sites/leonardo.md): start here when contrast is the constraint; build light and dark themes from target ratios instead of fixing colours by eye.

## All sources

<!-- atlas:sources:start -->
- [Adobe Leonardo](../sites/leonardo.md): Adobe open source colour tool for contrast-based themes and scales, with WCAG and APCA checks, MCP, llms.txt and an agent skill.
- [Agent UI Atlas](../sites/agent-ui-atlas.md): CC-BY catalogue of 734 UI design languages, 36 image-layer and 18 motion-layer styles with visual cues and agent resources.
- [Bolderr (broken)](../sites/bolderr.md): Mobile app library of 31 real flows with screens, design systems, tokens, design.md specs and paid editable Figma packs.
- [brandmd](../sites/brandmd.md): Local CLI that measures a live site and writes a DESIGN.md, CSS, Tailwind, JSON or HTML, checked with Google's linter.
- [Chrono Skin (broken)](../sites/chrono-skin.md): Generates era-based web style packs with a .design folder, tokens and rules that coding agents follow for every screen.
- [CSS Crème](../sites/css-creme.md): Gallery that decodes real web interfaces into measured tokens, DESIGN.md files and installable design systems, with a free MCP server.
- [Dembrandt](../sites/dembrandt.md): Open-source CLI and MCP server that extracts design systems from live sites, exports tokens and checks drift in CI.
- [Design Token Kit](../sites/design-token-kit.md): Open-source toolkit that validates, converts and previews DTCG tokens, with a CLI, API and a Figma plugin.
- [Design Tokens Community Group](../sites/design-tokens-community-group.md): W3C community group standardising design tokens and publishing the DTCG JSON format, now at its first stable version 2025.10.
- [design.how](../sites/design-how.md): Free design systems for agents: four installable systems, nine skills, 75 visuals, Markdown docs and MIT source.
- [designpull](../sites/designpull.md): Chrome extension that combines page screenshots with CSS extraction to write a DESIGN.md, using Gemini, OpenAI, Claude or local Ollama.
- [Duply](../sites/duply.md): Library of 311 real product design systems as ready-to-use DESIGN.md files, with previews, copy buttons and raw Markdown endpoints.
- [Equinor Palette Generator](../sites/equinor-palette.md): OKLCH theme builder from Equinor's design system with editable palettes, a semantic token matrix and APCA and WCAG contrast tables.
- [Flowstep](../sites/flowstep.md): Agent-ready design canvas that imports live components from code, lets agents propose real screens and ships kept changes as a PR.
- [Fluid Type Scale Calculator](../sites/fluid-type-scale.md): Calculator that generates fluid font size variables with CSS clamp, with preview, container units and rem output.
- [Frontify](../sites/frontify.md): Brand management platform for guidelines, assets and templates, with an MCP server and API for brand-aware agents.
- [Google DESIGN.md](../sites/google-design-md.md): An alpha format from Google Labs pairing design tokens with written guidance for coding agents, plus a CLI to lint it.
- [Modular Scale (broken)](../sites/modularscale.md): Calculator for modular scales in typography, with ratios, target sizes, plugins and reference results.
- [Particles UI](../sites/particles-ui.md): Hosted design-token platform for versioning, reviewing and exporting tokens, with MCP, CLI and API access.
- [Rainbrand Brand Guidelines](../sites/rainbrand.md): Library of 200 brand guideline pages covering logos, colours, fonts and voice, each with a downloadable Brand Skill for agents.
- [Salesforce Lightning Design System](../sites/salesforce-lightning.md): Salesforce's SLDS 2 design system: styling hooks as CSS custom properties, components, patterns and AI development guidance.
- [shadcn Design DS Manager](../sites/shadcndesign-ds-manager.md): Visual editor for shadcn/ui design systems: tune tokens on a live component canvas and install changes by CLI or MCP.
- [Specimen](../sites/specimen.md): Archive of 1,290 design systems measured from live product sites, with DESIGN.md, CSS variables, Tailwind themes and JSON exports.
- [Style Dictionary](../sites/style-dictionary.md): Open-source token build system that turns DTCG JSON into CSS, JavaScript, iOS, Android and other outputs from one config.
- [Style Dictionary Configurator](../sites/style-dictionary-configurator.md): Browser tool for trying Style Dictionary token transforms and seeing platform output without a local build.
- [StyleKit](../sites/stylekit.md): Library of 154 visual UI styles with tokens, component recipes, Tailwind constraints, prompts, MCP server, skill and CLI.
- [StyleMoth](../sites/stylemoth.md): Library of 660+ website design systems turned into DESIGN.md, tokens, CSS and Tailwind files, with an MCP server for agents.
- [Terrazzo](../sites/terrazzo.md): Open-source DTCG token toolkit with a CLI, linting, plugins and code generation for CSS, Sass, JS/TS, Swift, Tailwind and more.
- [Tokens Studio](../sites/tokens-studio.md): Figma plugin and token platform for authoring, theming, syncing and exporting design tokens in the W3C DTCG format.
- [Typescale](../sites/typescale.md): Typography tool for building responsive type scales with classic ratios, live preview and CSS export.
- [ui taste (uitaste.dev)](../sites/uitaste-dev.md): Library of 1,350 measured web pages, captured on desktop and mobile with fonts, colours, spacing and an agent skill for Claude Code.
- [Winden Tokens](../sites/winden-tokens.md): Free MIT Figma token manager with spreadsheet and graph views, plus palette and scale generation.
- [Zeplin](../sites/zeplin.md): Design delivery workspace for specs, annotations, flows and design system cataloguing, with MCP, API and CLI access.
- [zeroheight](../sites/zeroheight.md): Design system management platform: connect Figma, Storybook and code, publish docs, manage tokens and give agents context over MCP.
<!-- atlas:sources:end -->

## Patterns worth reusing

- Keep one token source and generate every platform output from it, instead of hand-editing CSS and Tailwind separately.
- Model themes as the same token names with different values, so components never fork per brand.
- Validate token references in the build, so a renamed token fails loudly rather than silently falling back.
- Treat tokens as a reviewed artefact: branches, history and approval, with the same rules as code.
- Show token edits on real components, not swatches, before they ship.

## Pitfalls

- DTCG is still a draft, so an export that works today may need a version check later.
- Hosted token platforms become the source of truth; check that export works before you depend on one.
- An MCP server with write access can rename tokens across every consumer, so gate writes behind review.
- Several tools call themselves open source without naming a licence; verify the repository before shipping.

## Related topics

- [Color](color.md)
- [Documentation](documentation.md)
- [Components](components.md)
