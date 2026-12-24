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
licence: "MIT. foundation-emails 2.5.1 and inky 1.5.1 are MIT on npm, and the active Inky rewrite lists MIT for @foundation/inky 2.0.0-beta.11 at review, though GitHub detects no licence file in foundation/inky. The old home page still presents the wider Foundation family; check repository status before starting a new project."
licence_class: open-source-permissive
reviewed: 2026-12-24
status: active
note: "The foundation/foundation-emails repository was archived on 18 December 2026; its README says work continues in Inky (foundation/inky), now a Rust rewrite with an inky CLI and bindings."
related: [mjml, cerberus, can-i-email]
---
[← Atlas](../site/home.md) · Topics: [email](../topics/email.md), [components](../topics/components.md)

# Foundation for Emails

## What it is

Foundation for Emails (previously known as Ink) is ZURB's framework for responsive HTML email. It provides Sass variables for colours, type, spacing and columns, ready-made components tested across email clients, the Inky templating language that turns simple tags such as `<row>` and `<columns>` into email-safe tables, an inliner and downloadable templates. The foundation/foundation-emails repository was archived on 18 December 2026 and its README says the project is no longer maintained there; work continues in Inky (foundation/inky), now a Rust rewrite that includes the templating engine, responsive email CSS, CSS inlining, validation and an inky CLI.

## When to open it

Open it when you maintain an existing Foundation for Emails or Inky project and need to understand the tags and Sass setup, or when you are studying semantic email templating. For a new project, check active tools such as MJML, React Email or Maizzle first, and Inky as the active successor to this framework.

## Most useful

- **Inky tags**: write `<container>`, `<row>`, `<columns>` and `<button>` instead of nested tables, and let the compiler expand them into email-ready markup.
- **Sass settings**: a few variables control colours, font sizes, spacing and column counts across components.
- **The inliner**: takes external CSS and inlines it for clients that ignore style blocks.
- **Templates and building blocks**: the site offers downloadable email templates and building blocks for common layouts.
- **npm packages and the Inky rewrite**: foundation-emails (2.5.1) and the original inky (1.5.1) are MIT on npm; the active Inky v2 project also publishes @foundation/inky (2.0.0-beta.11, MIT in its npm metadata) as a Node library, alongside its Rust CLI, WASM module, native library, Rust crate and PHP, Python, Ruby and Go bindings. The old README also names the foundation_emails Ruby gem for Rails.

## Using it with agents

No llms.txt, MCP server or hosted API was documented at review. For the archived framework, the original Inky compiler is a JavaScript package (npm inky 1.5.1) with no CLI binary, so an agent can call it from a Node script. The active Inky rewrite provides an inky CLI (install with Homebrew or Cargo) with inky init, inky build and inky watch, while the scoped npm package @foundation/inky is a library without a CLI. The README's template stack asks for Node 10 or lower, which is a hurdle on current runtimes. For new work, an agent should check foundation/inky and its inky CLI first.

## Watch out for

- The foundation/foundation-emails repository is archived and read-only since 18 December 2026; the README points to Inky for ongoing work.
- The README's template stack pins Node 10, an old toolchain that is hard to run today.
- The home page still promotes Foundation for Sites 6.4 and an old Aug 8 webinar, and says "millions of developers trust and use Foundation for Emails" without a date; do not quote its marketing claims.
- Email client quirks change; an archived framework may lack fixes for newer clients.
- MIT covers the code, not the ZURB or Foundation names and logos.

## Reusable ideas

- Semantic tags compiled to tables remain a readable authoring model; adopt it through Inky.
- Keep design decisions in Sass variables so one theme can serve every template.
- Keep an inlining step in the build so clients accept the CSS.
- Treat archived frameworks as maintenance references, not as the base for new work.

## Related

[MJML](mjml.md), [Cerberus](cerberus.md), [Can I Email](can-i-email.md)
