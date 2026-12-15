---
title: One Design
description: Browser studio for bento grids, App Store screenshots, device frames, backdrops and social sizes, with an MCP server.
url: https://one.design
type: tool
formats: browser design tools · MCP server · llms.txt
topics: [assets, agents-and-prompts]
verdict: useful
agent: [mcp, llms-txt]
pricing: freemium
licence: The terms, updated 9 December 2026, say your files and what you make stay yours and the tools run in your browser. The site and tools remain proprietary. Free tier with limits; Pro and Lifetime plans at review.
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [shotreel, squoosh, appshot-gallery, djectstudio]
---
[← Atlas](../site/home.md) · Topics: [assets](../topics/assets.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# One Design

## What it is

One Design is a browser-based creator studio by Alex Marin in London. It collects small tools for marketing and launch visuals: Bento grids, Store Shots for App Store and Google Play screenshots, Screen Frame for browser, phone and laptop mockups, Backdrop for generated backgrounds and looping video, Multi Crop, Grid and Slide, and Stat Shot. It also covers everyday file jobs such as Compress, Resize, Metadata Cleaner, Watermark, Icon Pack, Palette, Convert, Screen Redact, Cutout, QR Studio, Logo Package, Blur Faces, Stamp Maker, Link Lock, Batch Rename, Magic Eraser, PDF Toolkit, PDF Info, Vector Trace, Trim Video, Pixel Lab and Logo Grid. The site and terms both say files are processed in the browser and never uploaded.

## When to open it

- When you need App Store or Google Play screenshots with titles and device frames.
- When a launch needs a bento grid, a framed screen, a backdrop or every social size from one photo.
- When you want batch image jobs like compression, metadata stripping, palette extraction or background removal without uploading files.
- When you prefer to ask Claude, Codex or Cursor to run those jobs through the local MCP server.

## Most useful

- **Launch visuals**: Bento, Store Shots, Screen Frame, Backdrop, Multi Crop, Grid and Slide and Stat Shot are the core design tools. Pro tools include Bento, Store Shots, Screen Frame, Multi Crop and Grid and Slide, each free to try on samples.
- **Brand Libraries and Workflows**: Pro features that keep colors, fonts or settings for reuse. Palette pulls colors from a picture into the Brand Library.
- **Local processing**: every plan runs tools in the browser, and paying changes which tools open, not where files go.
- **Local MCP server**: `npx -y one-design-mcp setup` adds One Design to Claude Desktop, Claude Code, Codex and Cursor. Claude Code can also install the plugin from `axworks1/one-design-mcp`. Examples include making App Store screenshots from five screens or Instagram posts in fixed sizes from a folder.
- **llms.txt**: describes the tools, plans, MCP setup and example requests for agents.

## Using it with agents

The site publishes `llms.txt` and a local MCP server, `one-design-mcp` on npm, with source at github.com/axworks1/one-design-mcp. Setup needs Node.js 20 or newer. The setup command can preview with `--dry-run`, target one app with `--app code|desktop|codex|cursor` or remove itself with `--remove`. Files are read and saved on the user's computer. Ask the agent to open Stripe checkout when you need Pro, or make assets with the free tier and batch limits in mind.

## Watch out for

- Free is $0 with batches of 5 and a small watermark on some tools. Pro is $11.99 a month or £9.99 in the UK, with an annual price of $107.99 or £89.99. Lifetime starts at $45 or £39.99 for founding supporters and rises every 25 seats up to $199 or £169.99. Pro export packs are 10 for $6.99 or 25 for $11.99.
- Everything runs in the browser, so results depend on your browser and hardware. The terms say the site is not a backup; keep your own copies.
- It is not a website builder or a design system. It makes marketing, social and app-store images plus file utilities.
- You are responsible for having the rights to the files you put in. The terms say outputs are yours and the site claims no rights to them.
- The MCP server runs locally with Node 20 or newer. Its file access depends on the client's permissions.
- The tool list is long and changes; check llms.txt or the homepage for the current set.

## Reusable ideas

- Process files locally in the browser and let paid plans gate features, not storage.
- Wrap a suite of small tools in one local MCP server with a single setup command that configures several coding agents.
- Describe tools, plans and example prompts in llms.txt so an agent can route a request to the right tool.
- Offer small task-focused utilities beside the main design tools, so people can finish a launch without switching apps.
- State plainly that files never leave the device and that results are not backed up.

## Related

[Shotreel](shotreel.md), [Squoosh](squoosh.md), [AppShot Gallery](appshot-gallery.md), [DjectStudio](djectstudio.md)
