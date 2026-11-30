---
title: Dev Libraries
description: Index of 1,407 navigation components from 92 open-source UI libraries, each with its licence and install command.
url: https://devdesignlibrary.com/components/navigation
type: component-registry
formats: component index · live previews · install commands
topics: [navigation, components]
verdict: useful
agent: []
pricing: free
licence: Free to browse. Each entry names the licence of the library it was indexed from, so the licence is per component rather than per site, and the index states no licence of its own at review.
licence_class: mixed
reviewed: 2026-11-30
status: active
related: [navbar-gallery, 21st-dev, ui-patterns, shadcn-ui]
---
[← Atlas](../site/home.md) · Topics: [navigation](../topics/navigation.md), [components](../topics/components.md)

# Dev Libraries

## What it is

Dev Libraries indexes components from open-source UI libraries rather than from live websites. The navigation view reads "Navigation Components: 1,407 free open-source examples" and "1,407 navigation components from 92 open-source UI libraries" at review, while showing 120 of them. Each entry carries the source library, a live preview where one exists, the library's licence and an install command.

## When to open it

- When you want a starting implementation for a navbar, not another screenshot: every entry points at code you can install.
- When you are choosing between libraries and want the same component compared across 92 of them before you commit.
- When the licence decides the choice, because every entry states it up front instead of burying it in a repository.

## Most useful

- The 1,407 navigation components from 92 libraries at review, with 120 shown per page and an explicit note that the page is a mix from every library rather than one library's output.
- Entries with a short description of what the component does, such as "a reusable action dock composed from Cojeev base components" or "a nested menu whose steps blur before the new step settles", which is enough to tell two menus apart before opening either.
- A technology label per entry (React, Vue, Web Components) and a breadcrumb back to the library, so a component can be traced to its documentation.
- Sibling categories for buttons, cards, carousels, galleries, inputs, lists and scroll animations, on the same index.

## Using it with agents

No `llms.txt`, MCP or API was verified at review: the domain answered 406 to a scripted request for `llms.txt`, so that file either does not exist or is not served to non-browser clients. Each entry publishes an install command and a source link, which an agent can act on once you paste them. Expect some automated fetches to be refused, and read the install command rather than guessing the package name.

## Watch out for

- It is a directory over other libraries, so the quality of any entry is the quality of the library behind it. Nothing here is reviewed for behaviour.
- The page shows 120 of 1,407, so it is a sample: the popular libraries lead and the long tail is a page away.
- The licence belongs to each source library. Read the line on the entry before shipping a component, especially where the library is unmaintained.
- It carries no design rationale, only code and a description. Use it after the layout decision, not instead of it.

## Reusable ideas

- Attach the licence and the install command to each indexed component, so a code reference can be judged on cost before it is opened.
- Count components per library and per category, which turns a directory into a statement about depth.
- Describe a component by what it does rather than by its name, so two "menu" entries are actually distinguishable.

## Related

[Navbar Gallery](navbar-gallery.md), [21st.dev](21st-dev.md), [UI-Patterns.com](ui-patterns.md), [shadcn/ui](shadcn-ui.md)
