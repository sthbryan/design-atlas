---
title: NHS Design System
description: NHS styles, components and patterns for accessible health services, with code and research guidance under OGL v3.0.
url: https://service-manual.nhs.uk/design-system
type: design-system
formats: styles · components · patterns · prototyping and production code · design principles · update guides
topics: [components, documentation, accessibility]
verdict: very-useful
agent: []
pricing: free
licence: Content is available under the Open Government Licence v3.0 at review, except where stated. Frontend code is available on GitHub (nhsuk-frontend).
licence_class: cc-attribution
reviewed: 2026-12-21
status: active
related: [gov-uk-design-system, uswds, va-design-system, a11y-project]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [documentation](../topics/documentation.md), [accessibility](../topics/accessibility.md)

# NHS Design System

## What it is

The NHS Design System lives inside the NHS digital service manual, maintained by the service manual team at NHS England. It is a set of styles, components and patterns for building consistent, accessible NHS services for the public and staff, with examples and code to use in prototypes and live services. The manual groups design principles, setup for prototyping and production code, styles, components and patterns, plus update guides. At review the system had been updated to version 10, with a guide for services upgrading from earlier versions. The wider manual also holds the NHS service standard, content guide, accessibility guidance and community contribution pages.

## When to open it

When you are building a public health or government service and need accessible form, navigation, content and page patterns that have been tested with real users. It is also a strong reference for how a large public system documents a major version upgrade and links design to content and accessibility guidance.

## Most useful

- **Styles**: typography, colour, layout and spacing for NHS services.
- **Components**: forms, buttons, navigation, tables and more with code.
- **Patterns**: task-level guidance for common service flows.
- **Design principles**: the values behind the system at review.
- **Setup guides**: prototyping and production code paths.
- **Update guide to version 10**: a model for version migrations.
- **Community resources**: extra patterns and tools from NHS teams.

## Using it with agents

No MCP server, `llms.txt` or API was verified at review. The guidance pages are public HTML with clear headings, and the frontend code is on GitHub, so an agent can fetch guidance and inspect components. There is no structured agent channel or installable skill. Check the frontend version and the current v10 guidance before generating markup.

## Watch out for

- The system is made for NHS services; do not copy NHS branding, logo or identity into unrelated products.
- Content is under OGL v3.0 with attribution required, except where stated; check individual assets.
- Some guidance depends on the NHS service standard and content guide.
- The version 10 update means older examples and third-party snippets may be out of date.

## Reusable ideas

- Keep design principles, setup, styles, components and patterns in one manual with content and accessibility.
- Publish an upgrade guide for each major version.
- Pair prototyping and production code paths so teams can start quickly.
- Link community resources without making them part of the core system.

## Related

[GOV.UK Design System](gov-uk-design-system.md), [U.S. Web Design System](uswds.md), [VA Design System](va-design-system.md), [The A11Y Project](a11y-project.md)
