---
title: draw.io
description: Free diagramming editor for flowcharts, architecture and wireframes, with an MCP server, agent skill and llms.txt.
url: https://www.drawio.com
type: tool
formats: diagram editor · desktop app · MCP server · agent skill · llms.txt · embeds
topics: [documentation, agents-and-prompts]
verdict: useful
agent: [mcp, llms-txt, skill]
pricing: free
licence: Free to use with no sign-up; the source code is Apache 2.0 at review. No paywalls or enterprise tier for SSO are claimed on the site.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [mermaid, diagram-design, flowmapp, octopus]
---
[← Atlas](../site/home.md) · Topics: [documentation](../topics/documentation.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# draw.io

## What it is

draw.io (diagrams.net) is a diagramming tool for flowcharts, system architecture, process maps, wireframes and other diagrams. It runs in the browser or as a desktop app and stores files wherever you choose, including local disk, Google Drive, OneDrive, SharePoint, Confluence, Jira, GitHub and Notion. At review the site claimed 100 million users, no sign-up and an Apache 2.0 source licence.

## When to open it

When you need editable diagrams beside design or engineering docs: user flows, information architecture, component relationships, state machines or service maps. It also works well with agents because the official MCP server and skill can create `.drawio` files that people can still edit in the app.

## Most useful

- **Editor and shapes**: flowcharts, UML, BPMN, network and architecture shapes, swimlanes and wireframes.
- **Storage choices**: local files, desktop app, cloud drives, GitHub and wiki integrations.
- **Embeds and exports**: embed interactive diagrams in HTML, or export SVG, PNG, PDF or editable files.
- **MCP server**: official hosted MCP at `https://mcp.draw.io/mcp` for Claude, ChatGPT, VS Code with Copilot and Cursor at review.
- **Agent plugin and skill**: plugin with a draw.io skill for Claude Code, Codex and other assistants at review.
- **llms.txt**: a documentation index at the site root at review.

## Using it with agents

Point an assistant at the draw.io MCP server or install the plugin and skill, then ask it to create or update a `.drawio` diagram. Keep the editable source file in the repository so the team can revise it later. Use the llms.txt index when an agent needs to look up editor features or file formats.

## Watch out for

- Automated diagram layouts can be messy; check labels, connectors and spacing in the editor.
- The hosted MCP server receives the diagram and instructions; do not send confidential content if that is not allowed.
- Keep a text source or Mermaid version for diffs if diagrams must be reviewed like code.
- The site's security claims cover its own service; check the storage provider's terms for your data.

## Reusable ideas

- Let people store diagram files in the tools they already use instead of a proprietary cloud.
- Provide an official MCP server and skill that write editable source files, not just images.
- Keep file formats backwards compatible so old diagrams remain editable.
- Offer a desktop app and local storage for privacy-sensitive diagrams.

## Related

[Mermaid](mermaid.md), [Diagram Design](diagram-design.md), [FlowMapp](flowmapp.md), [Octopus.do](octopus.md)
