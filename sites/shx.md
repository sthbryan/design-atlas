---
title: shx.app
description: Search and live preview for 211 public shadcn registries and 9.1k items, with dependency comparison and shadcn CLI installs.
url: https://shx.app
type: directory
formats: registry index · live previews · dependency comparison · shadcn CLI
topics: [components, documentation]
verdict: useful
agent: []
pricing: free
licence: Free to use at review. Components stay with their authors and inherit their licences; the site states to check each registry's licence before use.
licence_class: not-stated
reviewed: 2026-12-15
status: active
related: [registry-directory, shadcn-ui, shadcn-io, 21st-dev]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [documentation](../topics/documentation.md)

# shx.app

## What it is

An index of the public shadcn registry ecosystem. At review it indexes 211 registries and 9.1k items, with the last crawl dated 24 September 2026, out of 374 known registries. Items are split by kind: 5.9k components, 3.2k blocks, 23 pages and 21 examples. Every indexed item can run live in the browser, so you can preview a component before installing it with one shadcn CLI command. Item pages also compare dependencies.

## When to open it

- When you want to search many shadcn registries at once instead of opening each one.
- When you want to preview a component or block live before installing it.
- When you need to see what dependencies an item pulls in, or install it with the shadcn CLI.

## Most useful

- **Search**: one search across 211 registries and 9.1k items at review, with a command-K shortcut.
- **Live previews**: all 9.1k items run live in the browser at review; the site says it flags items it cannot run.
- **Browse by kind**: components, blocks, pages and examples.
- **Registry pages**: each registry lists how many items it has and how many run live, such as `@shadcnblocks` with 806 items.
- **Install commands**: `npx shadcn@latest add @registry/item`, straight into your repo.

## Using it with agents

No `llms.txt`, MCP server or API was found. The site is built for people and the shadcn CLI. An agent can read item and registry pages as HTML, but there is no structured feed; for agent-first discovery see registry.directory.

## Watch out for

- The last crawl shown at review was 24 September 2026, and only 211 of 374 known registries were indexed, so coverage is partial.
- Components belong to their authors; each registry has its own licence, so check before shipping.
- It is an index, not a host: installs come from the original registry through the shadcn CLI.

## Reusable ideas

- Running every indexed item live in the browser turns a directory into a trustworthy preview tool.
- Showing how many items in a registry run live is a rough signal of how well it works on its own.
- A daily reshuffled strip of live previews gives visitors a reason to browse beyond search.

## Related

[registry.directory](registry-directory.md), [shadcn/ui](shadcn-ui.md), [shadcn.io](shadcn-io.md), [21st.dev](21st-dev.md)
