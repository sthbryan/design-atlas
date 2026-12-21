---
title: Axis-Praxis
description: Browser playground for variable fonts, with sliders for axes, fit-to-width and layout demos for testing real fonts.
url: https://www.axis-praxis.org/playground
type: tool
formats: variable font playground · font demos · blog and resources
topics: [typography-and-styles, motion]
verdict: useful
agent: []
pricing: free
licence: Free to use; donations are invited. Fonts shown keep their own licences, and the site asks for credit and a link when sharing screengrabs or videograbs.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [fontshare, typewolf, fontsource, fluid-type-scale]
---
[← Atlas](../site/home.md) · Topics: [typography-and-styles](../topics/typography-and-styles.md), [motion](../topics/motion.md)

# Axis-Praxis

## What it is

Axis-Praxis is a browser playground for variable fonts by Laurence Penney. You load a variable font and move its axes to see how weight, width or custom axes change the text. It also hosts demos such as Fit-to-Width, a rotating cube, a horse animation and Noordzij's e, plus a blog and a resources page.

## When to open it

When you are choosing or testing a variable font and want to understand its axes and extremes before shipping it. It helps type designers, web designers and developers see how a font behaves in continuous variation, and it can show whether a font's axes are useful or just a slider that does nothing.

## Most useful

- **Axis sliders**: vary all registered and custom axes and watch the text change live.
- **Text controls**: change size, line height, text content and alignment to test real copy.
- **Fit-to-Width demos**: Skia, Fit, Gimlet and Avenir demos show text fitting a box through variation.
- **Playful demos**: horse, rotating cube and Noordzij's e illustrate what variable axes can do.
- **Resources and blog**: links to variable font tools, articles and releases.

## Using it with agents

There is no MCP, `llms.txt` or API at review. Use the playground by hand to find axis ranges and then pass the chosen `font-variation-settings` values or CSS to an agent. Check that the font licence allows the axes you use on the web.

## Watch out for

- The site requires a browser with variable font support; older browsers show an incompatibility message instead of the playground.
- Fonts in the playground follow their own licences; do not assume they are free to embed.
- It is a testing tool, not a font library or a production CSS generator.
- The interface is spare, and saved states are not a core workflow.

## Reusable ideas

- Let users test a font with their own text and size, not a fixed specimen.
- Show unusual demos beside standard ones so people understand the range of an axis.
- Keep tool pages open and shareable by URL for each demo.
- State how screenshots of the tool may be shared and credit the source.

## Related

[Fontshare](fontshare.md), [Typewolf](typewolf.md), [Fontsource](fontsource.md), [Fluid Type Scale Calculator](fluid-type-scale.md)
