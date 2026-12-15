---
title: UI Lane
description: Screen-by-screen flows from 1,835 Android apps, covering onboarding, sign-in, paywalls, search and settings; free to browse, with MCP.
url: https://uilane.com
type: gallery
formats: app flow gallery · screenshots · patterns · glossary · MCP server
topics: [inspiration, ux-patterns]
verdict: useful
agent: [mcp]
pricing: free
licence: Free to browse at review, with no account seen. Screens capture third-party Android apps and remain under their owners' rights; no reuse licence for the captures was stated.
licence_class: not-stated
reviewed: 2026-12-15
status: active
related: [mobbin, gummble, patttterns, arche-directory]
---
[← Atlas](../site/home.md) · Topics: [inspiration](../topics/inspiration.md), [ux-patterns](../topics/ux-patterns.md)

# UI Lane

## What it is

An Android-focused flow library. At review it lists 1,835 apps, 7,847 screens and 2,177 flows, captured screen by screen on real devices. Flows are grouped by job: onboarding, sign-in, paywall, home and browsing, search, and settings. Each app page steps through the flow in order with the on-screen text attached to each step, so you can read a sequence without playing the app. There are also pattern pages and a glossary.

## When to open it

- When you want Android examples of onboarding, sign-in, paywall, search or settings flows, not just single screens.
- When you need to compare how several apps structure the same flow step by step, such as Noom, Yazio and Flo onboarding.
- When you want to give an agent real flow references over MCP.

## Most useful

- **Onboarding flows**: 416 apps at review; examples include Noom (93 screens), Yazio (93), Flo (69) and Simple (51).
- **Home and browsing flows**: 1,502 apps at review, the largest group.
- **Settings flows**: 136 apps at review, with short sequences from BuzzFeed, Sofascore, Dropbox and IKEA.
- **Sign-in and search flows**: 51 and 65 apps at review, useful for compact, focused comparisons.
- **Paywall flows**: 7 apps at review, so far a thin category.

## Using it with agents

The home page says flows can be piped into an AI agent over MCP. No `llms.txt` or API was found. The setup page for the MCP server was not opened at review, so check what the endpoint exposes and whether it needs an account before wiring it in.

## Watch out for

- It covers Android only, so iOS and web patterns are out of scope.
- Every screen is a capture of a third-party app; the site states no licence, so treat captures as look-only references.
- Coverage is uneven by flow: onboarding has hundreds of apps, while paywalls have only a handful at review.
- Some captures show cookie, ad or paywall artefacts that are part of the app, not design to copy.

## Reusable ideas

- Cataloguing flows by job (onboarding, sign-in, paywall, settings) matches how designers look for references.
- Attaching each screen's on-screen text to the step makes a visual flow searchable and readable as text.
- A dedicated Android library fills a gap left by libraries that lean towards iOS or web.

## Related

[Mobbin](mobbin.md), [Gummble](gummble.md), [PATTTTERNS](patttterns.md), [Arche Directory](arche-directory.md)
