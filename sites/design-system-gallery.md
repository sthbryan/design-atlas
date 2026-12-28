---
title: Design System Gallery
description: Reference that compares how public design systems build the same component, with navigation at 64 examples.
url: https://designsystem.gallery/
type: gallery
formats: design system gallery · component examples · AI skills
topics: [navigation, components, documentation]
verdict: useful
agent: [skill]
pricing: free
licence: Not stated (free to browse; it curates examples from other design systems rather than licensing them)
licence_class: not-stated
reviewed: 2026-11-29
status: broken
note: The site answers HTTP 522 (Cloudflare connection timed out) (checked twice, 2026-12-28).
related: [component-gallery, navbar-gallery, navbar-design]
---
[← Atlas](../site/home.md) · Topics: [navigation](../topics/navigation.md), [components](../topics/components.md), [documentation](../topics/documentation.md)

# Design System Gallery

## What it is

Design System Gallery is a curated reference of public design systems, UI libraries and component examples. The components index advertises 2,471 components live at review, and the navigation slice alone holds 64 examples across 37 of 80 sources. Rather than offering one ideal navbar, it collects how real systems name and build the same pattern, from Lightning's Vertical Navigation and PatternFly's Navigation to Cloudscape's Anchor navigation, Visa's Horizontal Navigation and Bootstrap's Navbar.

## When to open it

Open it when you need to compare how several mature systems structure navigation before choosing your own pattern, for example vertical side navigation versus top navigation, or anchor navigation for long pages. It is also useful for checking naming conventions across systems before documenting your own component.

## Most useful

- **Navigation at depth**: 64 examples covering navbar, top bar, sidebar, side navigation, menu bar, bottom navigation, breadcrumbs, anchor navigation and skip navigation
- **Source links**: each example links to the original system's documentation, so anatomy, accessibility and guidance live with the owner
- **Cross-system naming**: the same component appears under different names (Nav, Navigation, TopNav, Menu Group), which makes terminology decisions easier
- **Skills and patterns**: alongside components it publishes component patterns and a skills section for building interfaces

## Using it with agents

There is no documented MCP or `llms.txt` at review, but a skills section exists and entries are stable URLs. Use it as reference documentation: paste links to three or four mature systems' navigation pages into a brief, especially for accessibility, naming and how content collapses, then have the agent implement the chosen pattern in your stack. Treat each example as a gateway to the source docs rather than a copyable component.

## Watch out for

- Examples are curated from third-party design systems; check each source's documentation and licence before reusing patterns or code
- The site counts 2,471 components live but coverage differs by component, so treat counts as rough and verify on the component page
- Some systems are unmaintained or docs-only, so check the source date before copying a pattern
- Entry pages are references, not installable components: they ship no code of their own

## Reusable ideas

- Curating one component across many real systems turns naming and structure into a comparable reference
- Linking every example to its official docs keeps the gallery useful without mirroring content
- Classifying navigation by pattern type (sidebar, anchor, top bar) maps directly to a concrete UX decision

## Related

[The Component Gallery](component-gallery.md), [Navbar Gallery](navbar-gallery.md), [Navbar Design](navbar-design.md)
