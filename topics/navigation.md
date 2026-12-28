---
title: Navigation
description: navbars, menus and wayfinding patterns.
order: 4
---
[← Atlas](../README.md)

# Navigation

Navbars, menus and wayfinding patterns: how to structure the thing every page needs.

## Start here

- [Navbar Gallery](../sites/navbar-gallery.md): the current source for this topic; classifies navigation into 9 real patterns (sticky, mega menu, sidebar, full-screen, breadcrumbs, tabs, and more).
- [Navbar Design](../sites/navbar-design.md): smaller and newer, but every entry links to the live site and comes with a one-line critique of what the bar is doing.
- [The Component Gallery](../sites/component-gallery.md): start here before naming or structuring a navbar; it lines up how established design systems split and document the same component.
- [Unsection](../sites/unsection.md): when you need real navbar sections filtered by style or industry; open the Navbar category and follow each card to its source.
- [Hart Bageri](../sites/hart-bageri.md): a live multi-location business for the wayfinding side, where choosing the shop leads the hours and the order flow.

## All sources

<!-- atlas:sources:start -->
- [A1](../sites/a1-gallery.md): A curated gallery of live websites, full pages and individual sections, with visual filters and measured design details.
- [Design System Gallery (broken)](../sites/design-system-gallery.md): Reference that compares how public design systems build the same component, with navigation at 64 examples.
- [Dev Libraries](../sites/devdesignlibrary.md): Index of 1,407 navigation components from 92 open-source UI libraries, each with its licence and install command.
- [DevDojo](../sites/devdojo.md): Inspiration library of 3,960 real website sections with a public JSON API, plus fonts and design styles.
- [Droppy Code](../sites/droppy-code.md): A native Mac coding-agent app presented through detailed interface walkthroughs and a Liquid Glass visual system.
- [Float UI](../sites/float-ui.md): Free Tailwind sections in HTML, React, Vue and Svelte, with five 404 pages; custom no-redistribution licence despite the open-source label.
- [Hart Bageri](../sites/hart-bageri.md): Copenhagen bakery site with full-screen shop photos, mono navigation, hours for each location and a pre-order flow that starts with the pickup shop.
- [Helsinki Design System](../sites/helsinki-design-system.md): City of Helsinki design system with navigation patterns documented on real services: mega menus, breadcrumbs and side navigation.
- [Hover States](../sites/hover-states.md): An archive of about 1,775 experimental sites since 2012, each with a short note on its interaction and credits.
- [Kando](../sites/kando.md): Cross-platform pie menu whose page argues for radial selection, gesture memory and a dedicated menu per application.
- [Kidus Yohannes](../sites/kidus-yohannes.md): A dark portfolio that pairs a star-speckled introduction with a horizontal, section-by-section career journey.
- [Legible London](../sites/legible-london.md): TfL's pedestrian wayfinding system page, showing maps, 5 and 15 minute walking maps and monolith, midilith and digilith formats.
- [Living Architecture](../sites/living-architecture.md): Vacation house rentals in Britain, each designed by a noted architect, on a black-ruled white site that reads like a drawing sheet.
- [MenubarX](../sites/menubarx.md): Mac app that turns the menu bar into a small browser, with per-site user agents, pinned panels and a detachable window.
- [Meraki UI](../sites/meraki-ui.md): Free MIT Tailwind snippets (about 228) with left-to-right and right-to-left versions and dark mode; Alpine.js for interactive parts.
- [Navbar Design](../sites/navbar-design.md): 29 hand-picked navbars sorted by 7 types and 9 styles, each with a screenshot, a short note and a link to the live site.
- [Navbar Gallery](../sites/navbar-gallery.md): Real examples of every major navbar pattern (sticky, mega menu, sidebar, tabs and more), plus a blog on when to use each.
- [Nui. Hostel & Bar Lounge](../sites/nui-hostel.md): Tokyo hostel site with scattered photos, colour-coded sections, clear dorm and private room cards, and a hand-drawn rail map for arriving guests.
- [One Page Love](../sites/one-page-love.md): One-page sites and section examples; filter by style and page type, or query its free MCP for screenshots and live references.
- [POP IS YOU SAKAE](../sites/pop-is-you-sakae.md): A Nagoya event microsite that links pop-culture listings to a calendar and a filterable map of Sakae venues.
- [Rare UI](../sites/rareui.md): About 20 unusual Motion and Tailwind React components via the shadcn CLI; MIT + Commons Clause + visible attribution.
- [RewampUI](../sites/rewampui.md): About 75 animated React navbars, backgrounds, toggles and cursors with a copy CLI and per-component prompts; designs are admitted remixes.
- [SEGD](../sites/segd.md): Project gallery from the Society for Experiential Graphic Design, covering wayfinding, signage, exhibition graphics and placemaking.
- [ShiftBar](../sites/shiftbar.md): A small macOS menu-bar utility with an interactive browser demo for hiding and restoring a chosen span of status icons.
- [Shochiku Games](../sites/shochiku-games.md): Japanese publisher site pairing a green-framed game carousel with a categorized catalog and image-led title pages.
- [SSGOI](../sites/ssgoi.md): Page transitions for any router, named as a small vocabulary (zoom, drill, sheet, fade), with real apps rebuilt to demonstrate each.
- [TailGrids](../sites/tailgrids.md): React and Tailwind library with blocks, Figma system, CLI, MCP server, llms.txt and a design.md; MIT core, paid Pro blocks.
- [The Component Gallery](../sites/component-gallery.md): Reference that compares how 95 design systems name, structure and document the same 60 components.
- [UI-Patterns.com](../sites/ui-patterns.md): A reference library that explains recurring interface and persuasion patterns with usage notes and screenshot examples.
- [UIWTF](../sites/uiwtf.md): Rauno Freiberg's seven classic experiments (command menu, copy source, link preview, minimap), each with a rationale.
- [unlumen UI](../sites/unlumen-ui.md): Animated React registry forked from Animate UI, with motion primitives, copyable components and a paid Pro set.
- [Unsection](../sites/unsection.md): A searchable gallery of real website sections, filterable by block type, visual style and industry.
- [useLayouts](../sites/uselayouts.md): 13 animated navigation components for React in a free MIT collection of 69, each a single TypeScript file or a shadcn CLI install.
- [Yalqen](../sites/yalqen.md): A macOS developer-browser site with sky-blue editorial type and interactive demonstrations of its keyboard-first interface.
<!-- atlas:sources:end -->

## Patterns worth reusing

- Classify navigation by pattern type (mega menu, sidebar, full-screen, sticky) rather than only by industry: it maps directly to a concrete UX decision.
- Pair a pattern gallery with a short explanation of when to use each type, not just a picture of it.
- Note explicitly what collapses into a hamburger menu, and at which breakpoint, when describing a reference to an agent.
- A validated niche (like footers) can be cloned into a neighboring one (navbars) with the same filtering approach.
- Let a sidebar's active marker travel between items on a spring instead of jumping, and grow items as the pointer approaches to hint that they're interactive (Rare UI).
- Turn a reading-progress indicator into a jump menu of sections on tap (Rare UI).

## Pitfalls

- Screenshots come from real products with their own branding: copy the structural pattern, not the visual identity.
- A single source with no advanced filters (just "load more") should be paired with another for industry- or style-specific search.
- No licence or pricing information is typically stated for this kind of gallery.
- Rare UI's components are free but not plain MIT: shipped projects must show a visible credit link, and redistributing the components is not allowed.

## Related topics

- [Inspiration](inspiration.md)
- [Page sections](page-sections.md)
- [Components](components.md)
- [Motion](motion.md)
- [Landing pages](landing-pages.md)
