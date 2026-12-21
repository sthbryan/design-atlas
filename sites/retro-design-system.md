---
title: Retro Design System
description: Fifty-three retro HTML and CSS themes for agents, from Windows 95 and CRT to vaporwave, GeoCities, Risograph and Bauhaus.
url: https://github.com/NovusGFX/retro-design-system
type: component-library
formats: 53 HTML and CSS themes · tokens · components · agent skill
topics: [components, inspiration, agents-and-prompts]
verdict: useful
agent: [skill]
pricing: free
licence: MIT at review. Third-party fonts, images or trademarks used in individual themes may carry their own credits and terms.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [98-css, react95, chrono-skin, internet-aesthetics]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [inspiration](../topics/inspiration.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Retro Design System

## What it is

Retro Design System is a repository of 53 standalone HTML and CSS UI themes based on computing and design eras. At review the themes included Windows 95, CRT terminals, DOS CGA, IBM mainframes, vaporwave, 8-bit arcade, Mac OS X Aqua, GeoCities, Commodore 64, Tron, VHS, Risograph and Bauhaus. Each theme ships tokens, styles and components, and the repository includes a Claude Code skill and docs explorer.

## When to open it

When you want a retro interface that goes beyond a palette: complete windows, buttons, fields, borders and type for a chosen era. It is useful for prototypes, game UIs, event sites, playful landing pages and style studies. The agent skill lets a coding agent pick a theme and follow its tokens instead of improvising.

## Most useful

- **53 themes**: computing eras from desktop grey to vaporwave and print-inspired styles.
- **Tokens and components**: each theme has its own tokens, CSS and components.
- **Docs explorer**: interactive preview of the themes at review.
- **Agent skill**: `.claude/skills/retro-design/` documented in the repository.
- **Standalone output**: themes drop into a project without a build step.
- **Open licence**: MIT at review.

## Using it with agents

Install or point the agent at the skill, choose one theme, and require it to use the theme tokens and component classes. Check which fonts and assets each theme expects, and keep the retro look readable and accessible. Avoid mixing several retro systems in one product.

## Watch out for

- Retro themes often use small pixel type and low contrast; adapt them for accessibility.
- Trademarked window styles and logos are not cleared by the code licence.
- Many themes are decorative; use them for bounded pages or components.
- Check third-party font licences before shipping a theme.

## Reusable ideas

- Package each visual era as tokens plus components and a preview.
- Include an agent skill that selects a theme and follows its rules.
- Keep themes standalone so they work without a framework.
- Document which fonts and assets each theme needs.

## Related

[98.css](98-css.md), [React95](react95.md), [Chrono Skin](chrono-skin.md), [Internet Aesthetics](internet-aesthetics.md)
