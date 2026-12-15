---
title: Amp
description: "Coding agent site with an opinionated manifesto, a chronological changelog and dark app vignettes built around cloud orbs."
url: https://ampcode.com
type: website
formats: product site · coding agent and cloud orbs · desktop, web, mobile and CLI · docs and llms.txt with raw Markdown
topics: [ai-interfaces, landing-pages, documentation]
verdict: very-useful
agent: [llms-txt, cli]
pricing: freemium
licence: "Proprietary coding agent and cloud service; no public source repository at review. Hobby is free with your own subscriptions or keys, pay-as-you-go or self-hosted orbs. Individual starts at $20 a month with $20 in credits and 45,000 orb minutes; Teams adds no extra charge; Enterprise is custom. Prices and orb sizes at review."
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [t3-code, factory, claude-code, opencode]
---
[← Atlas](../site/home.md) · Topics: [ai-interfaces](../topics/ai-interfaces.md), [landing-pages](../topics/landing-pages.md), [documentation](../topics/documentation.md)

# Amp

## What it is

Amp is a coding agent and development environment from Amp. The docs list multi-model support, cloud Orbs (a machine per thread with the repository, tools and plugins set up), apps for Mac, Windows, Linux, iPhone, iPad and Android, a web app, a CLI, threads, Spaces, Portals and Puck for coordinating agents. Self-hosted Orbs can run on Kubernetes. The homepage is dark and editorial: fine grid lines on near-black, a large left-aligned headline, "The Agent for Companies of the Future", a short argument that writing code is no longer the bottleneck, a mint-green primary button and a dark secondary button, then a Dispatch link. To the right is a Mac app mockup showing a phone checkout preview, with platform chips and a customer logo strip underneath.

## When to open it

- When a developer product needs a clear point of view and a distinctive voice rather than generic feature copy.
- When turning product changes, removals and a long changelog into a marketing asset.
- When presenting an agent plus cloud sandboxes and apps across desktop and mobile.
- When designing a dark editorial page with a single accent colour.

## Most useful

- The voice is the main design feature: short, declarative sentences, an argument about how teams will work, and a public timeline of product changes and removed features. It makes "we ship fast" concrete.
- The hero composition puts a headline, paragraph and two CTAs on the left, with one large app mockup on the right instead of a feature grid. A small Dispatch link adds an editorial side door.
- Product ideas are concrete: Orbs as per-thread machines, threads, Spaces for team planning, Portals for sharing services and browsers from an orb, self-hosted Orbs and a CLI.
- The Docs section has unusually practical pages for agent products, including Prompting: Designing UI, a model selector, tools, threading, secrets, orb sizes and costs, shipping changes and a feedback widget.
- Agent resources are strong: `llms.txt` indexes product pages and docs, and most doc pages serve raw Markdown under `/docs/markdown/...`. The docs also link a podcast and the Chronicle for background.

## Using it with agents

The root `llms.txt` indexes product pages and documentation, and the linked doc pages serve raw Markdown, so an agent can read setup and pricing details without scraping HTML. Amp also has a CLI for terminal use and apps for desktop and mobile. Docs on orb setup, secrets and shipping are useful context for agents that will run tasks in cloud machines.

## Watch out for

- Amp is proprietary and closed source at review; there is no public repository for the agent. Site copy and brand assets are look-only.
- Hobby is free only with your own subscription or keys, pay-as-you-go or self-hosted Orbs. Hosted credits and orb minutes are metered, and larger Individual tiers cost more. Confirm prices and orb sizes.
- Strong claims such as SOC 2 Type 2, retention policies and customer logos are marketing statements at review. Check the security page and contracts before relying on them.
- The voice is deliberately blunt, including statements that old features are removed without backward compatibility. Adapt the tone for conservative audiences.
- The model lineup changes frequently; the docs at review listed specific frontier models that may date quickly.

## Reusable ideas

- Lead with a thesis in a big left-aligned headline and one product mockup instead of a grid of cards.
- Publish a timeline of product changes and removals to make the pace of iteration visible.
- Use near-black, fine grid lines and one mint accent for a technical editorial feel.
- Expose an `llms.txt` index and raw Markdown URLs so agents can read every doc page directly.
- Pair a self-serve CTA with a company or sales CTA, and add a small editorial link for people who want the backstory.

## Related

[T3 Code](t3-code.md), [Factory](factory.md), [Claude Code](claude-code.md), [OpenCode](opencode.md)
