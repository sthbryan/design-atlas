---
title: MJML
description: "Markup language and compiler for responsive email: write sections, columns and buttons, and get the table-based HTML that clients expect."
url: https://mjml.io
type: js-library
formats: MJML markup · compiler · CLI · JavaScript API · hosted API
topics: [email, components]
verdict: very-useful
agent: [cli, api]
pricing: free
licence: MIT, stated in the repository. A hosted API is offered separately.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [react-email, mailviews, reallygood-emails]
---
[← Atlas](../site/home.md) · Topics: [email](../topics/email.md), [components](../topics/components.md)

# MJML

## What it is

MJML is a markup language for email plus a compiler that turns it into HTML. You write components such as sections, columns, images and buttons, and the compiler produces tables and inline styles for email clients. It ships as a CLI, a JavaScript library and a hosted API.

## When to open it

- When you are hand-coding responsive email and want the client quirks handled by a compiler.
- When a project needs a repeatable email build rather than copying a template per campaign.
- When you want to preview a layout quickly without installing a full template system.

## Most useful

- Components that map to the email-safe table structure, so layout code stays readable.
- The compiler output covers most of the per-client workarounds, which is the tedious part.
- A CLI and JavaScript API that fit a build step or a small service.

## Using it with agents

The CLI and JavaScript API are usable from a shell or a script, and the MJML source is plain text, so an agent can generate a campaign and compile it without browser tooling. No MCP server was documented at review; the hosted API is the remote option.

## Watch out for

- MJML gets you valid structure, not design judgement: hierarchy, type and spacing are still yours.
- Interactive email and some client-specific hacks need custom components.
- The hosted API is separate from the MIT compiler, so check terms if you avoid local builds.

## Reusable ideas

- Keep one component vocabulary for email instead of copying a table layout per campaign.
- Compile in the build pipeline so emails are versioned like the rest of the project.

## Related

[React Email](react-email.md), [Mailviews](mailviews.md), [Really Good Emails](reallygood-emails.md)
