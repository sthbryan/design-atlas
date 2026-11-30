---
title: useLayouts
description: 13 animated navigation components for React in a free MIT collection of 69, each a single TypeScript file or a shadcn CLI install.
url: https://uselayouts.com/components/navigation
type: component-library
formats: React component collection · shadcn CLI install · llms.txt
topics: [navigation, motion]
verdict: useful
agent: [llms-txt, registry, cli]
pricing: free
licence: MIT licensed at review, free for personal and commercial projects with no attribution required and no sign-up to copy the code.
licence_class: open-source-permissive
reviewed: 2026-11-30
status: active
related: [navbar-gallery, navbar-design, magic-ui, shadcn-ui]
---
[← Atlas](../site/home.md) · Topics: [navigation](../topics/navigation.md), [motion](../topics/motion.md)

# useLayouts

## What it is

useLayouts publishes animated React components built with Motion and Tailwind CSS as single TypeScript files you either copy or install through the shadcn CLI. The navigation view reads "13 animated navigation components for React" at review, inside a collection the site counts at 69 components.

## When to open it

- When the navigation decision is motion: whether the active indicator slides to the new item or the whole thing cross-fades.
- When you want a navbar, tab bar, dropdown, drawer or mobile bottom menu as a file you own, rather than a package with a runtime.
- When the menu has to keep working by keyboard and on a phone, and you would rather not rebuild focus handling.

## Most useful

- The 13 navigation components at review: Gooey Navbar, Smooth Dropdown, Curve Drawer, Bottom Menu, Discrete Tabs, Vertical Tabs, Dynamic Toolbar, Flower Menu, Create Menu, Drawer Buttons, Filter Interaction, AccordionOS and Bento Card.
- FAQ answers that state the behaviour instead of implying it: menus trap focus while open, return it to the trigger on close and respond to Escape, and tab components move with arrow keys following the ARIA tabs pattern.
- Mobile notes that name the actual fixes: padding for the home indicator with `env(safe-area-inset-bottom)`, tap targets of at least 44px, and a position that survives the software keyboard.
- `llms.txt` at the domain root and a shadcn registry URL per component, so an agent can install one without browsing.

## Using it with agents

All three channels are present: `llms.txt`, a shadcn registry entry per component, and a CLI install that copies a single `.tsx` file. The components keep their own open state but take the active item as a prop, which is deliberate: the agent wires `usePathname` or `useLocation` rather than the component guessing the route. Tell it that these are client components and need the `use client` directive.

## Watch out for

- Thirteen navigation components out of 69 overall at review, so the motion side of the collection is broader than the navigation side.
- The collection is young: several entries are marked new, and the site is the author's own showcase, so treat the behaviour as recent rather than battle-tested across browsers.
- It is a component set, not a gallery. Every example is a component, none of it is a shipped product's navigation, so pair it with a gallery when you need to see what real sites do.
- The prose guidance is the site's own opinion. It is good advice, not a standard.

## Reusable ideas

- State the animation rule instead of the animation: an indicator that slides shows direction, one that cross-fades hides it, and an indicator that always slides from the left is wrong half the time.
- Document the mobile inset and tap target in the component page, because those are the bugs that only appear on hardware.
- Take the active item as a prop so the same component works across Next.js, React Router and TanStack Router without importing any of them.

## Related

[Navbar Gallery](navbar-gallery.md), [Navbar Design](navbar-design.md), [Magic UI](magic-ui.md), [shadcn/ui](shadcn-ui.md)
