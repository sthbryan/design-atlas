---
title: Litmus
description: Paid email testing service that previews a message across many clients and devices and checks links, images and code before you send.
url: https://www.litmus.com/email-testing
type: tool
formats: email previews · client and device rendering · pre-send QA · REST API
topics: [email, documentation]
verdict: useful
agent: [api]
pricing: paid
licence: Paid service. Basic is listed at $99 a month and Plus at $199 a month at review, with enterprise pricing quoted. Use is governed by the plan's terms.
licence_class: proprietary-paid
reviewed: 2026-12-07
status: active
related: [mailviews, mjml, react-email]
---
[← Atlas](../site/home.md) · Topics: [email](../topics/email.md), [documentation](../topics/documentation.md)

# Litmus

## What it is

Litmus renders an email across a large set of clients and devices and reports what broke. It also runs pre-send checks on links, images and code, and offers monitoring after a send. It is a paid QA service rather than a template library.

## When to open it

- Before a campaign goes to a large list, when a rendering bug would be expensive.
- When a client complains that an email looked wrong and you need to reproduce it.
- When QA needs a repeatable checklist rather than ad hoc screenshots.

## Most useful

- Previews across many clients and devices in one place, which is hard to reproduce locally.
- Pre-send checks that catch broken links and missing images before the send.
- An API for teams that want previews inside their own workflow.

## Using it with agents

REST APIs for previews and analytics are documented, with access evaluated per case. That makes an API integration possible, but there is no first-party MCP server or CLI, so an agent depends on the account's API access.

## Watch out for

- It is expensive relative to a small newsletter; the value is in volume and in QA discipline.
- API access is not simply included with every plan, so confirm before designing a workflow around it.
- It tests rendering, not design quality: a passing campaign can still be badly written.

## Reusable ideas

- Put rendering checks inside the send process, not in a separate review someone forgets.
- Keep a small device matrix for routine work and use the full one before a launch.

## Related

[Mailviews](mailviews.md), [MJML](mjml.md), [React Email](react-email.md)
