---
title: 98.css
description: CSS library that styles semantic HTML to look like Windows 98, with no JavaScript and accessible markup as a primary goal.
url: https://jdan.github.io/98.css/
type: component-library
formats: CSS library · semantic HTML components · npm package · examples
topics: [components, inspiration]
verdict: useful
agent: []
pricing: free
licence: MIT at review.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [react95, retro-design-system, chrono-skin, daisyui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [inspiration](../topics/inspiration.md)

# 98.css

## What it is

98.css is a CSS library for building interfaces that look like Windows 98. It styles semantic HTML elements such as buttons, inputs and windows with classic bevels, title bars and scrollbars, and contains no JavaScript. Its documentation emphasises semantic HTML and accessibility as a primary goal, and says styles can be overridden while keeping the look.

## When to open it

When you want a faithful old-desktop control style on a web page with minimal JavaScript. It is useful for retro tools, game launchers, playful forms, demos and CSS art. The semantic-HTML approach makes it a good reference for styling native elements instead of building custom div controls.

## Most useful

- **Windows 98 controls**: windows, buttons, inputs, checkboxes, tabs, progress bars and scrollbars.
- **No JavaScript**: pure CSS that works with any framework.
- **Semantic HTML**: use native elements and labels; icon buttons need `aria-label`.
- **Override friendly**: customise padding, colours and layout without breaking the look.
- **Easy install**: import from unpkg, npm or GitHub releases.
- **Framework examples**: React and vanilla JavaScript examples are linked.

## Using it with agents

There is no skill or MCP in the project at review. Give the agent the documentation and ask it to use semantic HTML with 98.css classes. Require labels, focus states and keyboard testing, because retro styling can hide focus or use small controls.

## Watch out for

- Windows 98 imagery and fonts may be trademarked or separately licensed; the MIT licence covers the CSS.
- Pixel type and 3D borders can hurt readability and contrast; adapt for real users.
- No JavaScript means behaviours such as dragging, resizing or menus are your job.
- Retro recreations can feel like a gimmick; use them where the era fits the content.

## Reusable ideas

- Style native HTML elements instead of custom div widgets.
- Make outlines and focus states visible even in a retro skin.
- Keep CSS overridable so teams can adjust without forking.
- Document accessibility requirements beside the visual examples.

## Related

[React95](react95.md), [Retro Design System](retro-design-system.md), [Chrono Skin](chrono-skin.md), [daisyUI](daisyui.md)
