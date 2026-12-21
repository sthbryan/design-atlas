---
title: SVGO
description: MIT SVG optimizer for Node.js and the command line, with a JavaScript API and plugins for common build tools.
url: https://svgo.dev
type: tool
formats: Node.js library · CLI · JavaScript API · build tool integrations
topics: [icons, assets]
verdict: useful
agent: [cli]
pricing: free
licence: Free and open source. MIT for the source code (repo `svg/svgo`, about 22.9k stars at review; npm `svgo` 4.1.0); site content and assets under CC BY 4.0.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [svgrepo, iconify, svgl, icon-foundry]
---
[← Atlas](../site/home.md) · Topics: [icons](../topics/icons.md), [assets](../topics/assets.md)

# SVGO

## What it is

SVGO is a tool for optimizing SVG files. It runs as a Node.js library, a command line tool and a JavaScript API, and many build tools and frameworks bundle or integrate it, including Docusaurus, PostCSS and webpack. It removes editor metadata, unused definitions, redundant attributes and other weight while keeping the drawing.

## When to open it

When exporting icons, illustrations or logos for the web and the files are larger than they should be. It is especially useful as a build step in an icon pipeline or before committing SVG assets to a component library. For a one-off visual check in the browser, use its playground (SVGOMG).

## Most useful

- **CLI and API**: `npx svgo` for files and folders, or the JavaScript API for custom pipelines.
- **Configurable plugins**: control which optimizations run, from removing metadata and cleanup to rounding numbers and minifying paths.
- **Build integrations**: many tools already call SVGO, so check your bundler before adding it twice.
- **One-off browser check**: the site links a playground for pasting SVG and comparing the result.
- **Docs and help**: separate documentation for the CLI and API, with plugin guidance.

## Using it with agents

An agent can run `npx svgo` through its terminal and call the JavaScript API from a script. There is no MCP server or `llms.txt` at review. Ask the agent to keep a backup, use a project config file, and compare the rendered SVG before and after optimization; aggressive plugins can change appearance.

## Watch out for

- Optimization can break SVGs that rely on IDs, styles, masks or hidden elements; test the rendered result and disable plugins as needed.
- Do not run it blindly on animated SVGs or SVGs with scripts without checking.
- The playground is a separate project (SVGOMG); confirm which SVGO version it uses.
- Different versions change defaults and plugin names; pin the version in CI.

## Reusable ideas

- Optimize SVG assets in the build or CI instead of by hand on each export.
- Keep an explicit SVGO config in the repo so every contributor gets the same output.
- Compare render and file size before accepting aggressive path or ID changes.
- Pair an optimizer with a visual preview step in the asset workflow.

## Related

[SVG Repo](svgrepo.md), [Iconify](iconify.md), [Svgl](svgl.md), [Icon Foundry](icon-foundry.md)
