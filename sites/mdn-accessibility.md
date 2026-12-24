---
title: MDN Accessibility
description: "MDN's accessibility hub: beginner tutorials, guides on WCAG, keyboard and mobile access, references and a remote MCP server."
url: https://developer.mozilla.org/en-US/docs/Web/Accessibility
type: documentation
formats: documentation hub · tutorials · guides · references · MCP server
topics: [accessibility, documentation]
verdict: very-useful
agent: [mcp]
pricing: free
licence: "Free to read. MDN content is published under CC BY-SA 2.5 or later; code samples are CC0. The remote MCP server is free to connect to at review; check Mozilla's terms for the service itself."
licence_class: cc-attribution
reviewed: 2026-12-23
status: active
related: [w3c-wai, aria-authoring-practices, a11y-project, webaim]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [documentation](../topics/documentation.md)

# MDN Accessibility

## What it is

The MDN Web Docs hub for web accessibility. It defines accessibility (often shortened to A11y) as enabling as many people as possible to use websites, including people whose abilities are limited in some way. The page is organized into Beginner's tutorials, Accessibility guides, References and See also. Tutorials come from MDN's Learn Accessibility module, guides explain standards and patterns, and the reference links cover ARIA roles, states, properties and attributes. MDN also offers a remote MCP server, listed under its Tools menu, so agents can query MDN documentation directly.

## When to open it

Open it when you need a reliable explanation of an accessibility concept before reaching for a library or a checklist, or when you want one starting point that links tutorials, WCAG guidance, ARIA references and testing topics. It is also the page to use when wiring MDN into an agent through MCP.

## Most useful

- **Beginner's tutorials**: the Learn Accessibility module starts with "What is accessibility?" and covers tooling and assistive technology.
- **Accessibility guides**: pages such as Understanding the content accessibility guidelines, Keyboard-navigable JavaScript widgets and the Mobile accessibility checklist turn standards into practice.
- **References**: ARIA guides plus the ARIA reference for roles, states, properties and attributes, with browser compatibility details.
- **[MCP server](https://developer.mozilla.org/en-US/docs/MDN/MCP)**: MDN's MCP page documents a remote server at https://mcp.mdn.mozilla.net/ and HTTP setup for clients such as Claude, Cursor, VS Code or Codex.
- **[Attribution and copyright licence](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license)**: states the CC BY-SA terms for content and CC0 for code samples.

## Using it with agents

The MCP server is the direct agent path: connect an MCP client over HTTP to https://mcp.mdn.mozilla.net/ and query MDN pages instead of relying on training memory. No llms.txt was found at the site root at review. Agents can also read the pages as HTML; remember that prose is CC BY-SA 2.5 or later and code samples are CC0.

## Watch out for

- MDN explains standards and techniques; it does not audit or fix your interface. Pair it with testing, real assistive technology and human review.
- Some pages cover new or experimental features; check browser compatibility and status notes before depending on them.
- The Accessibility hub is an index; the normative WCAG text lives at W3C WAI, so confirm version-specific requirements there.
- The MCP endpoint and its terms can change; check MDN's MCP page before relying on it.

## Reusable ideas

- Put tutorials, guides and references in one hub with a flat table of contents.
- Explain a term and its acronym in the first sentence, as MDN does for A11y.
- Expose documentation through MCP so agents fetch current pages instead of stale memory.
- Separate the content licence from the code-sample licence so developers know what they can copy.

## Related

[W3C WAI: Evaluating Web Accessibility](w3c-wai.md), [ARIA Authoring Practices Guide](aria-authoring-practices.md), [The A11Y Project](a11y-project.md), [WebAIM](webaim.md)
