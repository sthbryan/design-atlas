---
title: Designed.org
description: Nonprofit design learning community with learning paths, videos, exercises, mentors and an MCP server for assistants.
url: https://designed.org
type: website
formats: learning paths · videos · exercises · mentorship · jobs board · MCP server · search API
topics: [ux-patterns, agents-and-prompts]
verdict: useful
agent: [mcp, api]
pricing: free
licence: Free to join at review; the site is a 501(c)(3) nonprofit and does not state a reuse licence for lessons, videos or mentor materials.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [open-ux-lab, spottheui, laws-of-ux, refactoring-ui]
---
[← Atlas](../site/home.md) · Topics: [ux-patterns](../topics/ux-patterns.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Designed.org

## What it is

Designed.org is a free learning and career platform for designers, run as a 501(c)(3) nonprofit. It combines learning paths, videos, daily design games, exercises and critique with a mentor network, events, jobs, salaries, news and podcasts. Membership is free, and members can connect an AI assistant to search the site.

## When to open it

When you want structured practice or feedback rather than another gallery. It fits a designer or developer learning interface fundamentals, preparing for a design interview, or looking for a mentor or critique of work in progress. It is also one of the few design communities that exposes its content through MCP.

## Most useful

- **Learning paths and videos**: guided sequences on design topics, with member progress.
- **Practice and critique**: design games, exercises and community feedback on work in progress.
- **Mentors**: browse mentors from companies across the industry, with profiles and booking.
- **Career material**: jobs, salary information, events, news and podcasts in one place.
- **MCP server**: connect Claude, ChatGPT, Gemini or another MCP app and ask for learning paths, videos, mentors, events or jobs. The site says it is free for members at review.
- **Search API**: the MCP page also documents a Markdown search endpoint for a given query.

## Using it with agents

Connect the MCP server at `https://api.designed.org/mcp` and ask in natural language, for example for a learning path on type or a mentor in a specific city. The site says the assistant searches jobs, videos, learning paths, events and mentors and links to each one. Treat mentor profiles and job listings as changing data and check them before relying on them.

## Watch out for

- Free membership is required for MCP access; an account is not optional.
- The site mixes career services with design education, so most content is advice and exercises, not reviewed pattern references.
- The site does not state a reuse licence for videos, exercises or mentor materials at review; link to them rather than copying them.
- Mentor availability and job listings change often.

## Reusable ideas

- Offer one free membership that covers learning, critique and career help instead of separate paid tracks.
- Publish a search endpoint and an MCP server beside the human website so assistants can point people to the same resources.
- Pair short lessons with practice games and human critique.
- Label community content by format (video, path, event, job) so an assistant can pick the right one.

## Related

[Open UX Lab](open-ux-lab.md), [SpotTheUI](spottheui.md), [Laws of UX](laws-of-ux.md), [Refactoring UI](refactoring-ui.md)
