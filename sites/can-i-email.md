---
title: Can I Email
description: Support tables for HTML and CSS features across email clients, with client scores and test data on GitHub.
url: https://www.caniemail.com/
type: documentation
formats: feature support tables · client comparison · scoreboard · news · embeddable widget · GitHub data
topics: [email, documentation]
verdict: very-useful
agent: []
pricing: free
licence: Free to read at review, sponsored by Resend. Site code on GitHub is MIT; content contributions happen in the same repository.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [good-email-code, cerberus, reallygood-emails, litmus]
---
[← Atlas](../site/home.md) · Topics: [email](../topics/email.md), [documentation](../topics/documentation.md)

# Can I Email

## What it is

Can I Email provides support tables for HTML and CSS features in email clients, modelled on caniuse.com. It is maintained by Rémi Parmentier and the Tilt Studio team, and credits the original caniuse.com by Fyrd and the design by Lensco. At review the feature pages had recent entries from July and September 2026, such as SVG image format, the `color-scheme` meta tag, the popover attribute, `command` and `commandfor` attributes, and CSS `inert`. Each feature page shows support by client, clients can be compared, and a scoreboard ranks clients by supported features. There is also an embeddable widget, news and a public repository.

## When to open it

Before writing a newsletter or transactional email that uses a modern CSS or HTML feature, to see how each client handles it and what fallback to prepare. It is also useful when choosing which client to test first for a campaign.

## Most useful

- **Support tables**: one page per HTML or CSS feature, with partial and mixed support shown.
- **Client comparison**: compare two or more clients side by side.
- **Scoreboard**: total supported features per client, such as Apple Mail and ProtonMail at review.
- **Embed widget**: put a compatibility table on another page.
- **News and latest features**: recent additions and updates.
- **GitHub data**: feature tests and data live in the repository.

## Using it with agents

No MCP server, `llms.txt` or API was verified at review. The site is static HTML and the data lives in the GitHub repository, so an agent can read the tests or fetch a feature page. There is also an embeddable version at `embed.caniemail.com`. Ask the agent to test in real clients before sending.

## Watch out for

- Email clients change their engines; support data can lag behind a release.
- "Partial" and "mixed" support often means a feature works only in some contexts.
- Scores reflect the features tracked, not overall email quality.
- The site covers HTML and CSS support, not deliverability, rendering in every dynamic email platform or spam placement.

## Reusable ideas

- Borrow the caniuse model for any platform with fragmented support.
- Show partial and mixed states on a simple coloured grid.
- Publish a scoreboard so readers can see the big picture.
- Keep the test files and data in a public repository for contributions.

## Related

[Good Email Code](good-email-code.md), [Cerberus](cerberus.md), [Really Good Emails](reallygood-emails.md), [Litmus](litmus.md)
