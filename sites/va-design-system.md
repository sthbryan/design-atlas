---
title: VA Design System
description: VA.gov design system with a content style guide, accessible components, patterns, templates and a Figma library for government services.
url: https://design.va.gov
type: design-system
formats: design system · content style guide · components · patterns · templates · Figma library
topics: [ux-patterns, accessibility, documentation, components]
verdict: useful
agent: []
pricing: free
licence: The site does not state a licence for its content or code at review.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [gov-uk-design-system, 18f-ux-guide, webaim, fes-brand-library]
---
[← Atlas](../site/home.md) · Topics: [ux-patterns](../topics/ux-patterns.md), [accessibility](../topics/accessibility.md), [documentation](../topics/documentation.md), [components](../topics/components.md)

# VA Design System

## What it is

The VA.gov Design System is the design and content system for the U.S. Department of Veterans Affairs' public website and mobile app. It combines a content style guide, visual foundations, components, patterns, page templates and resources such as a service design handbook and a Figma component library. At review the site listed Component Library v56.27.1 (8 December 2026).

## When to open it

When you are designing a public-service or healthcare journey with long forms, eligibility questions and plain-language content. It is a strong example of a system that treats content and interface as one thing, and of accessible patterns for high-stakes tasks. It is less relevant for expressive marketing or portfolio sites.

## Most useful

- **Content style guide**: content principles, writing for SEO and a word list for consistent labels, plus guidance on errors and plain language.
- **Foundation**: colour palette, typography, layout and grid, and utility classes.
- **Components and patterns**: reusable interface building blocks and combinations for recurring user needs.
- **Templates**: page examples for hubs, emails and authentication flows.
- **Resources**: service design handbook, Figma component library, developer API docs and a beta accessibility test library mapped to WCAG.
- **Release notes**: a dated component library version to check what changed.

## Using it with agents

There is no MCP server or `llms.txt` at review. Use the pattern and content pages as reference text: ask an agent to match the structure of a form or error summary, then check the result against the WCAG notes and test with assistive technology. Do not assume the code licence or the US federal rules apply to your project.

## Watch out for

- It is written for VA products and U.S. federal constraints; component names and policies may not fit a commercial product.
- The site does not state a licence for its content or code; check the repository before reusing code.
- Some resources are beta or sit on separate documentation sites.
- The system changes through versions, so a copied component may drift from the current release.

## Reusable ideas

- Put a content style guide next to the component library, with one word list shared by designers, writers and developers.
- Write patterns around the user's task, not around a component name.
- Give each high-stakes pattern an accessibility test list mapped to WCAG.
- Version the component library and publish a dated latest release.

## Related

[GOV.UK Design System](gov-uk-design-system.md), [18F UX Guide](18f-ux-guide.md), [WebAIM](webaim.md), [FES Brand Library](fes-brand-library.md)
