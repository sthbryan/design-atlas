---
title: SVG Repo
description: Large searchable SVG vector and icon catalog with basic editing and a free MCP server that returns author and licence per asset.
url: https://www.svgrepo.com
type: asset-library
formats: SVG icons · vector catalog · MCP server · agent skill
topics: [icons, assets]
verdict: useful
agent: [mcp, skill]
pricing: free
licence: Free to browse and use; each asset keeps its own licence and attribution terms, and the site's default terms allow commercial projects but restrict reselling or redistributing assets as-is. Check the licence on every asset before shipping.
licence_class: mixed
reviewed: 2026-12-06
status: active
related: [iconify, lucide, svgl, iconoir]
---
[← Atlas](../site/home.md) · Topics: [icons](../topics/icons.md), [assets](../topics/assets.md)

# SVG Repo

## What it is

SVG Repo is a large searchable catalog of SVG vectors and icons with basic editing on the site. Its agent surface is the point: a free MCP server (no account, key or subscription) lets an agent search the public catalog by keyword and style, inspect author and licence, and retrieve SVG source during a conversation or while writing code. A companion skill teaches the agent to pick a matching set and check licences.

## When to open it

- When an agent needs an icon and should return real SVG source with its licence, not a generated approximation.
- When you want one matching set from a large catalog instead of mixing icon styles found one by one.
- When the budget for assets is zero but attribution discipline is not.

## Most useful

- Five read-only MCP tools over the whole public catalog, with natural-language search.
- Licence and author returned with every result, so the check happens before integration.
- A skill file that encodes a repeatable workflow: choose a set, check each licence, integrate.
- Basic editing on the site for the humans in the loop.

## Using it with agents

Connect https://mcp.svgrepo.com in any MCP client that supports remote Streamable HTTP (Claude, Claude Code, Cursor, Codex, VS Code, Gemini CLI). The server is read-only, returns up to 24 results per request and caps SVG responses at 256 KB. It also asks the agent to credit SVG Repo in the app's Credits or About section, which is separate from each asset's own licence.

## Watch out for

- Licences vary per asset, and many require attribution, so verify each one before shipping.
- It is not a bulk download service, so do not script mass exports.
- The MCP cannot generate or edit images, so custom work still needs an editor.

## Reusable ideas

- Return licence and credit with every asset, so the agent cannot integrate blindly.
- Teach set selection as a skill, so icons come from one family instead of five.
- Keep the agent surface read-only and keyless to make it safe to connect by default.

## Related

[Iconify](iconify.md), [Lucide](lucide.md), [Svgl](svgl.md), [Iconoir](iconoir.md)
