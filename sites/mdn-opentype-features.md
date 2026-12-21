---
title: MDN OpenType Font Features
description: MDN reference on using OpenType features in CSS, with live examples for kerning, ligatures, small caps, numerals and alternates.
url: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/OpenType_fonts
type: documentation
formats: web reference · CSS examples · interactive playground demos
topics: [typography-and-styles, documentation]
verdict: useful
agent: []
pricing: free
licence: Free to read. MDN content is published under CC BY-SA 2.5; the fonts used in the demos keep their own free licences.
licence_class: cc-attribution
reviewed: 2026-12-21
status: active
related: [fluid-type-scale, typewolf, fontshare, fontsource]
---
[← Atlas](../site/home.md) · Topics: [typography-and-styles](../topics/typography-and-styles.md), [documentation](../topics/documentation.md)

# MDN OpenType Font Features

## What it is

MDN's OpenType font features page explains how to control the advanced features built into fonts through CSS. It covers high-level properties such as `font-kerning`, `font-variant-ligatures`, `font-variant-caps` and `font-variant-numeric`, plus the lower-level `font-feature-settings` syntax, with examples and editable code blocks.

## When to open it

When you are styling real typography and need small caps, tabular or old-style numerals, ligatures, stylistic sets, subscripts or language-specific glyph forms. It is also useful when an agent suggests `font-feature-settings` and you want to confirm the correct feature tags and whether a safer high-level property exists.

## Most useful

- **Kerning and ligatures**: how `font-kerning` and `font-variant-ligatures` work, including contextual and discretionary ligatures.
- **Small caps and capitals**: `font-variant-caps` and the difference between small caps and all small caps, with the two-feature `font-feature-settings` equivalent.
- **Numerals**: lining and old-style figures, proportional and tabular numerals, fractions, ordinals and slashed zero.
- **Alternates and position**: `font-variant-alternates`, `@font-feature-values`, superscript and subscript forms.
- **East Asian glyphs**: `font-variant-east-asian` forms such as `jis78`.
- **Playable examples**: code blocks can be edited in the MDN Playground.

## Using it with agents

MDN is widely indexed and the page can be read as text by agents; an `llms.txt` for MDN was not checked at review. Give the agent the exact feature tags (`smcp`, `tnum`, `onum`, `liga`) and the chosen property, and ask it to include a fallback for fonts that lack the feature. Test how the font renders, because browser and font support differ.

## Watch out for

- High-level properties such as `font-variant-numeric` are safer than `font-feature-settings` because they interact correctly with other font settings; use the latter only when needed.
- The feature must exist in the font; CSS cannot invent small caps or tabular figures.
- Browser implementation can vary slightly; check the result on the target browsers.
- MDN content is CC BY-SA 2.5, so reuse needs attribution and share-alike.

## Reusable ideas

- Prefer high-level `font-variant-*` properties over `font-feature-settings` unless a feature has no high-level equivalent.
- Use tabular numerals in tables, timers and counters so values line up.
- Enable small caps through the font's own feature instead of faking them with uppercase text.
- Keep examples editable so readers can test with their own font.

## Related

[Fluid Type Scale Calculator](fluid-type-scale.md), [Typewolf](typewolf.md), [Fontshare](fontshare.md), [Fontsource](fontsource.md)
