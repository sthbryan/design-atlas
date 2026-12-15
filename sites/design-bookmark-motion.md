---
title: DesignBookmark Motion
description: "Library of animated UI components with free live previews, code and prompts for Claude and Codex, plus a paid Pro tier."
url: https://designbookmark.com/motion
type: component-library
formats: animated UI component library · live previews · HTML, CSS and JavaScript or React and Tailwind code · Claude and Codex prompts · llms.txt
topics: [motion, components, agents-and-prompts]
verdict: very-useful
agent: [llms-txt, prompts]
pricing: freemium
licence: "All previews are free. At review the Motion page said 45 or 46 components include free code and prompts, and Motion Pro was $6 a month billed $72 a year. The Pro page says subscribers may use the code in their own projects but may not share, resell or republish the files, and directs commercial licensing questions to hello@designbookmark.com. It did not publish a clear licence for every free component, and the parent directory's terms cover listings rather than component code."
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [design-bookmark, amicro, orbui, scrolltide]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md), [components](../topics/components.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# DesignBookmark Motion

## What it is

DesignBookmark Motion is the animated component wing of DesignBookmark, linked from the directory's "Motion" item. It shows live, playable previews of buttons, inputs, cards, navigation pieces, AI interface states and text effects. Each component has a detail page that explains when to use it and how to add it to a project. At review the page said all previews are free and around 45 or 46 components include free code and prompts for Claude and Codex. Examples include Liquid glass, Genie save, Sand timeout, Copy stream, Padlock save, Shred to delete, Keycap, Follow, Command button, Focus mode, File drop and Cookie bite. The interface is a dark app-like shell: a rounded left sidebar with sponsor icons, Explore links (Resources, Motion, Inspirations, Skills), a subscribe field and Sign in, then a large rounded panel with filter pills, a two-column card grid, PRO badges and copy buttons. A floating search bar sits near the bottom.

## When to open it

- When you need a concrete animated interaction for a button, input, card, menu or AI state and want code you can paste.
- When you want to hand an agent an exact motion reference and prompt instead of describing a spring in words.
- When studying a component library presented as a dark app shell rather than a documentation site.
- When comparing free versus paid motion components for a small product team.

## Most useful

- Every card has a live preview, often with a Play button. Categories cover Buttons, Inputs, Navigation, Cards, AI and Text, with a Saved filter and a sort menu.
- Free cards expose three actions: Copy code, Copy for Claude and Copy for Codex. The agent prompts ask the model to rebuild the component in your stack; the code is either a single React TSX file or a plain HTML file with CSS and JavaScript.
- Component pages explain when to use the interaction, give numbered add-to-project steps and list requirements. Command button, for example, needs React, Tailwind CSS v4 and the `motion` package; Focus mode and Command palette are plain HTML, CSS and JavaScript with no dependencies and design tokens at the top.
- Pro adds more components, including Copy stream, Shred to delete, Keycap and Command palette. At review the Pro page offered Motion Pro at $6 a month, billed $72 a year, with access to the code and Claude and Codex prompts for Pro cards.
- The parent site publishes `llms.txt` and `llms-full.txt`; the full file describes the motion of individual components, such as the glass tab bar in Liquid glass or the sand timeout card, so an agent can pick by behaviour.

## Using it with agents

Start with `llms.txt` or `llms-full.txt` to find a component by name and motion. On a free card, Copy for Claude or Copy for Codex gives a prompt that rebuilds the interaction in your project; Copy code gives the source file directly. Pro cards need a signed-in subscription before those buttons appear. There is no MCP server, public API or CLI at review.

## Watch out for

- Counts disagree across pages at review: the Motion page said 45 free components (and its screenshot copy said 46), `llms-full.txt` said 74 total with 46 free and 28 Pro, and the Pro page said 45 free plus 26 more Pro. Check the current list before promising full coverage.
- Licensing is not uniform. The Pro page allows use in your own projects but forbids sharing, reselling or republishing the files, and sends commercial licensing questions by email. It does not clearly license every free component, so check a component before client work.
- Pro is billed $72 once a year and renews yearly at review. Cancel through Polar and keep access until the paid year ends.
- Requirements vary by component: some are plain HTML, CSS and JavaScript, others need React, Tailwind CSS v4 and the `motion` package. Verify the install notes and reduced-motion behaviour in your own stack.
- Previews and Pro buttons can show a loading state while membership is checked, so automated screenshots may capture disabled buttons.

## Reusable ideas

- Show every motion live in a card, with a Play toggle and copy actions beside it.
- Put agent prompts ("Copy for Claude", "Copy for Codex") next to "Copy code" so a component becomes a coding task.
- Write component pages around "When to use it" and "Add it to your project", not only source code.
- Keep previews free and charge for source and prompts to lower the barrier to discovery.
- Use an app-like dark shell with a narrow sidebar and a dense filterable grid for a large component library.

## Related

[DesignBookmark](design-bookmark.md), [Amicro](amicro.md), [OrbUI](orbui.md), [Scrolltide](scrolltide.md)
