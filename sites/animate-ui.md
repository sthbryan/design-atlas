---
title: Animate UI
description: Animated primitives for Radix UI, Base UI and React Aria, styled components and animated Lucide icons, with a CLI, Vue and a skill.
url: https://animate-ui.com
type: component-registry
formats: animated component registry (shadcn) · CLI · Vue version · agent skill
topics: [components, motion, icons]
verdict: useful
agent: [llms-txt, registry, skill]
pricing: free
licence: free; the README and badge say MIT, but the repo's `LICENSE.md` is "MIT + Commons Clause" (use in any product, but you may not sell or redistribute the components themselves)
licence_class: source-available
reviewed: 2026-12-15
status: active
related: [shadcn-ui, magic-ui, motion-primitives, animated-icons, useanimations, smooth-ui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [motion](../topics/motion.md), [icons](../topics/icons.md)

# Animate UI

## What it is

An open "component distribution" by the developer Skyleen: animated pieces built with TypeScript, Tailwind CSS and Motion, delivered through the shadcn registry and its own CLI rather than an npm package. It is organised in three layers: animated primitives (its own, plus ports of Radix UI, Base UI and React Aria behaviours), styled components built on those primitives, and a set of animated Lucide icons. At review the site also offered a Vue version, the GitHub repo had about 5,400 stars and was updated on 2026-12-11.

## When to open it

When you want the behaviour of accessible headless primitives (dialogs, tabs, accordions, radios) with motion already wired in, in React or Vue, and you want to keep the shadcn file layout. Also when you need animated versions of Lucide icons that match an existing icon set.

## Most useful

- A public registry of primitives, components, animated icons, shared hooks and demos, plus a Vue set
- The same primitive offered in more than one flavour (Radix UI, Base UI, React Aria), so you can match the headless library already in your project
- A CLI that adds everything in one command: `npx @animate-ui/cli@latest animate all`
- Small standalone effects such as a sliding number counter, text effects, animated buttons and backgrounds
- An accessibility page that explains how to respect reduced-motion preferences through Motion's global config

## Using it with agents

Install with the shadcn CLI under the `@animate-ui` namespace, e.g. `npx shadcn@latest add @animate-ui/primitives-texts-sliding-number`, or with the project's own CLI. The docs' MCP page points to the shadcn MCP server (`npx shadcn@latest mcp init --client claude`). There is now an agent skill: `npx skills add imskyleen/animate-ui`, documented at `/docs/skills`, which lets an agent find the right primitive, add motion and audit the result. Both `/llms.txt` and `/llms-full.txt` exist at review, and each page has a "Copy Markdown" button.

## Watch out for

- The licence mismatch: treat it as Commons Clause, not plain MIT, if you plan to ship a kit or template that bundles these components
- Registry item names are long (`primitives-radix-…`, `components-base-…`), so check the docs for the exact name before asking an agent to install one
- The Vue version is separate from the React one (`/vue` on the site), so check that the component you need exists in both before choosing it

## Reusable ideas

- Separate animated behaviour (primitive) from visual styling (component) so either can be swapped
- Port one animation contract across several headless libraries instead of picking one
- Ship icons, primitives and components from the same registry so a single namespace covers all three

## Related

[shadcn/ui](shadcn-ui.md), [Magic UI](magic-ui.md), [Motion Primitives](motion-primitives.md), [Animated Icons](animated-icons.md), [useAnimations](useanimations.md), [Smooth UI](smooth-ui.md)
