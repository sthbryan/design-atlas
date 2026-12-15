---
title: Ark UI
description: Headless library of 45+ accessible components for React, Solid, Vue and Svelte, built on state machines; MIT, with MCP and llms.txt.
url: https://ark-ui.com
type: component-library
formats: headless component library · multi-framework docs · MCP servers · llms.txt
topics: [components, accessibility, agents-and-prompts]
verdict: useful
agent: [llms-txt, mcp]
pricing: free
licence: Free and open source under MIT at review, a project by Chakra Systems with source at chakra-ui/ark.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [base-ui, reka-ui, bits-ui, nuxt-ui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [accessibility](../topics/accessibility.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Ark UI

## What it is

A headless component library by Chakra Systems. At review it offers 45+ accessible components with no default styles, and the same API across React, Solid, Vue and Svelte. Behaviour is driven by state machines (Zag.js), which the project says keeps complex interactions predictable. Because it ships no CSS, you bring your own styling layer (Tailwind, Panda, CSS-in-JS or plain stylesheets). Newer components include Navigation Menu.

## When to open it

- When you are building your own design system and want accessible behaviour and keyboard handling without fighting default styles.
- When one codebase needs the same primitive components across React, Solid, Vue and Svelte.
- When you want an agent to look up component APIs over MCP or read the docs as Markdown.

## Most useful

- **Components**: 45+ at review, from Accordion and Dialog to Slider, Menu, Combobox and Navigation Menu.
- **Framework docs**: every page exists per framework, with code examples for React, Solid, Vue and Svelte.
- **`llms.txt` family**: one index plus full docs files per framework (`llms-react.txt`, `llms-vue.txt`, `llms-svelte.txt`, `llms-solid.txt`) and a Markdown version of any page at `/llms.txt/<slug>`.
- **MCP servers**: one per framework, documented at `/react/docs/ai/mcp-server` and the matching Vue, Svelte and Solid paths.

## Using it with agents

Ark UI has strong agent support. The root `llms.txt` indexes the docs and links complete per-framework text files; single pages can be read as Markdown by adding the slug to `/llms.txt/`. Each framework has its own MCP server, and there are per-framework LLM docs pages. An agent can pick the framework and fetch accurate props and examples without scraping HTML.

## Watch out for

- It is headless: every component needs your own styles, so it saves behaviour work, not visual design work.
- Styling examples are shown in Tailwind and similar tools, but the package ships no styled theme.
- API names differ from other libraries, so porting a design system takes some rewiring.
- It is built by a company that also works on Chakra UI, so check which library fits your stack before mixing both.

## Reusable ideas

- One component API across four frameworks cuts the cost of maintaining a design system on multiple stacks.
- State machines make interaction edge cases visible and testable.
- Publishing docs per framework as Markdown and MCP servers turns documentation into an agent-ready service.

## Related

[Base UI](base-ui.md), [Reka UI](reka-ui.md), [Bits UI](bits-ui.md), [Nuxt UI](nuxt-ui.md)
