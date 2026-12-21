---
title: CTA
description: "calls-to-action: buttons, forms, modals and conversion copy."
order: 5
---
[← Atlas](../README.md)

# CTA

Calls-to-action — buttons, forms, modals and the copy around them that's meant to convert.

## Start here

- [CTA Gallery](../sites/cta-gallery.md) — a dedicated CTA gallery, classified by business function (purchase, download, newsletter).
- [VibePrompts](../sites/vibeprompts.md) — ready-made prompts for CTA-adjacent sections (pricing, hero, forms) to paste into an agent.
- [Magic UI](../sites/magic-ui.md) — animated buttons and effects that install like shadcn/ui, useful for CTA polish.
- [Good UI](../sites/good-ui.md) — conversion patterns tied to shared A/B tests, for checking whether a CTA change has won or lost elsewhere before you try it.

## All sources

<!-- atlas:sources:start -->
- [AIDesigner](../sites/aidesigner.md) — 368 footer references from live websites, tagged by 17 industries and 5 styles, plus a 707-item CTA collection.
- [Checklist Design](../sites/checklist-design.md) — 138 design checklists by screen, component and flow, plus an agent skill that reviews a screenshot against the matching list.
- [CTA Examples](../sites/ctaexamples.md) — Library of 100 CTA copy examples by goal (SaaS, trial, newsletter, survey and more) with copy-to-clipboard, plus CTA section designs.
- [CTA Gallery](../sites/cta-gallery.md) — Calls-to-action pulled from real sites and classified by business function, with copywriting tips alongside.
- [Evil Buttons](../sites/evil-buttons.md) — 31 playful and stateful shadcn buttons, from hold-to-confirm and cooldowns to cursor-dodging joke CTAs.
- [Fathom Analytics](../sites/fathom.md) — Privacy-focused analytics with a pageview slider that drives the pricing comparison, so visitors explore usage before choosing a plan.
- [Float UI](../sites/float-ui.md) — Free Tailwind sections in HTML, React, Vue and Svelte, with five 404 pages; custom no-redistribution licence despite the open-source label.
- [Formula Won Labs](../sites/formulawonlabs.md) — 155 free MIT blocks shipped on real client sites: CTAs, pricing, forms, modals and nav, each with a usage note.
- [Ghost](../sites/ghost.md) — Open source publishing platform with a creator-discount pricing page, a member-count control and paid Ghost(Pro) hosting.
- [Good UI](../sites/good-ui.md) — 141 conversion patterns backed by 642 shared A/B tests; the effect sizes are paywalled.
- [Gumroad](../sites/gumroad.md) — Creator commerce with a pricing page that turns the fee model into the whole pitch, playful coin illustrations included.
- [HyperUI](../sites/hyperui.md) — Free MIT copy-paste Tailwind v4 snippets checked for keyboard, RTL and dark mode, with llms.txt, MCP and six templates.
- [Loader Buttons](../sites/loader-buttons.md) — 25 experimental loading-state buttons in WebGL, SVG, Canvas and CSS; no licence published.
- [Magic UI](../sites/magic-ui.md) — 150+ animated React and Tailwind components and effects that install like shadcn/ui, positioned as its companion.
- [Meraki UI](../sites/meraki-ui.md) — Free MIT Tailwind snippets (about 228) with left-to-right and right-to-left versions and dark mode; Alpine.js for interactive parts.
- [Odyssey UI](../sites/odyssey-ui.md) — Animated primitives, AI chat parts and pricing blocks built on Animate UI, via the @odysseyui namespace; no licence file in the repo.
- [SaaS Websites](../sites/saaswebsites.md) — Screenshot library of 84 SaaS call-to-action sections, 49 footers and 56 headers, tagged by element; a free account opens it.
- [SaasBites](../sites/saasbites.md) — 116 real SaaS UI components tagged by goal, section and style, each with a breakdown of why the design decisions work.
- [Saaspo](../sites/saaspo.md) — Free gallery of SaaS marketing pages you can filter by page type, industry, visual style, asset type and build stack, plus section and OG image views.
- [save.design](../sites/save-design.md) — 218 call-to-action sections captured from live sites and credited to their source, searchable by look or purpose; the full library is paid.
- [Sections.wtf](../sites/sections-wtf.md) — Short recordings of individual website sections, filterable by 22 block types with source-site and same-site links.
- [shadcn.io](../sites/shadcn-io.md) — 100 CTA blocks for React, Vue, Svelte and Solid with semantic tokens and CSS motion, plus an MCP server on Pro.
- [shadcnblocks](../sites/shadcnblocks.md) — 4,000+ paid shadcn marketing and app blocks and templates at review, in Radix, Base UI and React Aria builds, via CLI or MCP.
- [Slidebean](../sites/slidebean.md) — Pitch-deck tool whose page splits an AI builder from a human design agency, with a checkmark proof list and a review-widget rating block.
- [Supahero](../sites/supahero.md) — About 570 real website hero sections on one page, searchable by name but with no filters.
- [TailGrids](../sites/tailgrids.md) — React and Tailwind library with blocks, Figma system, CLI, MCP server, llms.txt and a design.md; MIT core, paid Pro blocks.
- [Unsection](../sites/unsection.md) — A searchable gallery of real website sections, filterable by block type, visual style and industry.
- [VibePrompts](../sites/vibeprompts.md) — Library of prompts organised by page section (pricing, hero, forms) to paste into any AI assistant.
- [VibeUI](../sites/vibeui.md) — 92 copyable layout-only prompts in 15 section types, each paired with a style screenshot.
<!-- atlas:sources:end -->

## Patterns worth reusing

- Classify CTAs by business function (purchase, download, newsletter, subscription), not just by visual shape, to match the actual goal.
- Pair a visual CTA gallery with a "how to write it" resource so copy judgment travels with the pattern.
- Keep a personal library of reusable "section prompts" organized by CTA type, as a versionable spec layer.
- Offer a free template or resource as a visitor incentive alongside the gallery itself.
- Read hero sections as a set: most combine one headline, one supporting line, one primary CTA and one strong visual (Supahero).
- Give the agent the section's structure and its visual style as separate inputs, a layout prompt plus a reference screenshot, instead of asking it to guess both (VibeUI).
- Check a CTA idea's track record, losing tests included, and refer to patterns by stable number and name in briefs and tickets (Good UI).
- Put a visible cooldown on a submit button instead of silently ignoring repeat clicks, and make a hold-to-confirm last longer as the stakes rise (Evil Buttons).

## Pitfalls

- Copy shown in a reference gallery belongs to the original brand — use it as a tone reference, never verbatim.
- Sponsored templates are often mixed into an organic gallery; check the licence on anything you intend to reuse commercially.
- Prompt-generated CTA copy and markup vary by model — review accessibility and consistency the same way you would any generated code.
- Short layout prompts set the skeleton only; spacing, states, accessibility and responsiveness are left to the model (VibeUI).
- A gallery without filters or tags means long scrolling to find a relevant hero; pick two or three close matches and move on (Supahero).
- Joke buttons that dodge the cursor or demand extra confirmation belong in games and easter eggs, never in checkout, consent or account flows (Evil Buttons).
- Good UI's win rates are members-only and licensed per user; don't paste them into shared prompts or files, and remember a win elsewhere is a probability, not a promise.

## Related topics

- [Inspiration](inspiration.md)
- [Components](components.md)
- [Navigation](navigation.md)
- [Landing pages](landing-pages.md)
- [UX patterns](ux-patterns.md)
