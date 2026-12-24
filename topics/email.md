---
title: Email
description: email design references, component libraries and rendering QA.
order: 23
---
[← Atlas](../README.md)

# Email

Email is web design with a smaller feature set and worse clients. This hub covers galleries of real campaigns, component and template libraries that compile to email HTML, and the QA tools that catch what your browser preview hides.

## Start here

- [Really Good Emails](../sites/reallygood-emails.md): the reference gallery: real campaigns browsable by the job the email does.
- [React Email](../sites/react-email.md): the build pick for React projects: typed components, rendering to HTML and provider integrations.
- [MJML](../sites/mjml.md): the framework-neutral pick: semantic markup compiled into client-safe HTML, from a CLI or library.
- [Can I Email](../sites/can-i-email.md): start here before you pick a CSS or HTML feature; check per-client support and plan the fallback first.
- [Maizzle](../sites/maizzle.md): pick it when your team already writes Vue and Tailwind; you get a dev server, dark-mode previews and plaintext from one project.

## All sources

<!-- atlas:sources:start -->
- [Can I Email](../sites/can-i-email.md): Support tables for HTML and CSS features across email clients, with client scores and test data on GitHub.
- [Cerberus](../sites/cerberus.md): MIT-licensed responsive HTML email patterns with fluid, responsive and hybrid templates tested across clients.
- [Email Love](../sites/email-love.md): Gallery of real brand emails with mobile and dark-mode views, journeys, and an MCP server and API for agents.
- [Foundation for Emails](../sites/foundation-for-emails.md): ZURB's responsive email framework with Sass, Inky tags and templates; archived in December 2026 as work continues in Inky.
- [Good Email Code](../sites/good-email-code.md): Library of email code patterns and accessibility notes by Mark Robbins, with copyable HTML and CSS.
- [Litmus](../sites/litmus.md): Paid email testing service that previews a message across many clients and devices and checks links, images and code before you send.
- [Mailviews](../sites/mailviews.md): Paid library of email components and campaign kits in HTML, Maizzle, React Email and Tailwind, with an MCP server.
- [Maizzle](../sites/maizzle.md): Email framework that builds responsive HTML emails with Vue components, Tailwind CSS, a live dev UI and production-ready components.
- [MJML](../sites/mjml.md): Markup language and compiler for responsive email: write sections, columns and buttons, and get the table-based HTML that clients expect.
- [Nitrosend Onboarding Email Examples](../sites/nitrosend-onboarding-emails.md): Gallery of 205 real onboarding emails from 189 brands, with full-length views, filters, subject lines and statistics on the set.
- [Parcel](../sites/parcel.md): Browser email coding platform with previews for 80+ inboxes, impairment emulation, snippets and reusable custom components.
- [React Email](../sites/react-email.md): Open-source React components for email, with a component catalogue, rendering to HTML and provider integrations.
- [Really Good Emails](../sites/reallygood-emails.md): Gallery of real brand email campaigns, browsable by category, with collections and an MCP server for agents.
- [Stripo](../sites/stripo.md): Drag-and-drop email builder with an HTML and CSS editor, 300+ modules, 1,690+ templates, MCP access and an llms.txt guide for coding agents.
<!-- atlas:sources:end -->

## Patterns worth reusing

- Write email from components and compile it, instead of copying a table layout per campaign.
- Keep rendering and sending separate, so the provider can change without touching templates.
- Study real campaigns as sequences with timing, not as single hero emails.
- Check the inbox variants that matter: mobile width, dark mode and a text-only client.
- Keep a small device matrix for routine sends and a wider one for launches.

## Pitfalls

- A layout that looks right in a browser can collapse in Outlook, so preview in real clients.
- Inspiration galleries show other companies' work: study structure, do not copy assets or markup.
- Old campaigns carry dead codes and prices; check the date before citing one.
- Testing services are priced for volume, so a small list rarely justifies one.

## Related topics

- [Components](components.md)
- [Page sections](page-sections.md)
- [Typography and styles](typography-and-styles.md)
