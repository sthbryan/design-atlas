---
title: affectUI
description: "307 agent-ready React UI items for AI products: 75 free MIT items, Pro one-time, with shadcn registry, MCP and llms.txt."
url: https://www.affectui.com
type: component-registry
formats: component library · screens · blocks · illustrations · shadcn registry · MCP · llms.txt
topics: [components, ai-interfaces, agents-and-prompts]
verdict: very-useful
agent: [llms-txt, mcp, registry]
pricing: freemium
licence: "The 75 free items are MIT according to its llms.txt. The other 232 are Pro, a one-time purchase ($249 individual and $699 team at review) with a commercial licence for unlimited projects. Pro source is fetched with an access token."
licence_class: mixed
reviewed: 2026-12-15
status: active
related: [assistant-ui, boardui, hexta-ui, orbui]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [ai-interfaces](../topics/ai-interfaces.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# affectUI

## What it is

affectUI is a React UI collection built for AI and SaaS products: 307 components, screens, blocks, illustrations and motion effects at review. Every item is one .tsx file with its styles inside, so it does not require Tailwind or an animation library. It targets React 19, ships dark mode and worked reduced-motion states, and covers pieces that AI products usually have to invent: agent plans, context windows, token budgets, model routers, tool-call traces, approval cards, evaluation charts, chat screens, billing settings and more.

## When to open it

- When building an AI chat, agent dashboard or human-in-the-loop approval flow in React and you need ready-made views.
- When you want to show cost, token usage, agent handoffs or a run timeline in a product interface.
- When a project already uses the shadcn CLI or an MCP client and you want components installed from a registry.

## Most useful

- **Agent views**: Agent Plan, Context Window, Token Flow, Model Router, Handoff Swimlanes, Run Inspector and similar pieces cover the states people need to understand agent work.
- **Guides tied to components**: pages on approval UI, streaming responses without layout shift, agent costs and tool calls map interface patterns to specific items.
- **Single-file components**: styles travel with the .tsx file, which keeps adaptation simple.
- **Free set**: 75 items are free and MIT, enough to test the quality before paying.
- **Comparison pages**: one table compares affectUI with shadcn/ui, AI Elements, assistant-ui and others.

## Using it with agents

The site publishes `llms.txt` and `llms-full.txt` with every item's usage, props and notes. Free items install with `npx shadcn@latest add https://www.affectui.com/r/<slug>.json`, or through an `@affectui` registry entry in `components.json`. Pro items use the same commands with a bearer token from the buyer's account. An MCP server at https://www.affectui.com/api/mcp (Streamable HTTP) can search items, read docs and fetch source. Previews and docs are open without an account.

## Watch out for

- 232 of the 307 items are paid, and the registry answers 401 without a Pro access key.
- Components carry their own inline styles instead of Tailwind. That helps portability, but it can clash with a project that already has a styling system or token layer.
- The item list is concentrated on AI products. It is a poor fit for a brochure site or a general settings app.
- Each item keeps its own motion and layout choices, so review them against the product's reduced-motion and accessibility rules before shipping.

## Reusable ideas

- Ship one file per component with its styles inline, so a component can move between projects.
- Put agent access on three channels at once: a shadcn registry, an MCP server and llms.txt.
- Pair each component with a guide about the user problem it solves.
- Offer a generous free MIT subset so teams can judge the paid set on real work.

## Related

[assistant-ui](assistant-ui.md), [BoardUI](boardui.md), [HextaUI](hexta-ui.md), [OrbUI](orbui.md)
