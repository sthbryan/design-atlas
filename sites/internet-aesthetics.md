---
title: Internet Aesthetics
description: Reference for 168 named visual styles with origins, palettes, type, visual markers, real examples, DESIGN.md files and MCP access.
url: https://internetaesthetics.com
type: directory
role: reference
formats: style dictionary · palettes and type cues · DESIGN.md files · public domain images · prompts · JSON API · MCP
topics: [galleries, typography-and-styles, color, agents-and-prompts]
verdict: very-useful
agent: [mcp, llms-txt, api, skill]
pricing: free
licence: Writing is CC BY 4.0 with attribution and code is MIT at review; featured images and fonts keep their creators' rights and licences.
licence_class: cc-attribution
licences:
  code: open-source-permissive
  assets: cc-attribution
reviewed: 2026-12-21
status: active
related: [indexstyle, aesthetics-wiki, vocab-design, gradientdeck]
---
[← Atlas](../site/home.md) · Topics: [galleries](../topics/galleries.md), [typography-and-styles](../topics/typography-and-styles.md), [color](../topics/color.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Internet Aesthetics

## What it is

Internet Aesthetics is a reference library of named visual styles from web and print. At review it listed 168 styles, from Frutiger Aero and Y2K Futurism to Bauhaus and Webcore. Each entry explains what the style is, where it came from, its palette, type and visual markers, what to avoid, real websites and work in the style, public domain images and prompts. Each style also has a Markdown page, JSON at the API and a `DESIGN.md` file.

## When to open it

When you can recognise a look but cannot name it, or when you have a style name and need concrete rules to build with it. It is useful at the start of a visual direction: read the markers and anti-patterns, compare two similar styles such as Frutiger Aero and Frutiger Metro, then pull the `DESIGN.md` or palette into an agent brief.

## Most useful

- **Named styles**: early internet and Y2K, webcore, Frutiger Aero, Frutiger Metro, Cybercore, McBling, Frutiger-style 2000s looks, plus print and art movements.
- **Style breakdown**: origin, palette, typography, markers, things to avoid and real examples on every entry.
- **Machine-readable outputs**: Markdown pages, a JSON API per style and a `DESIGN.md` of tokens and rules.
- **Agent channels**: MCP, an Agent Skill, Claude Code plugin and Gemini CLI extension at review.
- **Public domain images and prompts**: visual source material and prompt guidance for each style.
- **Freshness**: the site says its style reviews were last checked on 2026-12-11 at review.

## Using it with agents

Connect the MCP server or use the JSON and Markdown endpoints so an assistant can look up a style by name and get its palette, type and constraints. Ask for the style's `DESIGN.md` rules before generating a screen. Treat the style as an art direction, not a set of assets; the images and fonts keep their own licences.

## Watch out for

- Many names are internet or community vocabulary with overlapping borders; read the markers, not only the label.
- Writing is CC BY 4.0, images and fonts keep their own licences; do not copy them just because the page is public.
- The palette and type cues are starting points, not accessible tokens; check contrast and test real screens.
- A style reference can encourage clichés; combine it with your own layout and content decisions.

## Reusable ideas

- Describe a style with origin, palette, type, markers and things to avoid instead of a mood board alone.
- Pair every style with a `DESIGN.md` of tokens and rules for agents.
- Show two similar styles side by side so people can tell them apart.
- Expose a small JSON API and Markdown pages for every entry.

## Related

[IndexStyle](indexstyle.md), [Aesthetics Wiki](aesthetics-wiki.md), [vocab.design](vocab-design.md), [GradientDeck UI](gradientdeck.md)
