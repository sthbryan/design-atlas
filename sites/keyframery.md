---
title: Keyframery
description: "MIT-licensed library of 99 UI SDK components for React, Vue and Svelte, animated in plain CSS with five switchable motion styles and agent skill."
url: https://keyframery.com
type: component-library
formats: component library · UI SDK components · plain CSS motion · optional Motion build · agent skill · llms.txt
topics: [components, motion, agents-and-prompts]
verdict: useful
agent: [llms-txt, skill]
pricing: free
licence: Free and open source under MIT at review, with source on GitHub at keyframery/keyframery.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [ark-ui, reka-ui, bits-ui, motion-primitives]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [motion](../topics/motion.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Keyframery

## What it is

A component library built on the UI SDK component model, with 99 components for React, Vue and Svelte at review. The default build animates in plain CSS, with no animation library; an optional build uses Motion. One setting switches how every component moves: Subtle (default), Calm, Springy, Snappy or Playful, set as `data-motion` on the HTML element. The component list leans towards app UI, AI interfaces and data display: Button, Button Group, Calendar, Event Calendar, Data table, Chart in plain SVG and CSS, Command, Dialog, Drawer, Kanban, Rich Text Editor, Sidebar, Skeleton, Stat, Stepper, Table, Tabs, Toast, Tool Call, Trace, Tree and more. Each component page includes an "Agent view" showing the state and actions exposed through UI SDK.

## When to open it

- When you want a broad app UI kit for React, Vue or Svelte with tasteful motion by default and no motion dependency.
- When you want to change the animation feel of the whole interface (from Subtle to Playful) with one attribute.
- When you are building AI chat or agent interfaces and need pieces like Prompt Composer, Tool Call, Trace, Diff Viewer, Markdown streaming and Waterfall.

## Most useful

- **Components**: 99 at review, from form fields and dialogs to event calendars, Gantt-like boards, charts and data tables without extra libraries.
- **Five motion styles**: Subtle, Calm, Springy, Snappy and Playful via `<html data-motion="...">`.
- **UI SDK model**: Agent view pages expose each component's state and actions to agents.
- **Agent skill**: install with `/plugin marketplace add keyframery/keyframery` in Claude Code, or use `SKILL.md` at `/.well-known/agent-skills/keyframery/SKILL.md`; `llms.txt` documents the library.
- **Accessibility touches**: skeletons hidden from screen readers, table sort reported to assistive tech, keyboard support in charts and menus.

## Using it with agents

The site publishes `llms.txt` written as an agent guide and an installable skill file. In Claude Code you can add the plugin marketplace and install the Keyframery plugin, then ask the agent to animate UI SDK components. Component pages include an Agent view of state and actions. No MCP server was found at review.

## Watch out for

- It depends on UI SDK for its component base, so it fits projects already using or willing to adopt that library.
- The default plain-CSS build limits motion to CSS capabilities; use the Motion build if you need spring physics.
- The library is young and ships quickly; check the changelog and test before upgrading.
- No visual theme or design tokens are bundled; you style the components yourself.

## Reusable ideas

- One data attribute that switches the whole library between five motion personalities lets a product tune its feel without rewrites.
- An Agent view per component that lists exposed state and actions is useful documentation for both people and agents.
- Plain-CSS animation by default keeps the library light; Motion is an opt-in build.

## Related

[Ark UI](ark-ui.md), [Reka UI](reka-ui.md), [Bits UI](bits-ui.md), [Motion Primitives](motion-primitives.md)
