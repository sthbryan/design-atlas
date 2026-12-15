---
title: Eased UI
description: "Motion-first React components for shadcn: 75 free MIT components, 60 Pro pieces, tuned springs, MCP server, agent skill and llms.txt."
url: https://eased.dev
type: component-registry
formats: shadcn component registry · motion inspector · MCP server · agent skill · llms.txt
topics: [components, motion, agents-and-prompts]
verdict: useful
agent: [llms-txt, mcp, skill, registry]
pricing: freemium
licence: "75 free components under MIT at review. Eased UI Pro is a one-time purchase with a commercial licence for unlimited personal and client projects, no redistribution as a component library, UI kit or template pack. At review Solo was $79 (founding price, regular $199) and Team covers up to 10 developers at $449 regular price."
licence_class: mixed
reviewed: 2026-12-15
status: active
related: [motion-primitives, beui, reactbits, shadcn-ui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [motion](../topics/motion.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Eased UI

## What it is

A library of animated React components, blocks and full-page templates for shadcn projects. At review it lists 135 components: 75 free under MIT and 60 in Pro. Each component is designed with tuned springs and curves (exits faster than entrances, animations interruptible), concentric corner radii (inner radius equals outer radius minus padding) and light and dark themes. The site runs every example live, and many have a motion inspector for scrubbing spring, damping, duration and opacity. It is built for React 19, Tailwind CSS v4 and Motion, with design tokens in OKLCH, and components respect reduced-motion settings. Pro adds industry blocks for AI, devtools, finance, SaaS and others, plus Mac menu bar and HUD pieces for Tauri and Electron.

## When to open it

- When you want polished animated React components (undo pills, thinking bars, number roll, text swap, tables, charts, command palettes) installed through the shadcn CLI as source you own.
- When you are building an AI or dashboard interface and need finished interaction patterns, not just primitives.
- When you want an agent to search and install a component from an MCP server with the same design rules.

## Most useful

- **Components**: 135 at review with live previews; free examples include Undo Pill, Composer, Thinking Bar, Number Roll, Text Swap, Tabs, Segmented, Concentric Frame and more.
- **Install**: `npx shadcn add https://eased.dev/r/<name>.json` copies one component into your repo; Pro uses a token for the same flow.
- **Pro**: 60 more components, industry blocks, 25 full-page templates and future releases, with lifetime updates and a one-time payment.
- **Agent channels**: MCP server at `https://eased.dev/api/mcp` (search, read, install), an installable design skill as `SKILL.md`, Markdown page per component, `llms.txt` and `llms-full.txt`.
- **Motion inspector**: live controls for spring, damping, duration and opacity on component demos.

## Using it with agents

Eased is built for agent workflows. The MCP server lets Claude Code, Codex, Cursor or VS Code search components, read docs and source, and install them; the add command is `claude mcp add --transport http eased https://eased.dev/api/mcp`. A free `SKILL.md` carries the rules behind the components (motion, spacing, concentric corners) so an agent builds to the same standard. Every component has a Markdown page, and `llms.txt` indexes them all. Pro components need a personal Pro token.

## Watch out for

- Only 75 components are free; the 60 showpieces, industry blocks and most full-page templates need Pro.
- Pro is one-time but priced for one developer (Solo) or up to 10 (Team); it is not redistributable as a kit.
- Pro prices at review were early-bird/founding offers ($79 Solo founding, first 10 buyers; $149 early-bird; regular $199 Solo, $449 Team), so check the plan card.
- Components assume React 19, Tailwind CSS v4 and Motion; older stacks may need upgrades.

## Reusable ideas

- Giving every component a live motion inspector turns a gallery into a tuning tool.
- Shipping design rules as an agent skill keeps generated UI consistent with the library.
- A free MIT core plus a one-time Pro licence for showpieces funds the library without subscriptions.

## Related

[Motion Primitives](motion-primitives.md), [beUI](beui.md), [React Bits](reactbits.md), [shadcn/ui](shadcn-ui.md)
