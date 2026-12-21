---
title: Mermaid
description: Text based diagramming with Mermaid.js and an AI editor, plus an MCP server, llms.txt, API and agent skill for diagrams in docs.
url: https://mermaid.ai
type: tool
formats: text based diagrams · visual editor · MCP server · API · llms.txt · agent skill
topics: [documentation, agents-and-prompts]
verdict: useful
agent: [mcp, llms-txt, api, skill]
pricing: freemium
licence: Mermaid.js is open source; the hosted Mermaid editor has a free Basic plan, Plus at $10 per user per month and Premium at $20, billed annually at review. Hosted terms are separate.
licence_class: mixed
reviewed: 2026-12-21
status: active
related: [drawio, diagram-design, octopus, flowmapp]
---
[← Atlas](../site/home.md) · Topics: [documentation](../topics/documentation.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Mermaid

## What it is

Mermaid is a text based diagramming language and tool. You describe a diagram in Mermaid syntax and it renders as a flowchart, sequence diagram, timeline, ER diagram, state diagram, user journey, Gantt chart, mind map or other type. Mermaid.ai is the hosted editor from the team behind Mermaid.js, adding AI generation from prompts or documents, real-time collaboration and integrations.

## When to open it

When a diagram should live in Markdown, documentation or a code review, where an image would be hard to edit or diff. It is also useful when an agent needs to draw a flow or architecture from text: Mermaid syntax is compact and the official MCP server can create, validate and render diagrams.

## Most useful

- **Diagram types**: flowcharts, sequence, ER, state, class, timeline, user journey, quadrant, mind maps and more.
- **Text syntax**: diagrams stay editable and versionable in Markdown or code blocks.
- **Hosted editor**: prompt or document to diagram, live syntax panel and shareable links at review.
- **MCP server**: `https://mcp.mermaid.ai/mcp` with authentication through a free Mermaid account at review.
- **API and agent skill**: documented API and a Mermaid API skill for rendering or validation at review.
- **llms.txt**: a root guidance file at review.

## Using it with agents

Connect the MCP server so an assistant can validate syntax, render PNG or interactive links, and manage diagrams in a Mermaid account. Or ask the agent to write Mermaid syntax directly in a Markdown file and let the project render it. Give the agent the diagram type and node labels, then check layout and clarity yourself.

## Watch out for

- Mermaid layout is automatic; complex diagrams can become tangled. Split them or set direction and subgraphs.
- The hosted AI editor has plan limits; Basic includes 3 diagrams at review and Plus costs $10 per user per month billed annually.
- Every MCP tool call needs a Mermaid account login at review.
- The open source library and the hosted service have different terms; check which one you use.

## Reusable ideas

- Keep diagrams as text so they can be reviewed and changed with the code.
- Provide diagram type suggestions before generating a diagram from a prompt.
- Validate syntax and render previews as part of the MCP workflow so agents catch errors.
- Let a share link open a diagram without requiring viewers to log in.

## Related

[draw.io](drawio.md), [Diagram Design](diagram-design.md), [Octopus.do](octopus.md), [FlowMapp](flowmapp.md)
