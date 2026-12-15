---
title: Prestige UI
description: "Animated React components and page blocks for Tailwind and Motion, installed as source with the shadcn CLI; 48 free, rest paid."
url: https://prestigeui.com
type: component-registry
formats: animated component library · page blocks · backgrounds · AI blocks · charts · templates · shadcn registry · llms.txt
topics: [motion, components, agents-and-prompts]
verdict: useful
agent: [llms-txt]
pricing: freemium
licence: "At review the terms say free items are MIT. All Access is a one-time licence for one person: unlimited own and client projects, private repositories only, no open-source projects, no redistribution as a kit or registry, no website builders, no AI training on Pro code (AI coding assistants in your own projects are allowed). No refunds. Checkout runs through Polar."
licence_class: mixed
reviewed: 2026-12-15
status: active
related: [beui, awesmos, reactbits, magic-ui]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md), [components](../topics/components.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Prestige UI

## What it is

Prestige UI is a library of animated React components, page blocks and backgrounds by Aryan, an independent developer in India. It targets React 19, the Next.js App Router (Vite also works), Tailwind CSS v4 and the `motion` package, and reads shadcn/ui tokens so existing themes apply. Everything is delivered as source through a shadcn registry under the `@prestige` namespace: the CLI writes TypeScript files into `components/prestigeui`, with no runtime package. At review the home page showed 157 blocks and 86 components, the piece counter said 243 and the docs `llms.txt` said 122 components and 157 blocks; its item list marked 48 as Free and 231 as Pro.

## When to open it

- When you need a finished marketing block (hero, pricing, testimonial, FAQ, footer, CTA) with motion already built in.
- When you want animated product pieces for a SaaS or AI app: dashboards, data tables, charts, prompt inputs and chat shells.
- When you already use shadcn/ui and want a second registry that shares its tokens and CLI workflow.
- When you prefer code that stays in your repo over a component package you cannot edit.

## Most useful

- **Blocks**: 27 families at review, including Hero (16), Pricing (16), Testimonials (20), Auth (10), Dashboard (11), Sidebar (6), Data Table (6), Bento (5), Command Palette (4), CTA, Footer and AI Blocks (12).
- **Components**: buttons, cards, text animations, infinite marquees, navbars, compare cards, dropzones, charts drawn with plain SVG, and 26 isometric illustration scenes.
- **Backgrounds and templates**: shader and gradient backdrops (Aurora, Light Cove) and full templates downloaded as zip files.
- **Preview controls on the home page**: width switch (390, 768 and 1280), a theme picker and a stated uniform ease-out curve that stops when reduced motion is on.
- **Guides**: for example a Next.js chat UI walkthrough that streams answers with the Vercel AI SDK.
- **Free tier**: 48 items install with the CLI, with no account needed. Every preview, including Pro items, is public.

## Using it with agents

The site publishes `llms.txt` (about 109 KB at review) and `llms-full.txt` (about 606 KB), with every item's description, install name and Free or Pro label. Free items install with `npx shadcn@latest add @prestige/<name>` once the registry is in `components.json`; Pro items need `PRESTIGE_LICENSE_KEY` in `.env.local` and an Authorization header in the registry entry. There is no MCP server, API, CLI or site skill of its own at review. An agent can read the files and run the shadcn CLI when a key is present.

## Watch out for

- Counts disagree between the home page (86 components, 243 pieces), `llms.txt` (122 components) and the pricing copy (48 free components, while the FAQ says blocks and Pro components are paid and the docs say components are free and blocks are Pro). Confirm an item's price and label before promising coverage.
- The licence limits Pro code: private repos only, one named person per licence, and no reuse in open-source projects, component kits, site builders or AI training. A team needs one licence per developer.
- At review the site showed $79 as a sale price with $99 as the regular price, and a banner that still said the sale ended on 30 November. No refunds.
- Blocks assume React 19, Tailwind v4, the App Router and the `motion` package. Check each item's install notes in your own stack.
- Templates may carry third-party sample text, images and icons under their own licences.
- The Motion-assisted interactions and shader backgrounds need review for reduced motion and performance on low-end devices.

## Reusable ideas

- Deliver blocks as a second shadcn registry that reads the project's existing tokens, so themes carry over.
- Put width, theme and motion controls on the home page so visitors test responsiveness and motion before install.
- Give every item a public live preview and charge for the source and license key.
- State one motion curve for the whole library, and turn it off under reduced motion.
- Use `llms.txt` with Free and Pro labels so an agent knows what it can install without a key.

## Related

[beUI](beui.md), [Awesmos](awesmos.md), [React Bits](reactbits.md), [Magic UI](magic-ui.md)
