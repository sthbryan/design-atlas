---
title: React Email
description: Open-source React components for email, with a component catalogue, rendering to HTML and provider integrations.
url: https://react.email/components
type: component-library
formats: React email components · rendering to HTML · templates · documentation in Markdown · agent skill
topics: [email, components]
verdict: very-useful
agent: [skill]
pricing: free
licence: MIT, stated in the repository.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [mjml, mailviews, reallygood-emails]
---
[← Atlas](../site/home.md) · Topics: [email](../topics/email.md), [components](../topics/components.md)

# React Email

## What it is

React Email is a set of React components for building emails, plus tooling that renders them to HTML for a sending provider. The catalogue covers the blocks most campaigns need: sections, buttons, tables, images and layout helpers. Each component page documents the props and shows the rendered result.

## When to open it

- When the project already writes React and you want emails in the same language and review flow.
- When you need a component that behaves in Outlook and Gmail without you writing the fallback markup.
- When an agent should generate an email from typed components rather than raw HTML tables.

## Most useful

- Components that encode the email-safe markup, so the source stays readable.
- Rendering to HTML plus provider integrations, which keeps sending out of the component layer.
- Documentation written to be read by agents, including an installable skill.

## Using it with agents

A React Email skill and Markdown-readable component pages are documented, so an agent can pick components and props without scraping the site. Rendering still happens through the project's own build.

## Watch out for

- It assumes a React and Node toolchain; a static or PHP site gains little.
- Client support still varies, so test the rendered output in the clients you actually send to.
- The components give structure, not a design system: type, spacing and hierarchy are yours.

## Reusable ideas

- Build email from the same component vocabulary as the product, so the brand carries into the inbox.
- Keep rendering and sending separate, so the provider can change without touching the templates.

## Related

[MJML](mjml.md), [Mailviews](mailviews.md), [Really Good Emails](reallygood-emails.md)
