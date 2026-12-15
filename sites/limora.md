---
title: Limora
description: AI asset studio that turns a brand kit into on-brand illustrations, mockups, icon sets and video, with MCP access for coding agents.
url: https://limora.ai
type: tool
formats: AI visual studio · brand kit · image, vector, video and 3D generation · canvas · MCP server and API
topics: [assets, agents-and-prompts]
verdict: useful
agent: [mcp, api]
pricing: freemium
licence: Proprietary service run by Logiaweb Pte. Ltd. A free plan needs no card, and paid Starter and Pro tiers use credits. The terms dated 29 October 2026 assign generated outputs to the user, allow commercial use unless a plan says otherwise, and say user content is not used to train AI models.
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [ideogram, sceneries, backgrounds-supply]
---
[← Atlas](../site/home.md) · Topics: [assets](../topics/assets.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Limora

## What it is

Limora is an AI studio for producing brand visuals rather than generic images. You build a brand kit (logo, colours, fonts, visual direction and references), describe the asset you need, and get images, SVG vectors, icon sets, illustrations, mockups, animations or video. The app groups the work into a generation studio with Image, Vector, Video and 3D output plus a Vinci agent, a Canvas board, asset storage, and community libraries of templates, skills and styles. A brand kit can also be built by scanning a website. The app lives at `limora.ai`; the marketing site, pricing and MCP overview are at `about.limora.ai`.

## When to open it

- When a set of illustrations, mockups, icons or photos has to follow one brand kit instead of looking like stock or random AI output.
- When you want a browser studio for everyday assets and an MCP server for the same work inside a coding agent.
- When a project needs several asset types from one visual direction, such as a hero background, an OG image, a decorative shape and a matching icon set.

## Most useful

- **Brand kit first**: upload a logo, colours and fonts, or scan your site to extract them. The kit is then applied to every generation, and the Styles and Skills libraries give ready-made directions to try.
- **Templates by job**: the Pre-made library at review had 17 templates covering background images, blog and OG images, product photos, illustrations, decorative shapes, textures and patterns, section dividers and icon sets. Each shows its credit cost before you start.
- **Agent tools over MCP**: the connector at `https://limora.ai/mcp` exposes `analyze_project`, `suggest_styles`, `generate_image`, `iterate_image`, `open_canvas` and `edit_image`. The first two read a build or a repo, list the asset slots it needs and suggest looks on your brand.
- **Edit and export**: the same edit tools include background removal, vectorising a raster image to SVG and upscaling. Assets live in Smart Storage, and community Styles, Skills and a gallery can be reused as starting points.

## Using it with agents

Connect Claude Code with `claude mcp add --transport http limora https://limora.ai/mcp`, or add the server in Cursor or Codex. The first request opens a browser window to sign up with email or Google, with no card, and returns a token to the agent. From there the agent can inspect the project, suggest styles from the library, generate assets through 14 typed workflows, iterate on one asset without regenerating the set, and open the canvas for hand edits that land back in the build. MCP is included on the Starter and Pro plans. The terms also mention OAuth and API tokens, a Limora API and a Custom plan for API volume; no `llms.txt` was found at review.

## Watch out for

- The service is hosted and proprietary. Outputs are assigned to you and can be used commercially unless a plan says otherwise, but they may not be protectable or unique, and you are responsible for checking trademarks and third-party rights before publishing.
- Credits are consumed per action and prices are shown in the app first. Subscription credits expire at the end of each billing period, while purchased top-ups do not expire. Failed generations on Limora's side return credits automatically.
- At review the monthly prices were Starter $29 for 300 credits and Pro $59 for 900 credits, with a Custom plan quoted for API and volume; an annual toggle is also on the pricing page. Check current prices and limits.
- Automated filters reject prompts before charging, and connected apps may apply stricter rules, for example no images of real people. Only scan websites you own or have permission to use.
- Brand kits drawn from third-party assets need the right permissions for logos, fonts, people and reference images.

## Reusable ideas

- Turn a site or a brand kit into the starting context for every asset, so each generation inherits the palette and type instead of starting from a blank prompt.
- Name templates by the asset slot they fill (hero background, OG image, section divider, icon set) and show a credit price on each card.
- Give an agent tools that read the build, return the asset slots it needs, and write results back to the repo, with a canvas step for hand edits.
- Separate expiring subscription credits from non-expiring top-up credits, and refund credits automatically when a generation fails on the provider side.
- Let the community publish reusable styles and skills beside a gallery of finished work.

## Related

[Ideogram](ideogram.md), [Sceneries](sceneries.md), [Backgrounds Supply](backgrounds-supply.md)
