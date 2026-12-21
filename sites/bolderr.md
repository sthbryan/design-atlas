---
title: Bolderr
description: Mobile app library of 31 real flows with screens, design systems, tokens, design.md specs and paid editable Figma packs.
url: https://www.bolderr.design
type: gallery
formats: app flow library · design systems · tokens · design.md specs · Figma plugin
topics: [galleries, ux-patterns, design-tokens]
verdict: useful
agent: [skill]
pricing: freemium
licence: Free to browse. Editable Figma packs are $39 each; the site does not state a reuse licence for screens or token exports at review.
licence_class: proprietary-paid
reviewed: 2026-12-21
status: broken
note: Vercel reports the deployment as disabled (HTTP 402, DEPLOYMENT_DISABLED), so the site serves a plain-text error (checked 2026-12-21).
related: [mobileappdesign, before-click, tokens-studio, figma]
---
[← Atlas](../site/home.md) · Topics: [galleries](../topics/galleries.md), [ux-patterns](../topics/ux-patterns.md), [design-tokens](../topics/design-tokens.md)

# Bolderr

## What it is

Bolderr is a library of real mobile app patterns and user flows, built from studies of apps such as Spotify, Strava, Airbnb, Notion, Slack, Snapchat, Booking.com, Tesla and Claude. At review it listed 31 apps, 2,418 screens and 411 flows, with 69 patterns. Each app study includes a design system view and a `design.md` file with colour tokens, type scale, radii, component inventory, screens and flows.

## When to open it

When you want to walk through an end-to-end mobile flow rather than look at isolated screens, and see which design system values the app appears to use. It is also useful when you need a ready-made `design.md` or token reference to paste into an agent as a starting point for a similar style.

## Most useful

- **Flow library**: 411 flows and 2,418 screens across 31 apps at review.
- **Patterns**: onboarding, authentication, checkout, paywall, search, navigation, settings, empty states, permissions and data display examples, each linking to real screens across apps.
- **Design system views**: palette, type ramp, 8pt spacing grid, radii, elevation, naming and usage guidance for each app.
- **design.md specs**: one self-contained file per app with tokens, typography, components, screens, signature motifs and a JSON block.
- **Figma workflow**: copy a screen with an 8-character code into the Bolderr plugin, or import tokens and generate a documentation frame.
- **Paid Figma packs**: 145 to 641 editable screens per app at $39 per complete pack, with ten screens free to preview.

## Using it with agents

The site positions `design.md` as a paste-in spec for Codex, ChatGPT, Claude, Cursor, v0, Copilot, Gemini and Windsurf. Copy a spec and ask an agent to build a screen using those exact tokens. There is no MCP server or `llms.txt` at review. The specs describe reconstructed studies, not the apps' official token files, so treat values as reference.

## Watch out for

- The studies are reconstructions inspired by real apps, not official design systems or exports.
- Free browsing has limits; Figma packs cost $39 each, and the licence for commercial reuse is not clearly stated.
- Copying a well-known app's look too closely can create a derivative design; use the patterns and tokens as learning material.
- Screens and tokens change as apps update; the site can lag behind the live app.

## Reusable ideas

- Ship a `design.md` spec with every UI study so an agent can build matching screens without screenshots.
- Pair each pattern with examples from many apps, then link back to the full flow.
- Let people copy a single screen into Figma before buying a full editable pack.
- Publish design tokens in CSS, iOS and Android formats beside the visual system.

## Related

[MobileAppDesign](mobileappdesign.md), [before.click](before-click.md), [Tokens Studio](tokens-studio.md), [Figma](figma.md)
