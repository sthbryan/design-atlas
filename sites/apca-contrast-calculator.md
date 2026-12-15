---
title: APCA Contrast Calculator
description: "APCA contrast calculator for light-on-dark and dark-on-light text, with Lc values, font weight and size tables and WCAG 2 bridge levels."
url: https://apcacontrast.com
type: tool
formats: contrast calculator · Lc values · Bronze levels · Silver font lookup table · WCAG 2 bridge mapping
topics: [accessibility, color]
verdict: useful
agent: []
pricing: free
licence: "Free to use at review. The site says the APCA algorithm is available for free use with web content and points to the APCA-W3 GitHub repository for licence details; the page is by Myndex Technologies, which keeps its trademarks and site rights."
licence_class: proprietary-free
reviewed: 2026-12-15
status: active
related: [webaim-contrast-checker, a11y-project, colorbox]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [color](../topics/color.md)

# APCA Contrast Calculator

## What it is

A calculator for the Accessible Perceptual Contrast Algorithm (APCA), an alternative to the WCAG 2 contrast ratio. It reports an Lc value: from Lc 0 to Lc 106 for dark text on a light background and Lc 0 to Lc -108 for light text on dark, where the sign only shows polarity. APCA is part of the SARCAM colour appearance model (formerly SAPC) and treats contrast as perceptual, weighted by text size and font weight, so the same Lc value means similar perceived readability. The page by Myndex Technologies describes the method, gives Bronze-level targets, a Silver lookup table for font size and weight, and a mapping to WCAG 2 ratios.

## When to open it

- When you want to check whether text and background really read well beyond the WCAG 2 ratio, especially for dark mode or light text on colour.
- When you need contrast targets that depend on font size and weight, for example thin display type or small labels.
- When you want the Bridge PCA option to stay backwards compatible with WCAG 2 while using APCA calculations.

## Most useful

- **Lc targets at review**: Lc 90 preferred for fluent body text, Lc 75 minimum for columns of body text, Lc 60 minimum for content text, Lc 45 minimum for large or heavy headlines, Lc 30 absolute minimum for any text, Lc 15 for discernible non-text.
- **Silver lookup table**: cross-references Lc values with font size and weight (beta 0.1.7, revised 27 May 2022), and shows where larger type is required.
- **WCAG 2 mapping**: Lc 90 relates to 7:1, Lc 75 to 4.5:1 and Lc 60 to 3:1, with notes for light text on dark backgrounds.
- **Bridge PCA**: a separate tool at Myndex that reports Lc and WCAG-like ratios using APCA.
- **Resources**: articles and GitHub repos such as SAPC-APCA, apca-w3 and bridge-pca.

## Using it with agents

No `llms.txt`, MCP server or API was found. The page is a reference tool for people. An agent can explain APCA levels from the table text, but should compute values with a library from the APCA-W3 repository rather than estimating them.

## Watch out for

- APCA is not required by WCAG 2; current legal and procurement checks still use WCAG 2 contrast ratios, so use both when compliance matters.
- The conformance levels are labelled preliminary and Bronze/Silver, and the lookup table is a beta, so values may change.
- The site is dense and written for contrast specialists at times, with a quick start section worth reading first.
- The algorithm is free for web content per the site; check the GitHub licence before other uses.

## Reusable ideas

- Making contrast depend on font size and weight reflects how reading actually works, not only colour pairs.
- Publishing preliminary conformance levels (Bronze, Silver) plus a lookup table gives teams simple and detailed paths.
- Offering a backwards-compatible bridge tool eases migration from an older standard.

## Related

[WebAIM Contrast Checker](webaim-contrast-checker.md), [The A11Y Project](a11y-project.md), [ColorBox](colorbox.md)
