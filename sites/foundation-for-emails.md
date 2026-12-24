---
title: Foundation for Emails
description: "ZURB's responsive email framework with Sass, Inky tags and templates; archived in December 2026 as work continues in Inky."
url: https://get.foundation/emails.html
type: js-library
formats: responsive CSS and Sass · Inky templating language · inliner · email templates
topics: [email, components]
verdict: niche
agent: []
pricing: free
licence: "MIT. The framework and Inky packages are open source at review: foundation-emails is 2.5.1 and inky is 1.5.1 on npm. The old home page still presents the wider Foundation family; check repository status before starting a new project."
licence_class: open-source-permissive
reviewed: 2026-12-23
status: active
note: "The foundation/foundation-emails repository was archived on 18 December 2026; its README says work continues in Inky (foundation/inky), which was active at review."
related: [mjml, cerberus, can-i-email]
---
[← Atlas](../site/home.md) · Topics: [email](../topics/email.md), [components](../topics/components.md)

# Foundation for Emails

## What it is

Foundation for Emails (previously known as Ink) is ZURB's framework for responsive HTML email. It provides Sass variables for colours, type, spacing and columns, ready-made components tested across email clients, the Inky templating language that turns simple tags such as `<row>` and `<columns>` into email-safe tables, an inliner and downloadable templates. The foundation/foundation-emails repository was archived on 18 December 2026 and its README says the project is no longer maintained there; work continues in Inky (foundation/inky), which includes the responsive email CSS and CSS inlining.

## When to open it

Open it when you maintain an existing Foundation for Emails or Inky project and need to understand the tags and Sass setup, or when you are studying semantic email templating. For a new project, check active tools such as MJML, React Email or Maizzle first, and Inky if you only need the templating layer.

## Most useful

- **Inky tags**: write `<container>`, `<row>`, `<columns>` and `<button>` instead of nested tables, and let the compiler expand them into email-ready markup.
- **Sass settings**: a few variables control colours, font sizes, spacing and column counts across components.
- **The inliner**: takes external CSS and inlines it for clients that ignore style blocks.
- **Templates and building blocks**: the site offers downloadable email templates and building blocks for common layouts.
- **npm packages**: foundation-emails (2.5.1) and inky (1.5.1) are MIT at review; there is also a Ruby gem for Rails.

## Using it with agents

No llms.txt, MCP server or hosted API was documented at review. The Inky compiler is a JavaScript package, so an agent can call it from a Node script, but neither npm package exposes a CLI binary. The README's template stack asks for Node 10 or lower, which is a hurdle on current runtimes. For new work, an agent should prefer an active framework or check foundation/inky first.

## Watch out for

- The foundation/foundation-emails repository is archived and read-only since 18 December 2026; the README points to Inky for ongoing work.
- The README's template stack pins Node 10, an old toolchain that is hard to run today.
- The home page still shows 2013-era marketing statistics and references the wider Foundation family; do not quote those figures.
- Email client quirks change; an archived framework may lack fixes for newer clients.
- MIT covers the code, not the ZURB or Foundation names and logos.

## Reusable ideas

- Semantic tags compiled to tables remain a readable authoring model; adopt it through Inky.
- Keep design decisions in Sass variables so one theme can serve every template.
- Keep an inlining step in the build so clients accept the CSS.
- Treat archived frameworks as maintenance references, not as the base for new work.

## Related

[MJML](mjml.md), [Cerberus](cerberus.md), [Can I Email](can-i-email.md)
