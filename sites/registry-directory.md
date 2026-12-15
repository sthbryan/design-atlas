---
title: registry.directory
description: "Discovery layer for shadcn/ui registries: browse, search and compare 163 public registries with JSON index, Markdown and OpenAPI."
url: https://registry.directory
type: directory
formats: registry index · search · JSON index · Markdown pages · OpenAPI · llms.txt
topics: [components, agents-and-prompts, documentation]
verdict: useful
agent: [llms-txt, api]
pricing: free
licence: Free to use at review. The catalog is published at stable JSON and Markdown URLs; no reuse licence for the catalog is stated on the site. Some outbound links are affiliate links.
licence_class: not-stated
reviewed: 2026-12-15
status: active
related: [shx, shadcn-ui, shadcn-io, 21st-dev]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [agents-and-prompts](../topics/agents-and-prompts.md), [documentation](../topics/documentation.md)

# registry.directory

## What it is

A discovery layer for the shadcn/ui registry ecosystem, built by Ronny Badilla. At review it indexes 163 public registries so you or an agent can find which registry has a component, then install it with the shadcn CLI. Listings are audited before admission: a registry qualifies when its `registry.json` resolves and its items either install real content or declare their gating. Open-source and commercial registries are both listed under the same rule. Each listing links its homepage, registry JSON and GitHub repo, and the site publishes the full catalog as JSON, Markdown and an OpenAPI spec.

## When to open it

- When you need a component across the shadcn ecosystem and do not know which registry has it.
- When you want to compare registries before installing, or check whether a registry still resolves.
- When you want an agent to search the whole catalog or submit your own registry.

## Most useful

- **Registries**: 163 at review, including shadcn/ui, Dice UI, Coss UI, AI Elements, Tailark, Clerk, Supabase UI, React Bits and 21st.dev Agent Elements.
- **Machine-readable index**: `directory.json` for every registry, `items.json` for every item with its type and description, and an OpenAPI 3.1 spec.
- **Markdown pages**: append `.md` to any item page URL for a clean Markdown view.
- **Submission API**: a single HTTP POST adds a registry, with no account, fork or pull request; the contract is at `/how-to-submit.md`.

## Using it with agents

The site is built for agent lookups. The root `llms.txt` describes the ecosystem and points to `directory.json`, `items.json`, `openapi.json`, Markdown item pages and a documentation page at `/docs`. The submission flow is also agent friendly: a prompt and one POST add a registry. Use it to discover which registry has a component, then install with the shadcn CLI.

## Watch out for

- It is an index, not a registry itself: you still install through the shadcn CLI from the original registry.
- Some outbound links are affiliate links; the site says affiliate status never affects listings.
- Each item belongs to its author, so check the licence of the original registry before shipping.
- The catalog rebuilds when it changes, so very recent registries may lag behind the official shadcn directory.

## Reusable ideas

- A JSON index plus OpenAPI spec makes a directory useful to both browsers and agents.
- Auditing that a registry resolves before listing it separates "exists" from "actually works".
- Letting anyone submit a registry with one POST removes the usual pull-request bottleneck.

## Related

[shx.app](shx.md), [shadcn/ui](shadcn-ui.md), [shadcn.io](shadcn-io.md), [21st.dev](21st-dev.md)
