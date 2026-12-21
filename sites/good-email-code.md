---
title: Good Email Code
description: Library of email code patterns and accessibility notes by Mark Robbins, with copyable HTML and CSS.
url: https://www.goodemailcode.com/
type: documentation
formats: email code patterns · HTML and CSS snippets · accessibility notes · enhancements · GitHub repository
topics: [email, documentation, accessibility]
verdict: useful
agent: []
pricing: free
licence: Free to read and copy at review. The site repository on GitHub is MIT.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [can-i-email, cerberus, reallygood-emails, litmus]
---
[← Atlas](../site/home.md) · Topics: [email](../topics/email.md), [documentation](../topics/documentation.md), [accessibility](../topics/accessibility.md)

# Good Email Code

## What it is

Good Email Code is a personal library by Mark Robbins with copyable email code, the reasons behind the choices and accessibility notes. The code section covers a base template, preview text, container, columns, text, CTA link, horizontal rule and spacing. The enhancements section covers faux absolute position, stopping Gmail image popups, CSS triangles, CSS art, SVG in email, SVG to VML, the picture element, text shadow and Outlook-specific MSO styles. The accessibility section covers rem and em units, headings, ARIA landmarks, text in images, visually hidden text and table layouts. The stated priority is semantic, functional, accessible code that meets user expectations, with pixel-perfect consistency treated as secondary.

## When to open it

When you are hand-writing an HTML email and want a known-good base and button, or when you need a specific Outlook, Gmail or accessibility fix. It is also a good read for understanding why an email pattern works.

## Most useful

- **Base template and blocks**: template, preheader, container, columns, text, link button, rule and spacer.
- **Enhancements**: compatibility tricks for Gmail and Outlook at review.
- **Accessibility notes**: relative units, landmarks, headings, hidden text and table layouts.
- **Reasoning**: each page explains the trade-offs instead of only showing code.
- **GitHub issue tracker**: report broken snippets or send fixes.
- **MIT repository**: take and adapt the code.

## Using it with agents

No MCP server, `llms.txt` or API was verified at review. Pages are public HTML with code blocks, and the repository is public. An agent can fetch a pattern and adapt it, but it should also run the result through the target clients, because several patterns are enhancements with partial support.

## Watch out for

- The site is a personal project with clear opinions; other email developers may prefer different patterns.
- Enhancement techniques such as CSS art and faux absolute position have limited client support.
- Test in real clients before sending; support can change quickly.
- The author notes the writing may contain spelling and grammar errors; judge the code, not the prose.

## Reusable ideas

- Put the explanation of why a pattern works next to the code.
- Split basics, enhancements and accessibility so readers can choose the risk level.
- Lead with semantic, accessible markup and treat pixel perfection as secondary.
- Open the snippets to issues so readers can fix them.

## Related

[Can I Email](can-i-email.md), [Cerberus](cerberus.md), [Really Good Emails](reallygood-emails.md), [Litmus](litmus.md)
