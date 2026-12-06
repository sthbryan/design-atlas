---
title: DesignMD (designmd.co)
description: Catalog of brand DESIGN.md files with an MCP server, so agents can search real design systems and pull blocks and motion per brand.
url: https://www.designmd.co
type: tool
formats: DESIGN.md catalog · MCP server · reusable blocks
topics: [design-md, agents-and-prompts, ux-patterns]
verdict: useful
agent: [mcp]
pricing: freemium
licence: Browsing is free; Pro (10 dollars a month, or 79 dollars lifetime at review) adds the full repository over MCP, Pro blocks and higher limits. No licence statement for the brand files was verified at review, so treat them as look-only.
licence_class: not-stated
reviewed: 2026-12-06
status: active
related: [designmd, getdesign-md, designmd-cc, refero-styles]
---
[← Atlas](../site/home.md) · Topics: [design-md](../topics/design-md.md), [agents-and-prompts](../topics/agents-and-prompts.md), [ux-patterns](../topics/ux-patterns.md)

# DesignMD (designmd.co)

## What it is

DesignMD.co is a catalog of DESIGN.md files for recognizable products (fintech, developer tools, e-commerce, healthcare, AI and more), built for AI coding agents. Each entry is a brand design system as a single markdown file the agent can read, plus reusable blocks (pricing, comparators and similar) and motion references for the same brand, all reachable over MCP.

## When to open it

- When you want a real brand's system as a starting point for a page in that style.
- When your agent should look up the design itself instead of you pasting files.
- When blocks and motion for the same brand matter as much as the tokens.

## Most useful

- One MCP workflow (search_designs, get_design, plan_build, get_block) that covers lookup through building.
- The same blocks themed across several brands, so a pattern can be compared by system.
- A Claude Code install prompt that adds the server and a project rule in one paste.
- A lifetime tier for those who do not want a subscription, sold in batches at review.

## Using it with agents

Connect the MCP server at designmd.co/api/mcp with a personal key, and add the project rule that tells the agent to call DesignMD first for UI work. The free starter plan includes a small block allowance and community access, which is enough to evaluate the lookup quality.

## Watch out for

- No licence for the brand files was verified at review, so use them as references and write your own system.
- The catalog leans on recognizable brands, so results carry trademark associations you may not want.
- Prices and plan contents change, so check the pricing page before quoting them.

## Reusable ideas

- Expose the whole workflow (search, read, plan, build) as named MCP tools with one-line examples.
- Theme the same blocks across several systems so patterns can be compared.
- Write the install as a paste-ready prompt the agent can follow step by step.

## Related

[DESIGN.md](designmd.md), [getdesign.md](getdesign-md.md), [DesignMD.cc](designmd-cc.md), [Refero Styles](refero-styles.md)
