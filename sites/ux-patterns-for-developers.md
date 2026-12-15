---
title: UX Patterns for Developers
description: 92+ UI patterns, 10 decision guides and a glossary for front-end devs, with an MCP server, WCAG checks and a free MIT licence.
url: https://uxpatterns.dev
type: pattern-library
formats: pattern library · decision guides · glossary · MCP server · llms.txt
topics: [ux-patterns, accessibility, agents-and-prompts]
verdict: useful
agent: [mcp, llms-txt]
pricing: free
licence: Free and open source under MIT at review. Patterns, guides and glossary are documentation; the MCP server and site code live in the public thedaviddias/ux-patterns-for-developers repository.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [ui-patterns, ux-patterns-guide, patttterns]
---
[← Atlas](../site/home.md) · Topics: [ux-patterns](../topics/ux-patterns.md), [accessibility](../topics/accessibility.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# UX Patterns for Developers

## What it is

A documentation site by David Dias that explains interface patterns for people who build components, regardless of framework. At review it lists 92+ patterns across 11 categories, 10 decision guides and a 16-term glossary. Each pattern is written as a specimen: anatomy, best practices, accessibility notes, edge cases and implementation considerations. Guides compare close options, such as modal vs popover vs tooltip, or pagination vs infinite scroll vs load more.

## When to open it

- When you are about to build a common component and want the behaviour, states and accessibility requirements before you pick code.
- When two patterns seem to fit and you need a review of the trade-offs for your case.
- When you want an agent to check a component against UX and WCAG guidance.

## Most useful

- **Patterns** in 11 categories, each with 17 sections at review, covering content management, layout and navigation, forms and data display.
- **Decision guides**: 10 comparisons written to help teams pick an interaction pattern.
- **Glossary**: short definitions for UX, accessibility and web platform terms.
- **MCP server** with 11 tools at review, including pattern search, WCAG checking and code review hints.

## Using it with agents

The site offers an MCP server for Claude, Cursor, Codex, VS Code and other MCP clients. It lists 11 tools for finding patterns, checking WCAG compliance and reviewing code against UX guidance. It also links an `llms.txt`. The server setup page is at `/mcp`.

## Watch out for

- It is documentation, not code you can paste: pattern pages describe behaviour and leave the implementation to you.
- The home page counters render as zero in plain HTML, so read the stated counts in prose instead.
- The site answers automated `curl` requests with 403, but loads normally in a browser and via the page reader.
- The blog has 2 posts at review, so updates are slow.

## Reusable ideas

- Framing each pattern as a specimen with fixed sections (anatomy, states, accessibility, testing) makes the library easy to scan and compare.
- Decision-first comparison guides answer the question a builder actually has before they read any single pattern.
- Shipping the same library as an MCP server and `llms.txt` lets agents use the guidance while they write components.

## Related

[UI-Patterns.com](ui-patterns.md), [UX Patterns Guide](ux-patterns-guide.md), [PATTTTERNS](patttterns.md)
