---
title: Snapicon
description: "1,671 animated SVG icons for React and Next.js: 250 free, one-time Pro licences, shadcn registry, Figma, MCP server and llms.txt."
url: https://snapicon.dev
type: icon-library
formats: animated SVG icon library · Figma components · shadcn registry · MCP server · CLI install · llms.txt
topics: [icons, components, agents-and-prompts]
verdict: useful
agent: [llms-txt, mcp, skill, registry]
pricing: freemium
licence: "250 Community icons are free forever for personal and commercial use at review, with a free 250-icon Figma Community file under CC BY 4.0. Paid one-time licences: Personal $29 Early Bird (regular $49), Team $89 (regular $129, up to 5 seats), Agency $199 (regular $299, unlimited seats, white-label); lifetime updates included. Paid icons follow the site's licence agreement."
licence_class: mixed
reviewed: 2026-12-15
status: active
related: [animated-icons, lucide-animated, heroicons-animated, icons8-mcp]
---
[← Atlas](../site/home.md) · Topics: [icons](../topics/icons.md), [components](../topics/components.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Snapicon

## What it is

An animated SVG icon library by Vikas Yadav, aimed at React, Next.js and shadcn projects. At review it lists 1,671 handcrafted icons in 30 categories, including brands (147), animated emojis (431), AI (44), commerce (38), iOS (40) and fintech (28). Each icon is an animated vector component with built-in micro-interactions and spring physics. You can play with size, stroke, colour and four style modes in the browser, download SVG, PNG or animated GIF, or install icons as single-file React 19 components through the shadcn CLI. A Figma file and an MCP server are included with paid licences. Icons use Motion as the only shared runtime dependency.

## When to open it

- When you want animated UI icons for a React or Next.js app without building the motion yourself.
- When you need brand, emoji or everyday interface icons as small copy-in components rather than a closed package.
- When you want an agent to search and install animated icons over MCP or from a shadcn registry.

## Most useful

- **Icon studio**: browse 1,671 icons in 30 categories, customize size, stroke, style and colour, then download SVG, PNG or GIF or copy a CLI command.
- **Install model**: `npx shadcn@latest add https://snapicon.dev/r/bell-icon.json` adds one icon as a `.tsx` file you own, built for React 18 and 19, Next.js, Vite, Remix and Astro.
- **Animated prop model**: trigger modes such as hover, click and loop, springs and keyframes tuned per icon, plus outline, solid, light and original-colour fills.
- **Figma**: the free tier includes 250 static icons on Figma Community under CC BY 4.0; paid licences include a full 1,671-icon file.
- **Agent channels**: `llms.txt`, `llms-full.txt`, `SKILL.md`, `/api/mcp`, an icon registry JSON index (`/r/index.json`), `pricing.md` and an AI catalog manifest.

## Using it with agents

Snapicon publishes an unusually complete set of agent files: an `llms.txt` with key facts and prices, a full LLM digest, an installable `SKILL.md`, a shadcn registry index of all icons, a pricing Markdown file and an MCP endpoint at `/api/mcp`. The MCP server comes with a Pro licence (1 seat on Personal, 5 on Team, unlimited on Agency) and works with Claude Code and Cursor at review. The free 250 icons need no token.

## Watch out for

- Only 250 icons are free; brands, iOS, emojis and AI packs need a one-time paid licence.
- The site mixes "1,500+" and "1,671" icon counts; the registry and `llms.txt` use 1,671 at review, so check the count on `/icons`.
- Early Bird prices ($29, $89, $199) are limited offers (Personal is limited to the first 200 developers at review); regular prices are $49, $129 and $299.
- Automated requests without a browser got 402 at review; the site loads normally in the page reader, so check it yourself if you script the registry.
- Brand names and logos belong to their owners; the licence covers the icon artwork, not the trademarks.

## Reusable ideas

- Letting visitors tune size, stroke, style and motion in the browser turns an icon browser into a design tool.
- Copy-in single-file components installed through the shadcn CLI give full ownership without a runtime lock-in.
- A pricing Markdown file, skill file and MCP endpoint turn a paid icon shop into something agents can use correctly.

## Related

[Animated Icons](animated-icons.md), [Lucide Animated](lucide-animated.md), [Heroicons Animated](heroicons-animated.md), [Icons8 MCP](icons8-mcp.md)
