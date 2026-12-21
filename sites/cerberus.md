---
title: Cerberus
description: MIT-licensed responsive HTML email patterns with fluid, responsive and hybrid templates tested across clients.
url: https://tedgoas.github.io/Cerberus/
type: pattern-library
formats: responsive email templates · fluid, responsive and hybrid versions · annotated HTML and CSS · GitHub repository
topics: [email, components]
verdict: useful
agent: []
pricing: free
licence: MIT at review on GitHub; free to use in any framework or email service provider.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [can-i-email, good-email-code, mjml, react-email]
---
[← Atlas](../site/home.md) · Topics: [email](../topics/email.md), [components](../topics/components.md)

# Cerberus

## What it is

Cerberus is a small set of patterns for responsive, accessible HTML email in almost every email client. It ships three templates at review: fluid, for simple layouts such as transactional and single-column emails; responsive, for layouts that shift on some mobile clients; and hybrid, which reconfigures without media queries. The code blocks are compartmentalised so they can be combined or nested, and each template carries comments explaining what each part does. It is plain HTML and CSS, not tied to a framework or email service provider, and it is MIT-licensed. The site lists the clients it was tested in and notes that Litmus includes Cerberus in its Email Builder.

## When to open it

When you need a reliable starting template for a responsive email and do not want a build tool, or when you need a hybrid layout that holds up in Outlook without media queries. It also works as a readable reference for how email layout tables and buttons are built.

## Most useful

- **Three templates**: fluid, responsive and hybrid, each suited to different complexity.
- **Annotated blocks**: button, container, columns and other patterns with comments.
- **Plain HTML and CSS**: drop the patterns into any service provider.
- **Client support list**: desktop, mobile and web clients tested at review.
- **MIT licence**: adapt the code in commercial work.
- **GitHub repository**: open issues and contributions.

## Using it with agents

No MCP server, `llms.txt` or API was verified at review. The templates are public HTML files in the GitHub repository, so an agent can read and adapt them. Tell it to check the client support list and test the output, because the patterns are conservative and do not promise pixel-perfect rendering.

## Watch out for

- The author says "tested" means the email does not fall apart, not that it looks identical everywhere.
- The client list is long but dated and does not cover every modern client or feature.
- No dark mode or newer CSS features are promised; pair it with Can I Email for support checks.
- The repository dates from 2013, so read recent commits before assuming active maintenance.

## Reusable ideas

- Offer fluid, responsive and hybrid versions so teams pick by complexity.
- Comment the code so each block can be removed or nested with confidence.
- State what tested means and what it does not promise.
- Keep email patterns framework-neutral and portable.

## Related

[Can I Email](can-i-email.md), [Good Email Code](good-email-code.md), [MJML](mjml.md), [React Email](react-email.md)
